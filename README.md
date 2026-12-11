# Zaebis Bench

A small LLM benchmark: give different models the same prompt, ask them to build the same website, and compare the results.

The task is to make a button that says **«сделать заебись»** (roughly, "make it fucking awesome"). Clicking it should trigger effects. Fast, repeated clicks should turn the page into visual chaos.

## How it works

1. Give each model the same [benchmark prompt](prompt.md).
2. Let each model plan, build, and deploy the website.
3. Try the results and compare how well each model handled the same task.

## Benchmarks

Each table lists the same runs in the same order. **Persistent** is a reasoning effort. **Default** means no special service tier was recorded.

Durations use minutes and seconds unless marked otherwise. **Task time** adds up the agent’s turns, including tool use, approvals and waits within a turn. **Elapsed** also includes gaps between turns, such as time spent signing in to Cloudflare.

| Model            | Reasoning effort | Service tier | Task time | Elapsed | Total tokens |                                     Run |                                                       Public site |
| ---------------- | ---------------- | ------------ | --------: | ------: | -----------: | --------------------------------------: | ----------------------------------------------------------------: |
| GPT-6.2 Astra    | High             | Default      |     10:52 |   10:52 |      833,442 |         [Source](./gpt-6.2-astra-high/) |         [Live demo](https://gpt-6-2-astra-high.perd.workers.dev/) |
| GPT-6.1 Terra    | High             | Default      |      2:37 |    6:05 |    1,559,884 |         [Source](./gpt-6.1-terra-high/) |         [Live demo](https://gpt-6-1-terra-high.perd.workers.dev/) |
| GPT-6.1 Sol      | High             | Default      |     23:29 |   26:51 |    2,959,201 |           [Source](./gpt-6.1-sol-high/) |           [Live demo](https://gpt-6-1-sol-high.perd.workers.dev/) |
| Gemini 3.8 Flash | High             | Default      |      8:14 |   11:34 |    1,019,694 |      [Source](./gemini-3.8-flash-high/) |      [Live demo](https://gemini-3-8-flash-high.perd.workers.dev/) |
| GPT-6.2 Sol      | High             | Default      |     12:33 |   18:49 |    5,094,927 |           [Source](./gpt-6.2-sol-high/) |           [Live demo](https://gpt-6-2-sol-high.perd.workers.dev/) |
| GPT-6.2 Sol      | High             | UltraFast    |      2:17 |    2:17 |    2,076,805 | [Source](./gpt-6.2-sol-high-ultrafast/) | [Live demo](https://gpt-6-2-sol-high-ultrafast.perd.workers.dev/) |
| Gemini 4 Neon    | High             | Default      |     22:35 |   22:35 |    5,558,591 |         [Source](./gemini-4-neon-high/) |         [Live demo](https://gemini-4-neon-high.perd.workers.dev/) |
| GPT-6.3 Astra    | High             | Default      |      9:57 |    9:57 |    3,537,598 |         [Source](./gpt-6.3-astra-high/) |         [Live demo](https://gpt-6-3-astra-high.perd.workers.dev/) |
| GPT-6.3 Astra    | Persistent       | Default      |     13:44 |   13:44 |    4,082,439 |   [Source](./gpt-6.3-astra-persistent/) |   [Live demo](https://gpt-6-3-astra-persistent.perd.workers.dev/) |
| GPT-6.3 Astra    | High             | Fast         |      7:54 |    7:54 |    2,196,880 |    [Source](./gpt-6.3-astra-high-fast/) |    [Live demo](https://gpt-6-3-astra-high-fast.perd.workers.dev/) |
| GPT-6.3 Astra (Vanilla) | High | Fast | 6:04 | 6:04 | 550,478 | [Source](./gpt-6.3-astra-high-fast-vanilla/) | [Live demo](https://gpt-6-3-astra-high-fast-vanilla.perd.workers.dev/) |

### How to read the results

Each row covers one run, from the first task request to the reply that delivered the site. It includes any continuation needed to finish the task. The cut-off is the message that delivers the verified URL. Recording the results after delivery, later discussions, commits and pull requests are excluded.

### Timing and activity

Dates use UTC. First token is the delay before the first token of the initial response. First and last deploy measure time from the start until the deployment command reported success. They include gaps between turns. The first and last times match when the agent deployed once.

| Model            | Reasoning effort | Service tier | Date       | First token (ms) | First deploy | Last deploy | Responses | Tool calls | Commands |
| ---------------- | ---------------- | ------------ | ---------- | ---------------: | -----------: | ----------: | --------: | ---------: | -------: |
| GPT-6.2 Astra    | High             | Default      | 2026-11-17 |            3,821 |        10:16 |       10:16 |        18 |         17 |       16 |
| GPT-6.1 Terra    | High             | Default      | 2026-10-27 |            1,542 |         5:57 |        5:57 |        29 |         27 |       24 |
| GPT-6.1 Sol      | High             | Default      | 2026-09-30 |            4,395 |        24:34 |       24:34 |        35 |         34 |       51 |
| Gemini 3.8 Flash | High             | Default      | 2026-10-13 |            6,064 |        10:37 |       10:37 |        27 |         25 |       13 |
| GPT-6.2 Sol      | High             | Default      | 2026-11-17 |            2,157 |        17:12 |       17:12 |        62 |         60 |       58 |
| GPT-6.2 Sol      | High             | UltraFast    | 2026-11-17 |            2,541 |         1:18 |        1:49 |        28 |         27 |       43 |
| Gemini 4 Neon    | High             | Default      | 2026-11-19 |            3,147 |        11:32 |       19:10 |        57 |         81 |       32 |
| GPT-6.3 Astra    | High             | Default      | 2026-12-11 |            1,936 |         9:00 |        9:00 |        55 |         54 |       38 |
| GPT-6.3 Astra    | Persistent       | Default      | 2026-12-11 |            1,708 |        12:55 |       12:55 |        59 |         59 |       75 |
| GPT-6.3 Astra    | High             | Fast         | 2026-12-11 |            2,130 |         7:42 |        7:42 |        43 |         42 |       41 |
| GPT-6.3 Astra (Vanilla) | High | Fast | 2026-12-11 | 1,566 | 5:45 | 5:45 | 22 | 21 | 23 |

Responses count model replies with usage records. Tool calls include requests to wait for a result. Commands count shell invocations, including failed attempts. One tool call can run several commands. The clients group work differently, so these counts are most useful within the same client.

### Token usage

**Total tokens = input + output.** Input includes cache reads. The cache share is the percentage of input served from cache. Output includes reasoning. The same context can count many times. Token counts alone do not tell us the cost.

| Model            | Reasoning effort | Service tier |     Input |    Cached | Uncached | Cache share | Output | Reasoning |
| ---------------- | ---------------- | ------------ | --------: | --------: | -------: | ----------: | -----: | --------: |
| GPT-6.2 Astra    | High             | Default      |   827,090 |   773,504 |   53,586 |       93.5% |  6,352 |        89 |
| GPT-6.1 Terra    | High             | Default      | 1,550,939 | 1,484,160 |   66,779 |       95.7% |  8,945 |       487 |
| GPT-6.1 Sol      | High             | Default      | 2,934,154 | 2,754,176 |  179,978 |       93.9% | 25,047 |     4,230 |
| Gemini 3.8 Flash | High             | Default      |   984,312 |   883,662 |  100,650 |       89.8% | 35,382 |    14,403 |
| GPT-6.2 Sol      | High             | Default      | 5,067,103 | 4,951,168 |  115,935 |       97.7% | 27,824 |     7,579 |
| GPT-6.2 Sol      | High             | UltraFast    | 2,058,298 | 1,974,272 |   84,026 |       95.9% | 18,507 |     3,400 |
| Gemini 4 Neon    | High             | Default      | 5,475,400 | 5,259,421 |  215,979 |       96.1% | 83,191 |    25,403 |
| GPT-6.3 Astra    | High             | Default      | 3,517,245 | 3,432,192 |   85,053 |       97.6% | 20,353 |     2,078 |
| GPT-6.3 Astra    | Persistent       | Default      | 4,055,813 | 3,971,200 |   84,613 |       97.9% | 26,626 |     3,314 |
| GPT-6.3 Astra    | High             | Fast         | 2,177,144 | 2,114,816 |   62,328 |       97.1% | 19,736 |     1,875 |
| GPT-6.3 Astra (Vanilla) | High | Fast | 539,821 | 522,752 | 17,069 | 96.8% | 10,657 | 647 |

Across 11 runs, the clients recorded 29,469,939 tokens. Cache reads made up 28,121,323 of the 29,187,319 input tokens (96.3%).

Figures come from the main agent’s local session records. They exclude separate review agents. Codex records were summed per response and checked against the totals for each turn. For Antigravity CLI, input combines fresh input and cache reads. Each generation was checked against its matching step. Gemini 3.8 Flash’s effort comes from the CLI model selection.

## Deployment

During preparation, copy [wrangler.jsonc](wrangler.jsonc) into the new run directory. Set its `name` to the directory name with dots replaced by dashes. Keep its account settings. The default assets directory is `public`; change it if the app uses another output directory.

Once the site is ready, run `vp run deploy` from the run directory. Wrangler uses your regular login. If the login is missing or expired, run `vpx wrangler login` first.

## Benchmark prompt

See [prompt.md](prompt.md) for the benchmark prompt in Russian. It combines the task requirements into one prompt, with grammar fixes and repetition removed.

## License

[Unlicense](LICENSE).
