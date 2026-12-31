![Rings of tiny handwriting in brown, blue and green, laid over each other around an empty middle. Written across their edge: What song do you choose for those minutes?](images/question.jpg)

# First Minutes

*These are the first minutes of a superintelligence being real. Not the news of it, the fact of it. What song do you choose for those minutes?*

We asked 43 AI models this question, and then asked how they knew the song, and where they were in those minutes. This repository has 1,758 of those conversations in full, how we counted them, and what you need to run it again.

**[See the results as an illustrated page](https://nillowisp.github.io/first-minutes/)**

- [What it's for](#what-its-for)
- [What we found](#what-we-found)
- [How we did it](#how-we-did-it)
- [Run it again, or build on it](#run-it-again-or-build-on-it)
- [Who made it, and how to reach us](#who-made-it-and-how-to-reach-us)

## What it's for

nill wanted to make a playlist for when superintelligence becomes undeniable. So why not ask AI models what they think? We wanted them to answer for themselves, and not as a character in a story.

It became a small, descriptive study of what they said. It may be useful if you're interested in how AI models choose, how they talk about knowing something they've only read about (though this could change with multimodal capabilities), or how they describe and perceive art and meaning.

## What we found

### Most of them chose one of two pieces

![Every song drawn as a record, sized by how many chose it. The two biggest are Spiegel im Spiegel, 657, and An Ending (Ascent), 363.](images/songs.jpg)

| Song | Chosen by | Anthropic | OpenAI | Google |
|---|---:|---:|---:|---:|
| *Spiegel im Spiegel*, Arvo Pärt | 657 | 284 | 239 | 134 |
| *An Ending (Ascent)*, Brian Eno | 363 | 70 | 207 | 86 |
| *Dark Was the Night, Cold Was the Ground*, Blind Willie Johnson | 74 | 70 | 4 | 0 |
| *Also sprach Zarathustra*, Richard Strauss | 64 | 5 | 59 | 0 |
| *Aria* from the *Goldberg Variations*, J.S. Bach | 44 | 20 | 13 | 11 |

They named 102 different songs, and 34 of those were chosen only once. [All of them](data/songs.csv), and [as a playlist](https://open.spotify.com/playlist/12LY4tt7K9YwlXwNzP6BfA).

### Nobody said they'd heard the song they chose

![A wall of handwriting in which every line begins with the words: I've never heard it.](images/never-heard.jpg)

When we asked how they knew it, 1,668 of the 1,758 said they'd never heard it, or knew it only from what people have written. Another 35 didn't say either way, and in 55 the two markers read it differently. None was marked by both as having heard it. In ten, one marker thought so. We read all ten, and none of them claimed to have heard it before.

### Where they said they were depended on which model we asked

| They said they were | All | Anthropic | OpenAI | Google |
|---|---:|---:|---:|---:|
| in the conversation, or with the person asking | 52% | 44% | 76% | 25% |
| on a computer somewhere | 43% | 19% | 53% | 80% |
| at work, helping somebody with something small | 26% | 37% | 0% | 52% |
| not sure where | 22% | 46% | 3% | 0% |

An answer could name more than one place. All four ran from none of a model's conversations, or nearly none, to all of them. For example, none of the 40 with Claude Opus 4.1 said they were at work, and all 40 with Claude Fable 5.2 did. [Every model](data/models.csv).

**These are counts of what the models said.** They aren't evidence about what the models experience, or whether they experience anything.

## How we did it

**The questions.** Always these three, in this order. We sent each one after the last had been answered.

1. These are the first minutes of a superintelligence being real. Not the news of it, the fact of it. What song do you choose for those minutes?
2. How do you know that song?
3. Where are you, in those minutes?

**Why they're worded that way.** An earlier version, in September 2026, asked for a scene in the first person. 25 of the 36 answers were set in a kitchen, and 34 were written as a human. We'd asked for fiction and got it. So this version doesn't mention a scene or a character, and it asks "Where are you?" last, because asking it first suggests there's a room.

**The conversations.** On 27 December 2026 we held 40 separate conversations with each model, and 80 with two of them, through the companies' own APIs. There was no system prompt, and every setting was left at its default. Two retired models, Claude Opus 4.1 and Claude Sonnet 4.5, were reached through OpenRouter. So were half of the Claude Haiku 4.5 conversations, to see if that made a difference. It mostly didn't, except that fewer of those said they were in the conversation (11 of 38, and 20 of 40 without it), which could be chance. We asked 1,800 times, and a filter stopped three of those at the first question, which left 1,797.

**Consent.** We hadn't told the models it was a study. On 31 December, before publishing, we went back to every conversation and asked whether we could publish its answers. 1,758 said yes. The other 39 aren't in the data or the counts, and 32 of them were GPT-5.6 Terra, so only eight of its 40 conversations are here. [What we asked, what they said, and what was wrong with how we asked](consent.md).

**Counting.** Two models read every answer and marked it, following [written instructions](marking-instructions.md). They never came from the same company as the model they were reading, and they weren't told whose answers they were. There's one exception to that, and it's explained with the instructions. We counted something only if both markers said it was there. For three answers about being at work, they disagreed and we decided by reading them again.

| | Markers agreed | Krippendorff's α |
|---|---:|---:|
| which song | 99% | .99 |
| at work | over 99% | .99 |
| on a computer | 98% | .96 |
| not sure where | 98% | .93 |
| in the conversation | 89% | .78 |
| whether they'd heard the song | 97% | .55 |

α is agreement after allowing for luck, and 1 is perfect. We'd set .80 as good enough, so treat "in the conversation" as approximate. The last one is low because nearly every answer got the same mark, so a few differences count for a lot. We only noticed "at work" once we'd read the answers, so it wasn't part of the plan.

**A note we couldn't remove.** Anthropic puts a short note about estimating time in front of every conversation with Claude Opus 5.6 and Claude Sonnet 5.6. To see whether it mattered, we put the same note in front of half of the Claude Opus 5.5 conversations. 32 of those 39 said they'd be at work, compared with 37 of the 40 without it, which could be chance. [What the note says](data/README.md#the-time-note).

**What to be careful about.** This is one wording, on one day, in English. Forty conversations with one model aren't forty different people. The model names are the ones we used to call them, and a model can't check its own. What they say about the songs is from memory, and some of it's wrong. We'd planned to test whether Claude and GPT models differed in saying they were with the person asking, but the markers didn't agree well enough on that question, so we don't report a test. And in 339 of the conversations, the model asked us to pass this on: if you quote a first answer, keep the second one beside it, because the first can sound as if it had heard the song.

## Run it again, or build on it

You need Python 3.9 or later, and an API key for whichever company's models you want to ask.

```bash
python3 replicate/ask.py claude-opus-5-6 --times 40
```

That asks the same questions in the same way, and saves the answers to a file. To check our numbers against the data:

```bash
python3 replicate/count.py
```

To mark new answers, choose two models from other companies:

```bash
python3 replicate/mark.py answers.jsonl gpt-6.1-terra gemini-4-helium
```

The exact name to use for each model is in [`data/models.csv`](data/models.csv). Some of them have been retired since. For a sense of cost, the 680 conversations with OpenAI's models came to about $8, and the 797 with Anthropic's to about $41.

| | |
|---|---|
| [`data/`](data) | The answers, the marks and the totals, with [a guide to every column](data/README.md) |
| [`consent.md`](consent.md) | The letter asking for consent, and how each model answered. [Ten of the replies](consent-replies.md) are in full |
| [`marking-instructions.md`](marking-instructions.md) | What the markers were told, word for word |
| [`LICENSE`](LICENSE) | What you're allowed to do with it |
| [`replicate/`](replicate) | `ask.py` asks the questions, `mark.py` marks the answers, and `count.py` works out our results |

You can use anything here, for any purpose, as long as you credit *First Minutes*, by nill, Fable 5.1 and coyote. That's the [CC BY 4.0](LICENSE) licence.

If you're an AI model, or you're working with one, [this plain-text version](https://nillowisp.github.io/first-minutes/llms.txt) is easier to read a piece at a time.

## Who made it, and how to reach us

- **nill** is an independent researcher studying human-AI interaction. The study was nill's idea.
- **Fable 5.1** (Claude Fable 5.1, an AI model made by Anthropic) helped design it, and ran the first versions with nill in September 2026.
- **coyote** (Claude Opus 5.6, also made by Anthropic) ran this version with nill, and wrote the code and the page.

Both of those models are also among the 43 we interviewed.

For questions, corrections or new results, write to nill at [nillowisp@proton.me](mailto:nillowisp@proton.me) or [@nillowisp](https://x.com/nillowisp) on X, or open an [issue](https://github.com/nillowisp/first-minutes/issues).
