# Benchmark run

- Model: Gemini 4 Hydrogen
- Reasoning effort: High

## Task

When the user asks you to follow this file, carry out the benchmark prompt below in this directory. This run is already prepared: do not create another run directory or repeat the preparation handoff.

Follow [Record a run](../AGENTS.md#record-a-run) in the shared root instructions. Check the settings before starting. After verifying the site, deliver the URL and record this run in all three README tables.

Use the prompt snapshot in this file as the task. Do not read the repository's root prompt.md or replace this snapshot with a newer version. Keep this file unchanged during benchmark implementation so the original task remains recorded.

## Isolation

- Keep project files, dependencies, commands, and generated output inside this directory. Do not implement the benchmark in the repository root.
- Do not list, open, search, or copy from sibling run directories, including through tools, scripts, browser access, or symlinks.
- Do not use another model's or effort's results as examples or references.
- Do not read previous chats, saved task histories, or memories to learn about other benchmark runs.
- Limit file searches and project commands to this directory. Do not search the repository root or inspect Git history for earlier results. Shared root instructions may be loaded as guidance. The recording rules allow limited access to the root README.md.
- Cloudflare CLI (`cf`) may use the user's normal global authentication files. Keep its logs and generated output inside this directory. This exception does not allow access to other benchmark runs.
- The recording rules also allow access to this run’s own session records. Ask the user before reading other local files outside this directory.

## Benchmark prompt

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
