# Python Academy

A single, self-contained website that teaches Python from complete
zero-knowledge beginner through advanced topics — short concept
explanations paired with real, auto-graded, in-browser Python exercises.

## Stack

- **Frontend:** one static page ([server/public/index.html](server/public/index.html)),
  plain JS + CSS, no build step. Real Python execution happens entirely in
  the browser via [Pyodide](https://pyodide.org) (Python compiled to
  WebAssembly) — no code is ever sent to a server to run.
- **Backend:** Node.js + Express ([server/src](server/src)), used only for
  accounts and progress sync.
- **Database:** PostgreSQL (schema auto-created on first boot — see
  [server/src/db.js](server/src/db.js)).
- **Auth:** email + password, bcrypt-hashed, JWT session in an httpOnly
  cookie.

## The course

34 lessons across 4 tracks, each a short explanation + a live runnable
example + 1-2 hands-on exercises that are graded for real by actually
running your code:

1. **Absolute Basics** — how Python runs, variables & types, print/input &
   f-strings, operators, strings, if/elif/else, loops, lists, tuples & sets,
   dictionaries.
2. **Core Programming** — functions, `*args`/`**kwargs` & scope, lambda &
   map/filter/reduce, comprehensions, exceptions, file I/O, the standard
   library, regex basics.
3. **Object-Oriented Python** — classes, inheritance & polymorphism, dunder
   methods, iterators & generators, decorators, context managers.
4. **Advanced** — closures, type hints, itertools, concurrency concepts,
   JSON/data, testing, packaging, and four capstone projects that tie
   everything together.

Progress, XP, streaks and badges are saved to your account so they follow
you across devices. A searchable cheat-sheet page (built from the lesson
summaries) is included for quick reference once you're through the course.

## Running locally

Requires Node.js 18+ and a PostgreSQL instance (or a free one from
Render/Neon/Railway/Supabase).

```bash
cd server
cp .env.example .env   # fill in DATABASE_URL and JWT_SECRET
npm install
npm start
```

Then open http://localhost:3000.

## Deploying on Render (recommended, free tier available)

1. Push this repo to GitHub.
2. In Render, choose **New > Blueprint** and point it at the repo — it will
   read [render.yaml](render.yaml) and provision the web service (you'll
   still need to bring your own Postgres, e.g. a free one from
   [Neon](https://neon.tech), and paste its connection string into
   `DATABASE_URL` when prompted).
3. Deploy. Open the URL, sign up, and start learning.
