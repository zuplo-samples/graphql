---
title: Introduction
description:
  A Zuplo gateway that proxies a public GraphQL API with edge caching, query
  depth limiting, and operation analytics.
---

# GraphQL Gateway

This developer portal documents a [Zuplo](https://zuplo.com) gateway that sits
in front of the public
[Countries GraphQL API](https://countries.trevorblades.com). It shows how to run
a GraphQL endpoint through Zuplo and layer on the gateway features GraphQL
clients usually have to build themselves.

## What this gateway does

- **Proxies GraphQL** — a single `POST /graphql` route forwards operations to the
  upstream API using the URL Rewrite handler.
- **Caches queries at the edge** — identical `query` operations are served from a
  ZoneCache, even when their request bodies differ byte-for-byte. Look for the
  `x-cache: HIT` response header.
- **Limits query depth** — deeply nested queries are rejected before they reach
  the origin, protecting against denial-of-service.
- **Reports analytics** — failed operations are classified and surfaced in the
  Zuplo GraphQL analytics view.

## Try it

Open the **GraphQL API** tab to browse the schema and run queries in the
playground, or send a request directly:

```graphql
query {
  countries {
    code
    name
    emoji
  }
}
```

## Learn more

- [GraphQL on Zuplo](https://zuplo.com/docs/articles/graphql)
- [Secure your GraphQL API](https://zuplo.com/docs/articles/graphql-security)
- [Cache GraphQL responses](https://zuplo.com/docs/articles/graphql-caching)
