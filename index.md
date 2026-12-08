---
title: AutoMapper TypeScript
description: Map TypeScript objects by convention, then configure only the differences.
---

AutoMapper TypeScript is an object-to-object mapper. It handles matching properties, nested models, and flattening so your mapping code stays focused on real transformations.

**[Get started](/getting-started/overview)**

Choose a mapping strategy, install the packages, and create your first mapper.

**[Follow the tutorial](/tutorial/preface)**

Build a class-based mapping from source model to DTO.

**[Configure mappings](/mapping-configuration/overview)**

Customize members, callbacks, constructors, conventions, and converters.

**[Browse the API](/api)**

Read generated signatures for every public package export.

:::info
[AutoMapper 10](/changelog/v10-0-0) adds NestJS 12 support and requires Node.js 22 or later. The packages remain ESM-only. If you are upgrading from v8 or earlier, read [Migrating to AutoMapper 9](/getting-started/migrate-v9) first.
:::

## Packages

| Package | Purpose |
| --- | --- |
| `@automapper/core` | Mapper, mapping configuration, conventions, and member functions |
| `@automapper/classes` | Decorator metadata for classes |
| `@automapper/pojos` | Explicit metadata for interfaces and plain objects |
| `@automapper/mikro` | Classes strategy adapted for MikroORM 6 |
| `@automapper/sequelize` | Classes strategy adapted for Sequelize 6 |
| `@automapper/nestjs` | NestJS 10, 11, and 12 integration |
