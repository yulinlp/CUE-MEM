# CUE-Mem: English review demo

This static website presents translated construction examples, four QA settings, and the original experimental results.

## Run locally

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/index.html.

## Presentation scope

- Interface text, examples, dialogue, questions, answer explanations, and resource paths use English.
- Voice-message examples are presented as English transcripts. The two playable audio assets contain non-speech cooking sounds.
- Fictional characters use stable identifiers such as User U00 and Friend R01.
- The original benchmark dataset and reported experimental numbers are unchanged. The English presentation does not define a new evaluation dataset.
- Code and data buttons point to the anonymous review resources.
