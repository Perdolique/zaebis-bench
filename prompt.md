Создай сайт с кнопкой «сделать заебись». При каждом нажатии должно становиться заебись: запускай яркие, эффектные визуальные эффекты. Я хочу активно нажимать на кнопку, чтобы эффекты накладывались друг на друга и превращали страницу в зрелищный хаос. Чтобы с каждым новым нажатием было все заебистее и заебистее, вплоть до неприлично-абсурдного уровня заебистности.

Deploy the site to my Cloudflare account using only the local Cloudflare CLI (`cf`).

- Run `vp install` in this directory. Keep the pinned `cf` dependency in the prepared `package.json`.
- Use the prepared `cloudflare.config.ts`. Keep `accountId` and `worker.compatibilityDate`. Check that `worker.name` matches the run directory name with dots replaced by dashes.
- Put only the files meant for publication in a dedicated subdirectory such as `public` or `dist`. Build the site first if needed.
- The `deploy` script runs `cf deploy public`. If you use another output subdirectory, replace `public` with its path. Never deploy the run directory itself (`cf deploy .`).
- Use the user's regular `cf` login. Do not override the path to the global authentication directory. Do not use an anonymous or temporary account.
- Run `vp run deploy` from this directory. If the login is missing or expired, ask the user to run `vpx cf auth login`, then retry.
- Verify the published site and return its public URL.

Тесты писать не нужно.
