# Benchmark instructions

This repository compares models on the same task. Keep each benchmark run separate so that earlier results do not influence later runs.

## Prepare a benchmark

When the user asks for a benchmark with a model and reasoning effort, prepare its directory and hand the task back to the user. Do not run the prompt or build, install, test, or deploy anything during preparation.

1. Check the current working directory. Use the known location of this file to identify the repository root without searching other run directories.
2. Get the model and reasoning effort from the request. Ask for any missing or unclear value before creating the directory.
3. Join the model, effort and any requested special tier with hyphens. Use lowercase letters, replace spaces with hyphens and keep version dots. For example, `GPT 6.3 Astra` with `High` and `Fast` becomes `gpt-6.3-astra-high-fast`.
4. The target must be a direct child of the repository root. Use its absolute path so that a request made inside another run does not create a nested run.
5. Check only whether that exact target path exists. If it exists, stop and ask the user what to do. Do not read, reuse, clear, or overwrite it, even if it is the current working directory. Do not add a suffix on your own.
6. Create the target directory. If creation reports that the path already exists, follow the same stop-and-ask rule.
7. Read only these root files as preparation inputs. Use `prompt.md` for the snapshot in step 9. Copy `cloudflare.config.ts`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` and `.gitignore` into the new directory.
8. Edit the copies only. In `cloudflare.config.ts`, set `worker.name` to the run directory name with dots replaced by dashes. For example, `gpt-6.1-sol-high` becomes `gpt-6-1-sol-high`. In `package.json`, set `scripts.deploy` to `cf deploy public`. Leave all other settings unchanged.
9. Create `AGENTS.md` inside the new directory using the template below. Replace `{{MODEL}}` and `{{EFFORT}}` with the requested values. If the user requested a special service tier, add it below the reasoning effort. Replace `{{PROMPT_SNAPSHOT}}` with the full current contents of root `prompt.md`, including its original language and formatting. Do not use a link, summary, translation, or placeholder instead of the prompt. This copy records the exact task for the run, even if root `prompt.md` changes later.
10. Check the model, effort, service tier if requested, isolation rules, recording link and exact prompt snapshot in the new `AGENTS.md`. Check that the five copies match the originals except for the expected Worker name and deploy script. Keep the same `accountId`, `worker.compatibilityDate` and exact `cf` version. Do not start the benchmark.
11. Reply with the absolute target path, a shell-quoted `cd` command, and these manual steps:

    - Change to the target directory in the terminal.
    - Start a fresh chat in that directory with the selected client, such as Codex or Antigravity CLI. Select the requested model, effort and any requested service tier. Do not resume or fork a chat.
    - Send: `Сделай мне так, как написано в AGENTS.md`.

    The user does not need to copy the benchmark prompt into the chat. End preparation there; the user starts the benchmark manually.

Changing directories does not clear chat history. A new chat is needed to avoid carrying context from preparation or earlier runs into the benchmark.

## Run instructions template

Use this template only when creating a new run's `AGENTS.md`. The placeholders must be replaced during preparation. The benchmark prompt belongs at the end of the file, so its contents can be copied without rewriting them.

```markdown
# Benchmark run

- Model: {{MODEL}}
- Reasoning effort: {{EFFORT}}

## Task

When the user asks you to follow this file, carry out the benchmark prompt below in this directory. This run is already prepared: do not create another run directory or repeat the preparation handoff.

Follow [Record a run](../AGENTS.md#record-a-run) in the shared root instructions. Check the settings before starting. After verifying the site, deliver the URL and record this run in all three results sections of the README.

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

{{PROMPT_SNAPSHOT}}
```

## Work inside a benchmark directory

When the user asks you to follow the run's `AGENTS.md`, carry out its embedded benchmark prompt there. The directory is already prepared; do not create a new one or repeat the handoff. Keep project files, dependencies, commands, and generated output inside that directory. Do not implement the benchmark in the repository root.

Follow [Record a run](#record-a-run) for the settings check, delivery and README update.

- Do not list, open, search, or copy from sibling run directories, including through tools, scripts, browser access, or symlinks.
- Do not use results from another model or effort as examples or references.
- Do not read previous chats, saved task histories, or memories to learn about other benchmark runs.
- Limit file searches and project commands to the current benchmark directory. Do not search the repository root or inspect Git history for earlier results.
- Use the prompt snapshot in the run’s `AGENTS.md`. Read the root prompt only during preparation. During a run, limit access to root files to the shared instructions and the parts of `README.md` allowed by [Record a run](#record-a-run).
- The run’s deployment CLI may use the user's normal global authentication files. Keep its logs and generated output inside this directory. This exception does not allow access to other benchmark runs.
- The recording rules also allow access to this run’s own session records. Ask the user before reading other local files outside this directory.

## Record a run

1. Before starting and before recording, check the model, reasoning effort and any requested service tier for the task turns. If they differ from the request, report the mismatch and leave the run out of the results. Ask if you cannot confirm the settings.
2. After deployment, verify the site and send its public URL in a progress message. Stop measurement at that message. Record the results before your final reply.
3. Use only the main session for this run. Match its ID and working directory. You may read its local settings, timing, usage and tool records outside the run directory. Keep raw records private. Include all task turns through delivery, even failed attempts in this session. Exclude other sessions, other agents and work after delivery.
4. Update the provider’s table in **Benchmarks**, **Timing and activity** and **Token usage** in the root `README.md`. Read only headings, table headers, the first three columns, this run’s rows and the token summary. Search for this run’s directory link in **Benchmarks** and match its other rows by the first three columns. Preserve all other rows.
5. Keep the same order in all three sections. Add a new provider at the end of each section with its own heading and a copy of that section’s table header. Within a provider, keep each model family together and list versions from oldest to newest. Add new families last. Group variants of each version by tier (Default, Fast, UltraFast), then by increasing reasoning effort. Put Vanilla immediately after the matching standard run.

Start each row with the same three values.

- **Model** — Give the model name, such as `GPT-6.3 Astra` or `Gemini 4 Neon`. For a Vanilla run, add `(Vanilla)` after the model name.
- **Reasoning effort** — Give the effort, such as `High` or `Persistent`.
- **Service tier** — Give the requested tier, such as `Fast` or `UltraFast`, or `Default` if none was requested.

Record the remaining fields by table.

- **Benchmarks** — Use `[Source](./<directory>/)` and `[Live demo](<verified URL>/)` with one trailing slash each. Record total tokens and both times. For task time, add turn durations up to delivery. Include tools and waits within turns. Exclude gaps between turns. Elapsed time spans the first task turn’s start to delivery, including gaps.
- **Timing and activity** — Record the UTC date of the first task turn and its first-token delay in milliseconds. Measure first and last successful deploys from task start to command completion, including gaps. For one deploy, use its time twice. Round all times except first token to `m:ss` after adding durations. Count responses with usage, model tool calls including waits, and shell commands including failures separately.
- **Token usage** — Sum each response once. Check Codex usage against turn totals when available. In Antigravity CLI, match generations to steps and count each pair once. Input includes cache reads. Add them only when the client reports fresh input separately. Record input, cached input, uncached input (input minus cached), cache share (cached divided by input), output and reasoning. Output includes reasoning. Total tokens equal input plus output.

Use `—` for any metric you cannot measure for the full task through delivery. Explain the gap in your reply. Update the summary by removing this run’s old contribution and adding its new one. Count only runs with known total, input and cached tokens. Divide summed cached tokens by summed input for the overall cache share. Group thousands with commas in counts and milliseconds. Round percentages to one decimal place. Verify the sums, links and one row per section for this run.

## Repository maintenance

These preparation rules apply to benchmark requests. Explicit requests to edit shared files such as `README.md`, `prompt.md`, or `AGENTS.md` are repository maintenance and may be handled in the root. They do not allow reading benchmark directories unless the user explicitly asks for it.
