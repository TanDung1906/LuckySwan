# LuckySwan

A personal web app for learning English.

## Requirements

- Node.js 22
- PostgreSQL

## Setup

1. Create a database named `lucky_swan`.
2. Copy `.env.example` to `.env` and enter your database password.
   If the password has special characters (such as `@` or `#`), URL-encode them.
3. Run `npm install`.
4. Run `npm run migrate` to create the tables. Run it again after adding a file to `server/migrations`.

## Run

Open two terminals:

- `npm run server`
- `npm run client`

Then open http://localhost:5173.

Sign-up codes appear in the `npm run server` terminal until you connect Gmail:

1. Turn on 2-Step Verification for the Gmail account that sends the codes.
2. Create an app password at https://myaccount.google.com/apppasswords.
3. Put the address in `GMAIL_USER` and the password in `GMAIL_APP_PASSWORD` in `.env`. Then restart the server.

## Check

- `npm test`. The account tests that need a database are skipped unless `TEST_DATABASE_URL` points to a spare one with the migrations applied.
- `npm run typecheck`

## Structure

```text
client/src/
  app/              routes and global styles
  features/         one folder per feature: pages, components, styles, images
    auth/
    home/
  shared/           used by two or more features
server/
  migrations/       database changes, in order; never edit one that has run
  src/
    database/       connection and migration runner
    email/          sends email through Gmail
    modules/        one folder per feature: routes, logic, tests
      auth/
      health/
    testing/        helpers for tests
design/             page drafts
```

Rules:

- A new feature gets a folder in `client/src/features` and one in `server/src/modules`.
- Features do not import from each other. Move shared code to `shared`.
- Tests sit next to the code they check.
