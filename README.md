# mohak.space

Personal portfolio site (static HTML/CSS/JS), served by GitHub Pages at https://mohak.space.

## Adding a published advisory
Edit `data/research.json` and add an entry:

```json
{ "ghsa": "GHSA-xxxx-xxxx-xxxx", "title": "…", "severity": "high", "cve": "CVE-…", "published": "YYYY-MM-DD", "url": "https://github.com/…" }
```

Only list advisories that are already public.

## Local preview
`python -m http.server 8777` in this folder, then open http://127.0.0.1:8777/
