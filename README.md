# mind-receipts-render

Render farm for Mind Receipts stick-figure Shorts. Rendering runs on
GitHub Actions (public repo, standard `ubuntu-latest` runners) instead of
the local Muse VM, which is much slower.

## Layout (paths matter, make.sh resolves the kit relative to the engine)

    kit/                          shared voice/render kit (setup.sh --voice)
    skills/stick-figure/engine/   make.sh + tools + template
    reels/<reel-name>/            one folder per episode:
        script.json, captions.json, audio.py, web/ (shots.js etc.),
        audio/vo.wav + audio/words_ref.json (the take shots were timed to)

## Render one episode

1. Push the reel folder under `reels/` (source only, no MP4s, no seg/).
2. Actions tab -> "Render reel" -> Run workflow -> reel folder name.
3. When it finishes, download the artifact (MP4 + contact sheet).
   Artifacts expire after 7 days, so pull the MP4 down right away and
   keep the master outside GitHub.

## Honest limits

- Public repo = everything pushed here is public: scripts, shot code,
  voice takes. No secrets, no API keys, no personal data in this repo.
- "Unlimited" has edges: 6 hours max per job (we use well under 1),
  a handful of concurrent jobs, and artifact storage caps. One render
  at a time per reel is enforced by the workflow concurrency group.
- First run downloads ~1 GB of voice models/browser; the cache makes
  later runs start fast.
