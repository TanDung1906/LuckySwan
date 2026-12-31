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

## Add TOEIC papers

Papers are private. Git ignores the `storage` folder, so they stay on your computer.
Learners need at least one published Listening and one Reading paper. Their first exam opens Learn and Words.

### Add questions from a practice book

Put them in `storage/books/<name>/questions.json`, next to their sounds and pictures (the format is in `server/src/modules/lessons/book-file.ts`), then run
`npm run import-book <name> "<Title of the book>"`. Run it again after correcting the file. Questions an admin changed on the Lessons page stay as they are.

### Make the voices of the words

`npm run make-voices` makes an American and a British sound for each word and example, with the free Gemini key and ffmpeg. Files that are there are skipped.
The free plan stops after some recordings each day: run it again the next day. Until then the browser reads the missing ones.

### Turn a scanned book into questions

1. Get a free key at Google AI Studio and add it to `.env` as `GEMINI_API_KEY`.
2. Put the files of the book in one folder, anywhere on your computer, with these names. The Import page finds them by name.
   Only the two Reading files are needed. Listening needs its book, its answers and one script (LC) for each test.
   Missing files can come later: import the folder again with the same name.

   ```text
   ETS 2026/
     READING.pdf             all tests of the book
     READING ANSWERS.pdf
     LISTENING.pdf
     LISTENING ANSWERS.pdf
     EXPLAIN/
       RC1.pdf ... RC10.pdf  Reading explanations, the number is the test
       LC1.pdf ... LC10.pdf  Listening scripts
     AUDIO/
       Test 1/
         01.mp3              question 1
         32-34.mp3           questions 32 to 34
   ```
3. Sign in as an admin, open Papers, choose the certificate and the folder.
4. Make the questions of one test, check the red questions, then publish. The To check page has the red questions of every paper, and publishes all ready papers at once. `Make all` puts a whole part in line, and more tests can join the line while it works.

To make the first admin, run this in the database: `UPDATE users SET role = 'admin' WHERE email = 'you@example.com';`

## Check

- `npm test`. The tests that need a database are skipped unless `TEST_DATABASE_URL` points to a spare one with the migrations applied.
- `npm run typecheck`

## Structure

```text
client/src/
  app/              routes and global styles
  features/         one folder per feature: pages, components, styles, images
    auth/
    home/
    learn/          the day, lessons and word cards
    tests/          one full exam with papers drawn by chance
  shared/           used by two or more features
server/
  migrations/       database changes, in order; never edit one that has run
  src/
    database/       connection and migration runner
    email/          sends email through Gmail
    modules/        one folder per feature: routes, logic, tests
      auth/
      certificates/
      health/
      tests/
    shared/         used by two or more modules
    testing/        helpers for tests
design/             page drafts
```

Rules:

- A new feature gets a folder in `client/src/features` and one in `server/src/modules`.
- Features do not import from each other. Move shared code to `shared`.
- Tests sit next to the code they check.
