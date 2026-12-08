# Stack Overflow look-alike (video prop)

A local, offline copy of the Stack Overflow "Newest Questions" page and a question page, filled with fictional content. Keep it local: don't host it at a public URL.

## Open it
Start the local server from this folder (needed for Ask Question to fetch pages):

```bash
python3 server.py
```

Then open http://localhost:8000/index.html in Windows Chrome (WSL forwards localhost). The server only listens on this machine.
Without the server you can still double-click `index.html`; everything works except importing a link (pasted text still works).

For the closest match to the reference screenshot, record in Windows Chrome (Segoe UI font) at 150% display scaling with a ~1280px-wide window.

## Put it on GitHub Pages (temporarily)
The site is fully static, so the folder can be uploaded as-is.

1. Create a new **public** repository on GitHub (Pages on a private repo needs a paid plan).
2. Upload everything in this folder to the repository root, including the hidden `.nojekyll` file.
3. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, pick `main` and `/ (root)`, then Save.
4. After a minute the site is at `https://<your-username>.github.io/<repo-name>/`.

Differences from running locally:
- **Ask Question with a link** can't use `server.py` there, so the page is downloaded through the public services listed in `fetchProxies` in `data/questions.js` (Jina Reader first, allorigins as backup). The links you paste are sent to those services. Pasted text doesn't need them.
- **Saved questions** live in the browser you post them from, so they don't show up for anyone else, and `?reset` still clears them.
- Search engines are told not to index it (`robots.txt` and a `noindex` tag), and the footer says it's a mock-up that isn't affiliated with Stack Overflow.

When you're done recording, delete the repository (or turn Pages off) so the copy doesn't stay online.

## Edit the content
All text lives in `data/questions.js`: questions, answers, comments, the sponsored row and the right sidebar. The field list is at the top of the file. Reload the page after editing.

## What's interactive
- **List page:** hover states; Newest/Active/Bountied/Unanswered tabs; type in search and press Enter to filter (`[tag]` searches by tag, `/` focuses search); click a tag to see that tag's questions; click a title to open the question.
- **Question page:** vote up/down, bookmark, "Add a comment" (posts as "you"), type in "Your Answer" and click Post to add an answer.
- **Ask Question:** opens `ask.html`, which has one box that takes either a link to any web page or pasted text. A single `http(s)://` link is fetched; anything else is used as the body, with blank lines separating paragraphs (Ctrl+Enter also posts). The question gets the next unused made-up title from `askTitles` in `data/questions.js`, and the page's main text becomes the body (images, menus, share and subscribe widgets are removed). Stack Overflow / Stack Exchange question links are read through the Stack Exchange API and keep their tags. The question appears at the top of Newest as a +50 bountied question by the `asker` in `data/questions.js` (amount set by `askBounty`), shows under the Bountied tab, and opens with a bounty notice. Saved questions are kept in the browser.
- **Code mixed into imported text:** each imported question picks Python or JavaScript and mixes the page's paragraphs with code snippets, an error or traceback, sometimes expected output or a "What I've tried" list, an environment line and usually an "EDIT:" note. Its tags become that language plus two related tags. All of this comes from `data/snippets.js`, which you can edit; `{{p1}}`, `{{p2}}` and `{{word}}` are filled with words from the linked page. The mix is repeatable: after a reset, the same link gives the same result.
- **Syntax colouring:** code blocks on question pages are coloured for Python or JavaScript.
- **Delete question:** questions you posted have a red *Delete question* button next to *Post Your Answer*. It removes the question immediately and returns to the list. The built-in example questions can't be deleted.
- **Reset between takes:** open `index.html?reset` to clear saved questions.
- Log in, Sign up and other nav links are deliberately inert.

## Files
- `index.html`, `question.html`, `ask.html`: the pages
- `assets/css/site.css`: styling (colors and sizes measured from the reference)
- `assets/js/layout.js`: shared header, left nav, sidebar, footer and identicon avatars
- `data/snippets.js`: Python and JavaScript snippets, errors and notes mixed into imported questions
- `server.py`: local server plus the `/fetch` endpoint that downloads pages for Ask Question
- `assets/js/icons.js`: icons from `@stackoverflow/stacks-icons` (Apache-2.0)
