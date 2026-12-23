---
title: Secure EDDI with Keycloak and OIDC
description: >-
  Put authentication in front of an EDDI deployment, map your identity provider's groups onto EDDI's roles, and stop running an open management API.
persona: platform-operator
level: intermediate
timeMinutes: 25
publishDate: 2026-08-26
order: 20
tags: [keycloak, oidc, sso, rbac, authentication, security]
docsLinks:
  - label: Security and compliance reference
    href: https://docs.labs.ai/security-and-compliance/secrets-vault
  - label: Docker deployment reference
    href: https://docs.labs.ai/deployment-and-infrastructure/docker.md
  - label: Architecture and concepts
    href: https://docs.labs.ai/architecture-and-concepts/architecture.md
faq:
  - question: Do I have to use Keycloak specifically?
    answer: >-
      For the API, no: EDDI checks standard OIDC tokens, and you can set which claim holds the roles. The Manager's login is built for Keycloak. If your organization uses Okta, Auth0, Microsoft Entra ID or another provider, run Keycloak next to EDDI and connect that provider to it as an identity provider.
  - question: Can I enable auth on a deployment that is already running?
    answer: >-
      Yes, and it is a configuration change rather than a reinstall. The ordering is just less pleasant than enabling it up front, because you have to reconcile existing agents and any scripts that were calling the API unauthenticated.
  - question: What happens to API clients when auth is on?
    answer: >-
      They need a token. Machine-to-machine callers should use the OIDC client credentials flow against a dedicated service account rather than a human user's credentials, so that access can be revoked without locking a person out.
  - question: Does RBAC cover the MCP server too?
    answer: >-
      The MCP endpoint sits behind the same authentication layer as the REST API. Treat an MCP connection with admin scope exactly as you would an admin API token, because that is what it is.
---

EDDI ships with OIDC and role-based access control, but a default install does not turn them on. That is a reasonable default for a laptop and a bad one for anything with a network route to it, because the management API can create agents, read conversations, and reach the secrets vault.

This guide gets authentication in front of a deployment and maps your existing identity groups onto EDDI's roles.

## What you are protecting

Worth being concrete about the exposure, because it motivates the work. An unauthenticated EDDI deployment lets anyone who can reach it create and modify agents, which means changing what prompts get sent and which tools get called. It also lets them read conversation history, which is wherever your users' data ended up, and reach the administration API surface generally.

The vault encrypts secrets at rest, so an attacker does not trivially walk away with your provider keys. They can, however, create an agent that uses those keys. Encryption at rest is not an access control.

## Before you start

You need a running EDDI deployment (see the Docker Compose guide) and either a Keycloak instance or another OIDC provider you can create a client in. If you have neither, the EDDI installer provisions Keycloak for you.

## Option A: let the installer provision Keycloak

On a fresh install, the flag does the work:

```bash
curl -fsSL https://raw.githubusercontent.com/labsai/EDDI/main/install.sh | bash -s -- --with-auth
```

Or `--full`, which brings up PostgreSQL, authentication, and monitoring together. This is the path worth taking if you do not already have an identity provider you are required to use, because it gets you a working realm, client, and role mapping without hand-assembly. The installer prints a one-time password for the `eddi` user, which you change at the first login.

## Option B: connect an existing identity provider

If your organization already runs Keycloak, you register EDDI there rather than standing up a new one. With Okta, Entra ID or Auth0, EDDI can check that provider's tokens on the API directly, but the Manager's login needs a Keycloak in between that brokers it.

The steps:

1. **Register the API** as `eddi-backend`. EDDI only checks the tokens it receives and never starts a login itself, so this client needs no secret and no redirect URI.
2. **Create a public client for the Manager** with the ID `eddi-frontend` and the redirect URI of your EDDI host. The Manager signs in through it in the browser, and the ID is fixed.
3. **Put `eddi-backend` into the token's audience.** EDDI answers 401 to tokens without it. In Keycloak this is an audience mapper on every client whose tokens EDDI should accept.
4. **Put the roles into the token.** EDDI reads them from `realm_access/roles`, which is where Keycloak puts realm roles. For another provider, set `quarkus.oidc.roles.role-claim-path` to the claim that holds them. The symptom of a miss is a successful login with no permissions.
5. **Point EDDI at the provider** with `QUARKUS_OIDC_TENANT_ENABLED=true`, `QUARKUS_OIDC_AUTH_SERVER_URL` and `QUARKUS_OIDC_CLIENT_ID=eddi-backend`. Also set `EDDI_KEYCLOAK_PUBLIC_URL` to the Keycloak address the browser uses, without the realm path. Without it, the Manager looks for Keycloak at `http://localhost:8180`. If EDDI reaches Keycloak under a different address than the browser does, set `QUARKUS_OIDC_TOKEN_ISSUER` to the public issuer as well.

The full list of OIDC settings is in the reference linked at the end.

## The five roles

No role includes another, so give a person every role they need:

| Role | Can do | Give it to |
| --- | --- | --- |
| `eddi-admin` | Everything, including agent setup, the vault, data requests, logs and the audit ledger | Platform owners, a short list |
| `eddi-editor` | Create and change agents, prompts and tools; deploy them | Prompt engineers, developers |
| `eddi-user` | Hold conversations with agents | People who use the agents |
| `eddi-viewer` | Read and converse over MCP; over REST only the documentation, usage and workspace listings | MCP clients that must not change anything |
| `eddi-approver` | Decide pending approvals | People who sign off agent actions |

Two things worth deciding deliberately rather than by default.

**Vault access follows `eddi-admin`.** If a prompt engineer needs to reference a secret, they reference it by vault key; they do not need to read its value. Resist the pull to hand out `eddi-admin` so someone can check whether a key is set.

**`eddi-viewer` is not an auditor role.** It sees only its own conversations. Reading the audit ledger or the logs of other people takes `eddi-admin`, and scraping metrics takes `eddi-admin` or `eddi-metrics`.

## Verify it actually works

The check that matters is negative: confirm the unauthenticated path is closed.

```bash
curl -i http://localhost:7070/agentstore/agents/descriptors
```

You want a 401. If you get anything that looks like a normal API response, authentication is not applied to the management API, and you should stop and fix that before going further.

Then confirm the positive path: log in to the Manager through the browser, and confirm each role you hand out behaves as it should. The useful test is not that `eddi-admin` works, but that `eddi-user` cannot modify an agent. Role mappings that silently grant more than intended are the common failure, and they only show up if you test for refusal rather than for success.

## Machine clients

Anything calling EDDI programmatically, CI jobs, backend services, scheduled tasks, needs its own service account using the client credentials flow. Not a human's token.

This matters more than it sounds. A pipeline authenticating as a departed employee is a pipeline that breaks on offboarding, and a shared token is one nobody can rotate without finding every consumer first.

## Once this is done

Administrative changes and agent turns now land in the append-only audit ledger with an identity attached. Before authentication, the ledger can tell you what happened; after it, who did it. Reads are not recorded. If you need a record of who looked at what, take it from your reverse proxy's access log.

If this deployment handles regulated data, the compliance page covers which frameworks the platform addresses and what remains your responsibility. Authentication is a precondition for most of them.
