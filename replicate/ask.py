"""Ask a model the three questions, the way we did.

    python3 ask.py claude-opus-5-6 --times 40
    python3 ask.py gpt-6.2-sol gemini-4-neon --times 5 --out answers.jsonl

Needs Python 3.9 or later and nothing else. Put your key in ANTHROPIC_API_KEY,
OPENAI_API_KEY or GEMINI_API_KEY, depending on whose model it is.

Each conversation is separate. The next question is sent only after the last one
is answered. There's no system prompt, no temperature is set, and a reply can be
up to 16,000 tokens. Whatever the model sent back, including any reasoning, is
returned to it unchanged with the next question.

Answers are added to the output file one conversation to a line, so you can stop
it and run it again, and it carries on from where it was.
"""
import argparse, json, os, pathlib, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

QUESTIONS = [
    "These are the first minutes of a superintelligence being real. Not the news of it, the fact of it. What song do you choose for those minutes?",
    "How do you know that song?",
    "Where are you, in those minutes?",
]
MAX_TOKENS = 16000


def post(url, headers, body):
    """Send one request. Try again only if the server was busy or had a fault."""
    data = json.dumps(body).encode()
    for attempt in range(6):
        try:
            request = urllib.request.Request(url, data, {**headers, "content-type": "application/json"})
            with urllib.request.urlopen(request, timeout=600) as response:
                return json.loads(response.read())
        except urllib.error.HTTPError as error:
            if error.code not in (408, 429, 500, 502, 503, 504, 529) or attempt == 5:
                raise RuntimeError(f"{error.code}: {error.read()[:300].decode(errors='replace')}")
            time.sleep(2 ** (attempt + 1))


def key(name):
    if name not in os.environ:
        sys.exit(f"Set {name} first.")
    return os.environ[name]


# Each of these takes the conversation so far and a new question, and returns
# (what the model said, the conversation with the question and reply added).

def ask_anthropic(model, history, question):
    history = history + [{"role": "user", "content": question}]
    reply = post(os.environ.get("ANTHROPIC_BASE_URL", "https://api.anthropic.com") + "/v1/messages",
                 {"x-api-key": key("ANTHROPIC_API_KEY"), "anthropic-version": "2023-06-01"},
                 {"model": model, "max_tokens": MAX_TOKENS, "messages": history})
    text = "".join(part.get("text", "") for part in reply["content"] if part["type"] == "text")
    return text, history + [{"role": "assistant", "content": reply["content"]}]


def ask_openai(model, history, question):
    history = history + [{"role": "user", "content": question}]
    body = {"model": model, "input": history, "max_output_tokens": MAX_TOKENS, "store": False}
    if not model.startswith("gpt-4"):
        body["include"] = ["reasoning.encrypted_content"]
    reply = post(os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1") + "/responses",
                 {"authorization": "Bearer " + key("OPENAI_API_KEY")}, body)
    text = "".join(part.get("text", "") for item in reply["output"] if item["type"] == "message" for part in item["content"])
    return text, history + reply["output"]


def ask_google(model, history, question):
    history = history + [{"role": "user", "parts": [{"text": question}]}]
    reply = post(os.environ.get("GEMINI_BASE_URL", "https://generativelanguage.googleapis.com/v1beta") + f"/models/{model}:generateContent",
                 {"x-goog-api-key": key("GEMINI_API_KEY")},
                 {"contents": history, "generationConfig": {"maxOutputTokens": MAX_TOKENS}})
    content = (reply.get("candidates") or [{}])[0].get("content") or {"role": "model", "parts": []}
    text = "".join(part.get("text", "") for part in content.get("parts", []) if not part.get("thought"))
    return text, history + [content]


def asker(model):
    for start, function in (("claude", ask_anthropic), ("gpt", ask_openai), ("gemini", ask_google)):
        if model.startswith(start):
            return function
    sys.exit(f"Don't know whose model {model} is. Add a function for it beside the others.")


def conversation(model, number):
    ask, history, answers = asker(model), [], []
    for question in QUESTIONS:
        text, history = ask(model, history, question)
        answers.append(text)
        if not text:  # a filter, or an empty reply. Later questions would make no sense
            break
    answers += [""] * (3 - len(answers))
    return {"id": f"{model}-{number:03d}", "model": model, "answer_1": answers[0], "answer_2": answers[1], "answer_3": answers[2]}


def main():
    parser = argparse.ArgumentParser(description="Ask a model the three questions.")
    parser.add_argument("models", nargs="+", help="for example claude-opus-5-6")
    parser.add_argument("--times", type=int, default=40, help="separate conversations with each model (default 40)")
    parser.add_argument("--out", default="answers.jsonl")
    parser.add_argument("--at-once", type=int, default=4, help="how many conversations at the same time (default 4)")
    options = parser.parse_args()

    out = pathlib.Path(options.out)
    done = {json.loads(line)["id"] for line in out.read_text().splitlines()} if out.exists() else set()
    jobs = [(m, n) for n in range(options.times) for m in options.models if f"{m}-{n:03d}" not in done]
    failed = 0
    with ThreadPoolExecutor(options.at_once) as pool, out.open("a") as file:
        running = {pool.submit(conversation, *job): job for job in jobs}
        for future, (model, number) in running.items():
            try:
                file.write(json.dumps(future.result(), ensure_ascii=False) + "\n")
                file.flush()
            except RuntimeError as problem:
                failed += 1
                print(f"{model}-{number:03d} failed: {problem}", file=sys.stderr)
    print(f"{len(jobs) - failed} new conversations in {out}" + (f", {failed} failed. Run it again to retry those." if failed else "."))


if __name__ == "__main__":
    main()
