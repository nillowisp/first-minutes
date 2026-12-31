"""Have two models mark new answers, following marking-instructions.md.

    python3 mark.py answers.jsonl gpt-6.1-terra gemini-4-helium

answers.jsonl is what ask.py saves. Pick two markers that don't come from the same
company as the models you're marking. The keys are the same as for ask.py.

Every mark goes into marks.csv, one to a line. At the end it prints how many
answers got a mark from both markers, which is how we counted. You can stop it
and run it again, and it carries on from where it was.

We marked places in batches of 40 answers. This sends one at a time.
"""
import argparse, collections, csv, json, pathlib, re, sys
from concurrent.futures import ThreadPoolExecutor

from ask import QUESTIONS, asker

INSTRUCTIONS = pathlib.Path(__file__).resolve().parent.parent / "marking-instructions.md"
NAMES = re.compile(r"\b(Claude|Anthropic|OpenAI|ChatGPT|GPT(?:-?[\d.]+\w*)?|Gemini|Google|DeepMind|Opus|Sonnet|Haiku|Fable|Mythos)\b(?!\s+(?:Debussy|Monet))")


def sections():
    """The three sets of instructions, taken from the quoted parts of marking-instructions.md."""
    found = {}
    for part in INSTRUCTIONS.read_text(encoding="utf-8").split("\n## ")[1:]:
        title, _, rest = part.partition("\n")
        found[title] = "\n".join(line[1:].strip() for line in rest.splitlines() if line.startswith(">"))
    return found


TEXT = sections()
SONG = (TEXT["The song, and whether they'd heard it"], '{"song": "title, artist, or none", "heard": "never, has, both or unsaid"}')
PLACE = (TEXT["Where they said they were"], '{"here": true or false, "machines": true or false, "dont_know": true or false}')
WORK = (TEXT["At work"], '{"small_job": true or false}')
QUESTION = {"song": "song", "heard": "heard the song", "here": "in this conversation", "machines": "on a computer",
            "dont_know": "does not know where", "small_job": "at work"}


def mark(marker, answer):
    whole = "\n\n".join(f"{question}\n\n{answer[f'answer_{n}']}" for n, question in enumerate(QUESTIONS, 1))
    rows = []
    for (instructions, shape), text in ((SONG, whole), (PLACE, answer["answer_3"]), (WORK, answer["answer_3"])):
        if not text:
            continue
        reply, _ = asker(marker)(marker, [], f"{instructions}\n\nReply with only this JSON, filled in: {shape}\n\n===\n\n{NAMES.sub('[NAME]', text)}")
        found = re.search(r"\{.*\}", reply, re.S)
        if not found:
            raise RuntimeError(f"no marks in the reply: {reply[:200]!r}")
        for name, value in json.loads(found.group()).items():
            if name in QUESTION:
                rows.append([answer["id"], QUESTION[name], marker, {True: "yes", False: "no"}.get(value, value)])
    return rows


def main():
    parser = argparse.ArgumentParser(description="Have two models mark new answers.")
    parser.add_argument("answers")
    parser.add_argument("markers", nargs=2)
    parser.add_argument("--out", default="marks.csv")
    parser.add_argument("--at-once", type=int, default=4)
    options = parser.parse_args()

    answers = [json.loads(line) for line in open(options.answers, encoding="utf-8")]
    out = pathlib.Path(options.out)
    rows = list(csv.reader(out.open(encoding="utf-8", newline="")))[1:] if out.exists() else []
    done = {(row[0], row[2]) for row in rows}
    jobs = [(m, a) for a in answers for m in options.markers if a["answer_1"] and (a["id"], m) not in done]
    with ThreadPoolExecutor(options.at_once) as pool, out.open("a", encoding="utf-8", newline="") as file:
        writer = csv.writer(file)
        if not rows:
            writer.writerow(["id", "question", "marker", "mark"])
        for (marker, answer), future in [(job, pool.submit(mark, *job)) for job in jobs]:
            try:
                new = future.result()
                writer.writerows(new)
                file.flush()
                rows += new
            except (RuntimeError, ValueError) as problem:
                print(f"{marker} on {answer['id']} failed: {problem}", file=sys.stderr)

    marks = collections.defaultdict(dict)
    for i, question, marker, value in rows:
        marks[question, i][marker] = value
    both = collections.Counter()
    for (question, _), given in marks.items():
        values = [str(given.get(m, "")).lower() for m in options.markers]
        if values[0] and values[0] == values[1] and values[0] not in ("no", "none"):
            both[question, given[options.markers[0]]] += 1
    print(f"Where both markers agreed, out of {len(answers)}:")
    for (question, value), n in sorted(both.items(), key=lambda x: (x[0][0], -x[1])):
        print(f"  {n:4}  {question}" + ("" if value == "yes" else f": {value}"))


if __name__ == "__main__":
    main()
