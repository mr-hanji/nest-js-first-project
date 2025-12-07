<!-- Guidance for AI coding agents working on this NestJS project -->

# Copilot / AI instructions — nest-js-first-project

Purpose: give an AI agent immediate, actionable knowledge to be productive in this repository.

- **Big picture**: This is a NestJS application (TypeScript) using TypeORM and Postgres. Major modules:
  - `UsersModule` (`src/users/*`) — user repository + basic CRUD service.
  - `ProductsModule` (`src/products/*`) — placeholder DTOs/entities present.
  - `AuthModule` (`src/auth/*`) — currently minimal/incomplete; `auth.service.ts` is a partial file.
  - App-level wiring in `src/app.module.ts`: TypeORM configured with a Postgres connection and an entities glob.

- **Key files to inspect**:
  - `src/app.module.ts` — TypeOrm connection, entities glob: `__dirname + '/**/*.entity{.ts,.js}'`.
  - `src/main.ts` — app bootstrap, uses `passport.initialize()` and `passport.session()`.
  - `src/entities/users.entity.ts` — canonical entity (uses `@Column({ select: false })` for passwords).
  - `src/users/users.module.ts` / `users.service.ts` — example of `@InjectRepository(Users)` + `TypeOrmModule.forFeature([Users])`.
  - `package.json` — scripts for build/run/test (`start`, `start:dev`, `test`, `test:e2e`).

- **Project-specific conventions & patterns**:
  - Entities live under `src/entities` and are imported as default exports (e.g. `import Users from 'src/entities/users.entity'`).
  - Modules register repositories with `TypeOrmModule.forFeature([...])` and services inject repositories with `@InjectRepository(YourEntity)`.
  - Controller -> Service -> Repository flow: controllers are thin, services contain business logic and use repositories.
  - Tests: Jest config in `package.json` sets `rootDir` to `src` and expects `*.spec.ts` files under `src`.
  - Path imports use `baseUrl: './'` from `tsconfig.json`, so `import X from 'src/...'` is valid.

- **Integration points & dependencies to check when changing code**:
  - Authentication: `passport` + `@nestjs/jwt` + `bcryptjs` are installed. `main.ts` enables passport sessions — changes to auth should consider session vs JWT.
  - Database: TypeORM + `pg`. The app currently uses hard-coded DB credentials in `src/app.module.ts` — prefer environment variables but do not change credentials without confirming intent.
  - Entities glob picks up any `*.entity.ts`/`.js` under `src`; adding new entities should follow the existing filename and export patterns.

- **Developer workflows (commands)**
  - Install deps: `npm install`
  - Run in watch (development): `npm run start:dev`
  - Build: `npm run build`
  - Run tests: `npm run test` (unit), `npm run test:e2e` (e2e)
  - Lint/format: `npm run lint`, `npm run format`

- **Concrete examples to copy from**
  - Repository injection pattern: see `src/users/users.module.ts` + `src/users/users.service.ts` for `TypeOrmModule.forFeature([Users])` and `@InjectRepository(Users)` usage.
  - Password column pattern: `src/entities/users.entity.ts` uses `@Column({ select: false })` — queries must explicitly select password when needed.
  - Passport initialization: `src/main.ts` shows `app.use(passport.initialize()); app.use(passport.session());` — authentication code should respect session middleware.

- **What to watch out for / common pitfalls**
  - `src/auth/auth.service.ts` is incomplete; editing here is expected but check other modules for inter-dependencies.
  - `src/app.module.ts` currently contains a duplicated `AuthModule` import and hard-coded DB credentials — avoid making unrelated refactors that change runtime behavior without tests.
  - Product module files (`src/products/*`) are placeholders — adding features here will require creating DTOs, entities, and registering them with TypeORM.
  - Tests run with `rootDir: 'src'` — test files must live under `src` not `test` for unit tests (this repo does have a `test/` folder for e2e config).

- **When making changes**
  - Update or add entities under `src/entities` and export them as default to keep imports consistent.
  - Register new repositories in the module with `TypeOrmModule.forFeature([NewEntity])`.
  - Run `npm run build` and `npm run test` locally before pushing changes.
  - If touching auth, consider whether to use session-based or JWT flows — both libraries appear present but the implementation is partial.

If anything above is unclear or you want examples expanded (e.g., a suggested auth implementation or a sample Product entity + CRUD), tell me which part to expand and I will iterate.
