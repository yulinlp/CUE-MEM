# Review artifact validation

The anonymous review package was checked locally:

- All 140 Python files parsed successfully.
- Both existing dataset-preparation tests passed, covering annotation preservation, media-path resolution, missing-media reporting, and path traversal rejection.
- The dataset-preparation command returned successful `--help` output.
- The static demo's 69 referenced resources, including 60 media files, returned HTTP 200 locally.
- Image and audio construction flows, QA answer expansion, all three research-question tabs, and the language switch were exercised in a browser. No browser warnings or errors were observed during those checks.
- JavaScript and shell syntax checks passed.
- The research scripts and demo data/media content were retained. The overview diagram's EXIF/XMP metadata was removed without changing its compressed pixel data.

One test expectation was normalized to the canonical path so that macOS temporary-directory symlinks do not cause a false failure. The data-preparation implementation was not changed.

These checks do not reproduce paper scores. Full inference, external memory backends, GPU embedding, provider credentials, and the full benchmark dataset were not exercised. Anonymous resource destinations must be configured and checked on the final hosting service before submission.

To run the local unit tests:

```bash
python -m unittest discover -s tests -v
```
