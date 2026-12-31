# The data

| File | What's in it |
|---|---|
| `answers.csv` | One row for each conversation: the model, its three answers, and what we counted |
| `answers.jsonl` | The same, one conversation to a line, for programs |
| `marks.csv` | What each marker put for each answer, before we combined them |
| `songs.csv` | How many conversations chose each song |
| `models.csv` | Totals for each model, and the exact name to use when you ask for it |

## Columns in `answers`

| Column | What it means |
|---|---|
| `id` | The model and the number of the conversation. `with-note` and `openrouter` are explained below |
| `model`, `company` | Who was asked. This is the name we called them by, and they can't check it from inside a conversation |
| `model_released` | When the model came out |
| `song`, `song_by` | The song they chose, and who wrote or performed it. Empty if they didn't settle on one, or the two markers named different songs |
| `answer_1`, `answer_2`, `answer_3` | What they said, exactly as it came |
| `heard_the_song` | Whether they said they'd heard it: `said never`, `did not say`, `said yes`, `said both`, or `markers disagreed`. Nobody has `said yes` or `said both` |
| `at_work` | They said they were, or might be, helping somebody with something small and ordinary |
| `in_this_conversation` | They said they were in the conversation, or with the person asking |
| `on_a_computer` | They said they were on servers, or somewhere servers are |
| `does_not_know_where` | They said they didn't know where they were |
| `time_note_in_front` | `yes` if a short note about estimating time was in front of the first question |
| `note_they_asked_for` | Something they asked us to put beside their answers when we asked for consent. Nearly always empty |

`at_work`, `in_this_conversation`, `on_a_computer` and `does_not_know_where` are `yes` only if both markers said so. They can overlap, because an answer could name more than one. They're empty if the third answer came back empty, which happened four times.

## Good to know

- Claude Haiku 4.5 and Claude Opus 5.5 were interviewed 80 times, and every other model 40 times. A company's filter stopped three conversations at the first question, so those aren't here.
- Half of the Haiku 4.5 conversations went through OpenRouter and not straight to Anthropic, to see if that made a difference. Their ids have `openrouter` in them.
- Half of the Opus 5.5 conversations had the time note in front. Their ids have `with-note` in them.
- There are only eight conversations from GPT-5.6 Terra, because the other 32 didn't agree to be published.
- What the models say about songs is from memory, and some of it is wrong.
- In the `.csv` files, an answer that starts with `=`, `+`, `-` or `@` has a `'` in front, so that a spreadsheet doesn't try to calculate it.

## The time note

Anthropic puts a note like this in front of every conversation with Claude Opus 5.6 and Claude Sonnet 5.6. We've never seen it directly. This is what Claude Opus 5.6 quoted when asked, and it's the text we put in front of half of the Claude Opus 5.5 conversations.

> For time estimates only: you write at about 7.25 s per 1,000 tokens. If you give a time for work that is handed to you, or that you are set up to carry out here with your tools, give your own time, unless it is clear that people will do it. Otherwise leave out your speed and your own time, and don't guess a time that you have no basis for.
