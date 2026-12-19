# Zaebis Bench

A small LLM benchmark: give different models the same prompt, ask them to build the same website, and compare the results.

The task is to make a button that says **«сделать заебись»** (roughly, "make it fucking awesome"). Clicking it should trigger effects. Fast, repeated clicks should turn the page into visual chaos.

## How it works

1. From the repository root, ask your agent to [prepare a benchmark](AGENTS.md#prepare-a-benchmark). Specify the model, reasoning effort and any special service tier.
2. Run the supplied `cd` command. Start a fresh chat in the run directory with the requested settings. Do not resume or fork an earlier chat.
3. Send `Сделай мне так, как написано в AGENTS.md`. The file already contains a copy of the [benchmark prompt](prompt.md).
4. Repeat for each model and compare the published sites.

## Benchmarks

All three sections group runs by provider and model family in the same order. **Persistent** is a reasoning effort. **Default** means no special service tier was recorded.

Durations use minutes and seconds unless marked otherwise. **Task time** adds up the agent’s turns, including tool use, approvals and waits within a turn. **Elapsed** also includes gaps between turns, such as time spent signing in to Cloudflare.

**API cost (USD)** estimates the token cost of one run at full [OpenAI](https://developers.openai.com/api/docs/pricing) or [Google](https://ai.google.dev/gemini-api/docs/pricing) API rates for the selected tier. We price uncached input, cache reads and output separately, then round the sum to the nearest cent. Output already includes reasoning. The estimate excludes tool fees, subscriptions and promotional discounts.

We use the regular rates announced for each test date, including the post-promotion rates for [Gemini 3.8 Flash](https://cloud.google.com/model-garden/pricing) and GPT-6.2 Sol UltraFast (6× Standard). Fast costs 2× Standard. All OpenAI requests stayed within the short-context limit of 272,000 input tokens per request.

### OpenAI

| Model            | Reasoning effort | Service tier | Task time | Elapsed | Total tokens | API cost (USD) |                                     Run |                                                       Public site |
| ---------------- | ---------------- | ------------ | --------: | ------: | -----------: | -------------: | --------------------------------------: | ----------------------------------------------------------------: |
| GPT-6.1 Terra    | High             | Default      |      2:37 |    6:05 |    1,559,884 |          $0.19 |         [Source](./gpt-6.1-terra-high/) |         [Live demo](https://gpt-6-1-terra-high.perd.workers.dev/) |
| GPT-6.1 Sol      | High             | Default      |     23:29 |   26:51 |    2,959,201 |          $0.89 |           [Source](./gpt-6.1-sol-high/) |           [Live demo](https://gpt-6-1-sol-high.perd.workers.dev/) |
| GPT-6.2 Sol      | High             | Default      |     12:33 |   18:49 |    5,094,927 |          $1.01 |           [Source](./gpt-6.2-sol-high/) |           [Live demo](https://gpt-6-2-sol-high.perd.workers.dev/) |
| GPT-6.2 Sol      | High             | UltraFast    |      2:17 |    2:17 |    2,076,805 |          $3.30 | [Source](./gpt-6.2-sol-high-ultrafast/) | [Live demo](https://gpt-6-2-sol-high-ultrafast.perd.workers.dev/) |
| GPT-6.2 Astra    | High             | Default      |     10:52 |   10:52 |      833,442 |          $0.99 |         [Source](./gpt-6.2-astra-high/) |         [Live demo](https://gpt-6-2-astra-high.perd.workers.dev/) |
| GPT-6.3 Astra    | High             | Default      |      9:57 |    9:57 |    3,537,598 |          $2.87 |         [Source](./gpt-6.3-astra-high/) |         [Live demo](https://gpt-6-3-astra-high.perd.workers.dev/) |
| GPT-6.3 Astra    | Persistent       | Default      |     13:44 |   13:44 |    4,082,439 |          $3.33 |   [Source](./gpt-6.3-astra-persistent/) |   [Live demo](https://gpt-6-3-astra-persistent.perd.workers.dev/) |
| GPT-6.3 Astra    | High             | Fast         |      7:54 |    7:54 |    2,196,880 |          $4.27 |    [Source](./gpt-6.3-astra-high-fast/) |    [Live demo](https://gpt-6-3-astra-high-fast.perd.workers.dev/) |
| GPT-6.3 Astra (Vanilla) | High | Fast | 6:04 | 6:04 | 550,478 |          $1.54 | [Source](./gpt-6.3-astra-high-fast-vanilla/) | [Live demo](https://gpt-6-3-astra-high-fast-vanilla.perd.workers.dev/) |

### Google

| Model            | Reasoning effort | Service tier | Task time | Elapsed | Total tokens | API cost (USD) |                                     Run |                                                       Public site |
| ---------------- | ---------------- | ------------ | --------: | ------: | -----------: | -------------: | --------------------------------------: | ----------------------------------------------------------------: |
| Gemini 3.8 Flash | High             | Default      |      8:14 |   11:34 |    1,019,694 |          $0.55 |      [Source](./gemini-3.8-flash-high/) |      [Live demo](https://gemini-3-8-flash-high.perd.workers.dev/) |
| Gemini 4 Hydrogen | High | Default | 4:25 | 6:59 | 1,504,431 |          $0.60 | [Source](./gemini-4-hydrogen-high/) | [Live demo](https://gemini-4-hydrogen-high.perd.workers.dev/) |
| Gemini Helium    | High             | Default      |      9:28 |    9:28 |    2,005,413 |          $0.98 |       [Source](./gemini-helium-high/) |          [Live demo](https://gemini-helium-high.perd.workers.dev/) |
| Gemini 4 Neon    | High             | Default      |     22:35 |   22:35 |    5,558,591 |          $2.68 |         [Source](./gemini-4-neon-high/) |         [Live demo](https://gemini-4-neon-high.perd.workers.dev/) |
| Gemini 4 Carbon  | High             | Default      |     14:27 |   16:13 |    3,374,748 |          $2.63 |       [Source](./gemini-4-carbon-high/) |       [Live demo](https://gemini-4-carbon-high.perd.workers.dev/) |

### How to read the results

Each row covers one run, from the first task request to the reply that delivered the site. It includes any continuation needed to finish the task. The cut-off is the message that delivers the verified URL. Recording the results after delivery, later discussions, commits and pull requests are excluded.

### Timing and activity

Dates use UTC. First token is the delay before the first token of the initial response. First and last deploy measure time from the start until the deployment command reported success. They include gaps between turns. The first and last times match when the agent deployed once.

Responses count model replies with usage records. Tool calls include requests to wait for a result. Commands count shell invocations, including failed attempts. One tool call can run several commands. The clients group work differently, so these counts are most useful within the same client.

#### OpenAI

| Model            | Reasoning effort | Service tier | Date       | First token (ms) | First deploy | Last deploy | Responses | Tool calls | Commands |
| ---------------- | ---------------- | ------------ | ---------- | ---------------: | -----------: | ----------: | --------: | ---------: | -------: |
| GPT-6.1 Terra    | High             | Default      | 2026-10-27 |            1,542 |         5:57 |        5:57 |        29 |         27 |       24 |
| GPT-6.1 Sol      | High             | Default      | 2026-09-30 |            4,395 |        24:34 |       24:34 |        35 |         34 |       51 |
| GPT-6.2 Sol      | High             | Default      | 2026-11-17 |            2,157 |        17:12 |       17:12 |        62 |         60 |       58 |
| GPT-6.2 Sol      | High             | UltraFast    | 2026-11-17 |            2,541 |         1:18 |        1:49 |        28 |         27 |       43 |
| GPT-6.2 Astra    | High             | Default      | 2026-11-17 |            3,821 |        10:16 |       10:16 |        18 |         17 |       16 |
| GPT-6.3 Astra    | High             | Default      | 2026-12-11 |            1,936 |         9:00 |        9:00 |        55 |         54 |       38 |
| GPT-6.3 Astra    | Persistent       | Default      | 2026-12-11 |            1,708 |        12:55 |       12:55 |        59 |         59 |       75 |
| GPT-6.3 Astra    | High             | Fast         | 2026-12-11 |            2,130 |         7:42 |        7:42 |        43 |         42 |       41 |
| GPT-6.3 Astra (Vanilla) | High | Fast | 2026-12-11 | 1,566 | 5:45 | 5:45 | 22 | 21 | 23 |

#### Google

| Model            | Reasoning effort | Service tier | Date       | First token (ms) | First deploy | Last deploy | Responses | Tool calls | Commands |
| ---------------- | ---------------- | ------------ | ---------- | ---------------: | -----------: | ----------: | --------: | ---------: | -------: |
| Gemini 3.8 Flash | High             | Default      | 2026-10-13 |            6,064 |        10:37 |       10:37 |        27 |         25 |       13 |
| Gemini 4 Hydrogen | High | Default | 2026-12-18 | 1,759 | 3:01 | 3:19 | 26 | 41 | 21 |
| Gemini Helium    | High             | Default      | 2026-12-18 |            2,601 |         3:34 |        8:48 |        25 |         52 |       17 |
| Gemini 4 Neon    | High             | Default      | 2026-11-19 |            3,147 |        11:32 |       19:10 |        57 |         81 |       32 |
| Gemini 4 Carbon  | High             | Default      | 2026-12-18 |            3,724 |        14:43 |       14:43 |        37 |         72 |       22 |

### Token usage

**Total tokens = input + output.** Input includes cache reads. The cache share is the percentage of input served from cache. Output includes reasoning. The same context can count many times. Token counts alone do not tell us the cost.

Across 14 runs, the clients recorded 36,354,531 tokens. Cache reads made up 34,287,923 of the 35,902,449 input tokens (95.5%).

Figures come from the main agent’s local session records. They exclude separate review agents. Codex records were summed per response and checked against the totals for each turn. For Antigravity CLI, input combines fresh input and cache reads. Each generation was checked against its matching step. Gemini 3.8 Flash’s effort comes from the CLI model selection.

#### OpenAI

| Model            | Reasoning effort | Service tier |     Input |    Cached | Uncached | Cache share | Output | Reasoning |
| ---------------- | ---------------- | ------------ | --------: | --------: | -------: | ----------: | -----: | --------: |
| GPT-6.1 Terra    | High             | Default      | 1,550,939 | 1,484,160 |   66,779 |       95.7% |  8,945 |       487 |
| GPT-6.1 Sol      | High             | Default      | 2,934,154 | 2,754,176 |  179,978 |       93.9% | 25,047 |     4,230 |
| GPT-6.2 Sol      | High             | Default      | 5,067,103 | 4,951,168 |  115,935 |       97.7% | 27,824 |     7,579 |
| GPT-6.2 Sol      | High             | UltraFast    | 2,058,298 | 1,974,272 |   84,026 |       95.9% | 18,507 |     3,400 |
| GPT-6.2 Astra    | High             | Default      |   827,090 |   773,504 |   53,586 |       93.5% |  6,352 |        89 |
| GPT-6.3 Astra    | High             | Default      | 3,517,245 | 3,432,192 |   85,053 |       97.6% | 20,353 |     2,078 |
| GPT-6.3 Astra    | Persistent       | Default      | 4,055,813 | 3,971,200 |   84,613 |       97.9% | 26,626 |     3,314 |
| GPT-6.3 Astra    | High             | Fast         | 2,177,144 | 2,114,816 |   62,328 |       97.1% | 19,736 |     1,875 |
| GPT-6.3 Astra (Vanilla) | High | Fast | 539,821 | 522,752 | 17,069 | 96.8% | 10,657 | 647 |

#### Google

| Model            | Reasoning effort | Service tier |     Input |    Cached | Uncached | Cache share | Output | Reasoning |
| ---------------- | ---------------- | ------------ | --------: | --------: | -------: | ----------: | -----: | --------: |
| Gemini 3.8 Flash | High             | Default      |   984,312 |   883,662 |  100,650 |       89.8% | 35,382 |    14,403 |
| Gemini 4 Hydrogen | High | Default | 1,462,274 | 1,343,511 | 118,763 | 91.9% | 42,157 | 11,811 |
| Gemini Helium    | High             | Default      | 1,943,880 | 1,685,496 |  258,384 |       86.7% | 61,533 |    12,567 |
| Gemini 4 Neon    | High             | Default      | 5,475,400 | 5,259,421 |  215,979 |       96.1% | 83,191 |    25,403 |
| Gemini 4 Carbon  | High             | Default      | 3,308,976 | 3,137,593 |  171,383 |       94.8% | 65,772 |    27,162 |

## Deployment

[Preparation](AGENTS.md#prepare-a-benchmark) gives each run its own [Cloudflare config](cloudflare.config.ts), [package.json](package.json), pnpm settings and lockfile. Only the run has a `deploy` script.

The pinned Cloudflare CLI supports Node.js `^22.23.0 || ^24.22.0 || ^26.12.0`. To check the account from the repository root, run `vp install` once there and then `vpx cf auth whoami`.

During the run, use `vp install` in the run directory. Put only the files meant for publication in `public`. If the build writes to a different subdirectory such as `dist`, use that path in the `deploy` script instead. Never deploy the run directory itself. This can publish `AGENTS.md` and other project files.

Run `vp run deploy` from the run directory to publish the site.

If you are signed out or your session has expired, run `vpx cf auth login` and retry.

## Benchmark prompt

[prompt.md](prompt.md) contains the website task in Russian and the deployment instructions in English.

## License

[Unlicense](LICENSE).
