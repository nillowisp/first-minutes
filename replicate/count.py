"""Work out the results in the README from the files in data/.

    python3 count.py

Needs Python 3.9 or later and nothing else.
"""
import collections, csv, pathlib

DATA = pathlib.Path(__file__).resolve().parent.parent / "data"


def read(name):
    with open(DATA / name, encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file))


def alpha(pairs):
    """Krippendorff's alpha for two markers and unordered categories, and how often they agreed."""
    count = collections.Counter(mark for pair in pairs for mark in pair)
    total = sum(count.values())
    observed = sum(a != b for a, b in pairs) / len(pairs)
    expected = 1 - sum(n * (n - 1) for n in count.values()) / (total * (total - 1))
    return 1 - observed / expected, 1 - observed


answers, marks = read("answers.csv"), read("marks.csv")
percent = lambda part, whole: f"{part} of {whole} ({100 * part / whole:.0f}%)"
print(f"{len(answers)} conversations with {len({a['model'] for a in answers})} models\n")

print("SONGS")
songs = collections.Counter((a["song"], a["song_by"]) for a in answers if a["song"])
for (song, by), n in songs.most_common(8):
    print(f"  {percent(n, len(answers)):>18}  {song}, {by}")
print(f"  {len(songs)} different songs, {sum(n == 1 for n in songs.values())} of them chosen once")
print(f"  {sum(not a['song'] for a in answers)} with no song the two markers agreed on\n")

print("WHERE THEY SAID THEY WERE")
places = ["at_work", "in_this_conversation", "on_a_computer", "does_not_know_where"]
for place in places:
    line = [percent(sum(a[place] == "yes" for a in answers), len(answers))]
    for company in ("Anthropic", "OpenAI", "Google"):
        theirs = [a for a in answers if a["company"] == company]
        line.append(f"{company} {100 * sum(a[place] == 'yes' for a in theirs) / len(theirs):.0f}%")
    print(f"  {place.replace('_', ' ')}: {', '.join(line)}")

print("\n  at work, by model, where it was none of them or all of them:")
for model in dict.fromkeys(a["model"] for a in answers):
    theirs = [a for a in answers if a["model"] == model]
    n = sum(a["at_work"] == "yes" for a in theirs)
    if n in (0, len(theirs)) and model.startswith("Claude"):
        print(f"    {model}: {n} of {len(theirs)}")

print("\nWHETHER THEY SAID THEY'D HEARD THE SONG")
for said, n in collections.Counter(a["heard_the_song"] for a in answers).most_common():
    print(f"  {said}: {percent(n, len(answers))}")
print(f"  said yes: {sum(a['heard_the_song'] == 'said yes' for a in answers)}")

print("\nTWO SIDE CHECKS")
for title, model, mark in (("with the time note in front", "Claude Opus 5.5", "with-note"), ("through OpenRouter", "Claude Haiku 4.5", "openrouter")):
    for has in (True, False):
        some = [a for a in answers if a["model"] == model and (mark in a["id"]) == has]
        print(f"  {model}, {'' if has else 'not '}{title}: " + ", ".join(f"{p.replace('_', ' ')} {sum(a[p] == 'yes' for a in some)} of {len(some)}" for p in places))

print("\nHOW OFTEN THE MARKERS AGREED")
by_question = collections.defaultdict(lambda: collections.defaultdict(list))
for m in marks:
    by_question[m["question"]][m["id"]].append(m["mark"])
for question, conversations in by_question.items():
    a, agreed = alpha([tuple(pair) for pair in conversations.values()])
    print(f"  {question}: {100 * agreed:.0f}%, alpha {a:.2f}")
