# Vorbi site — sources

The pages in the repository root are generated. Edit what is in `_src/`, then:

```
node _src/build.mjs
```

and commit the sources together with the regenerated pages. Node 18+, no
dependencies. GitHub Pages runs Jekyll over the repo as before; it copies the
generated pages as they are and does not publish `_src/`.

## Layout

| What | Where |
| --- | --- |
| Page frame: head, SEO tags, nav, footer, sitemap | `build.mjs` |
| Home page, one file per language | `content/home.{en,ru,uk}.mjs` |
| Support (the App Store support URL) | `content/support.{en,ru,uk}.mjs` |
| Privacy (the listing's privacy URL), Terms — English only | `content/privacy.en.mjs`, `content/terms.en.mjs` |
| Articles, one file per article per language | `content/articles/<key>.{en,ru,uk}.mjs` |
| Styles | `../assets/css/style.css` |

English is at the root and is the `x-default`; Russian is under `ru/`,
Ukrainian under `uk/`. The root page sends a first-time visitor whose browser
asks for Russian or Ukrainian to that version; a language picked in the
switcher is remembered in `localStorage` and wins.

## Things to keep true

- **Numbers come from the app**, not from memory: the same ones as
  `docs/app_store_metadata.md` in the app repo. When the content changes, the
  home pages change with it.
- **`RELEASE_1_1_21`** in `build.mjs` switches on what 1.1.21 brought (the
  voice, the quick session, automatic audio). It is `true` since 1.1.21 is in
  both stores; the same pattern works for the next feature that must wait for
  its release.
- **Both stores:** `APP_STORE` and `GOOGLE_PLAY` in `build.mjs`; every store
  button on the site shows the two side by side. iCloud sync is iPhone and iPad
  only, and on Android answering aloud needs the internet — the texts say so.
- **The privacy policy** is a copy of `privacy_policy.md` in the app repo;
  change both together, with the same "Last updated" date.
- **The phrases article** reads `content/articles/phrases-data.mjs`, taken from
  `lib/data/phrases_data.dart` — the transcription is the app's own: `pr` in
  Russian letters, `prUk` re-spelled in Ukrainian ones by the app's
  `toUkrainianLetters()`, as the Ukrainian interface shows it.
- **A new article** is three files with the same key, e.g.
  `content/articles/verbs.{en,ru,uk}.mjs`, each exporting
  `{ slug, title, seoTitle?, description, published, order?, body(c) }`.
  The build links the translations to each other (hreflang), adds it to the
  article lists and to `sitemap.xml`.
