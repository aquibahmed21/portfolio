# Project galleries

One folder per project. Drop images in the folder and they show up in that project's gallery, sorted by file name
(`01.png`, `02.png`, ... or any names). Formats: webp, png, jpg, jpeg, avif.

- `cover.*` (optional): used as the card thumbnail instead of the default one. Not shown in the gallery.
- Folder names: `saarathy`, `meshcall`, `server`, `mint`, `resume`, `expense`.
- A new project needs a new folder named after its `galleryKey` in `src/components/Projects.tsx`.

Tip: keep each image under ~200 KB (about 1200px wide) so the gallery opens quickly.
