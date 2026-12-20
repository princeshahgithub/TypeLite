# TypeLite

TypeLite is a typing test web app with Time and Words modes, Beginner, Standard, and Expert difficulty, live WPM and accuracy, results, leaderboard, profile, and dark and light themes.

The original interface and colors are preserved: dark background `#0f1115`, cards `#1a1f2a`, purple accent `#7c3aed`, green `#22c55e`, and red `#ef4444`.

## Run locally

```bash
npm run serve
```

Open `http://localhost:8000/index.html`.

## Test

```bash
npm test
```

The offline tests cover WPM, raw WPM, accuracy, consistency, and errors per second in `scoring.js`.

## Command cheat sheet

| Task | Command or page |
| --- | --- |
| Start local frontend | `npm run serve` |
| Run scoring tests | `npm test` |
| Typing test | `index.html` |
| Leaderboard | `leaderboard.html` |
| Results | `results.html` |
| Profile | `profile.html` |
| Premium demo | `premium.html` |
| Database schema | `database_setup.sql` |

## Backend status

This import contains the supplied frontend and database schema. The PHP backend was not supplied. These endpoints are referenced by the frontend but are not present in this repository:

- `php/login.php`
- `php/register.php`
- `php/logout.php`
- `php/me.php`
- `php/user_stats.php`
- `php/save_result.php`
- `php/leaderboard.php`
- `php/premium.php`
- `php/simple-cancel.php`

Because the backend and music assets are missing, real accounts, saved results, live leaderboard data, profile data, premium activation, and background music tracks cannot run from this import alone. The typing test and scoring math run in the browser.

## Premium status

Premium is a labeled demo state only in this import. No payment form is included and no card details are collected. Real premium activation requires a hosted payment provider and a server-side entitlement check.

## Security notes

- The seeded admin account and sample results were removed from `database_setup.sql`.
- The Voiceflow widget was removed.
- Leaderboard, navigation, and results rendering escape user-controlled text.
- Registration requires a password of at least 12 characters in the frontend. Server-side validation, CSRF protection, rate limiting, and score plausibility checks still belong in the missing backend.
- Scores are computed in the browser, so a future backend must validate them before trusting leaderboard entries.

## Database

`database_setup.sql` defines `users`, `results`, and optional `sessions` tables for MySQL. It contains schema only and no seeded users or results.

## Live demo

Static GitHub Pages demo in `docs/index.html`: typing test with Time and Words modes, Beginner, Standard, and Expert difficulty, live WPM, accuracy, and timer, results with world-record comparison, sample leaderboard and profile, demo login and register, and premium shown as a labeled demo state with no payment form. PHP, MySQL, and real accounts cannot run on GitHub Pages.

Validate the demo with `node tools/validate-demo.mjs`.
