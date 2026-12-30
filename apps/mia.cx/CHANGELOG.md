# @mia-cx/mia.cx

## 0.7.1

### Patch Changes

- 10c39de: Textile has its own project page, with its first post: "Discord bots should be trivial to run".

## 0.7.0

### Minor Changes

- 50467da: The dark theme's background is a darker, near-neutral grey instead of plum, so the field's pink and purple stand out more.

### Patch Changes

- f765fec: Dark Reader leaves the site alone, since it already has a dark theme. With it on, the narration's highlight had no colour, and buttons had no background.

## 0.6.0

### Minor Changes

- e873e7c: Project pages and posts can show pictures. Each one reserves its space before it loads, so the text never jumps.
- e873e7c: The homepage and About page open with the work Mia wants and how to reach her. Caelestis, Maal and Ditherette have project pages with their story and pictures.
- 29bec1c: The header's theme button opens Settings: theme, reduced motion, the field, pausing narration while you select text,
  double-click speed, and funny mode, which plays the narration like a cassette tape: seeking winds it, and pausing and
  playing stop and start it. The narration player gains a speed button, from 1.0× to 2.5×.

### Patch Changes

- 3930e1c: Narration reads "Caelestis" as "kai lestis", from its IPA /kaɪˈlɛstɪs/.
- ed18cb9: On desktop, the homepage's name and intro are readable in the light theme again, and the header stays above the field.
- f69593c: The narration highlight leads the voice: its front edge starts moving to a word 450 ms before it is spoken, and its back edge starts following 150 ms before, easing out over 500 ms. `?debug` opens a panel that tunes the highlight's edges, delays, padding and radius in this browser.
- ef64ea9: The narration highlight passes every word as it gets ahead of the voice, so it no longer skips the first word when narration starts or the words just after a seek. On pause it rests on the last word heard, and while funny mode's tape stops, starts or winds it follows the tape.
- c173abf: Funny mode's tape sounds like a cassette deck. A tape stop slows fastest at first and crawls to a halt, fading and darkening as it goes; a tape start pulls hard and eases into speed. A wind chatters and hisses over the head, and the pitch wobbles while the motor fights for speed.
- 024fee7: Funny mode's tape keeps the voice's pitch at any playback speed: at 2× a tape stop starts from the voice's own pitch, and a tape start eases back into it, instead of jumping up an octave and snapping back.
- Updated dependencies [54dd979]
- Updated dependencies [f69593c]
- Updated dependencies [3a1c4a1]
  - @mia-cx/marker@0.2.0

## 0.5.1

### Patch Changes

- 20aa776: Narration reads "wplace" as "double-u place".

## 0.5.0

### Minor Changes

- d2f492b: Introduce Mia as a product engineer, designer, artist and musician, say on /about what work she is open to, and describe her, her posts and her projects to search engines and AI agents as schema.org JSON-LD.

### Patch Changes

- ab121d1: Mia's biography says formal education isn't a great fit for her.

## 0.4.0

### Minor Changes

- 7f382fc: Narrated posts can be listened to in Mia's voice, with the spoken word highlighted as it plays. Click a word to jump there.

### Patch Changes

- 703cf37: Links to a heading in a post land it below the header instead of behind it, and My Approach to Mastering drops its hand-written table of contents.
- 64a9617: A post's dates line up with the Markdown buttons beside them.
- Updated dependencies [7f382fc]
- Updated dependencies [f128a92]
  - @mia-cx/marker@0.1.1

## 0.3.0

### Minor Changes

- 687c283: A project can now have posts. Each one has a page under its project, `/work/<project>/<post>`, which prints like any other post and links back to the project. The project's page lists its posts under the write-up, newest first, and /blog, its printed appendix and /llms.txt list them beside the other posts. Wikilinks now also resolve between work and blog notes.
- 6ff4d70: Selecting text anywhere on the site draws the site's own highlight in the accent colour: one block per line, hugging the text, sliding as the selection grows and wiping away toward the click when it clears. Form fields and Windows high-contrast mode keep the system selection.
- a8590c6: The blog is live: Svartz publishes the work and blog vaults, and every post with a body has its own page.

### Patch Changes

- 4a26deb: The background field draws in fewer passes and no larger than 2160p's pixel count, so large and high-density screens do less work for the same look. Where the field falls back to WebGL2, it stays the right way up whatever effects are on.
- d8513e4: The Caelestis overlay post now says it went "the extra mile" rather than "one step further".
- c570ad4: "Why I felt the need to build yet another fucking wplace overlay mod", the first project post, is listed on the Caelestis page and on /blog.
- ebbe9f3: /llms.txt carries the About page's bio and contact links, not only a list of pages.
- 2bbb8cf: The Markdown buttons sit in a bar under each page's heading; on a post they share it with the dates.
- 39b2f8c: "View as Markdown" and a copy button sit at the top of each page as one split button, like the CV downloads.
- c81a4d1: The Markdown buttons sit inline after a page's dates, centred on them, and only on pages with content; list pages keep their Markdown twins without the buttons.
- c26c81e: "The Quiet Cost of Carelessness" has its own page on the blog, linking back to where it first appeared on LinkedIn.
- 0a24769: The home page's search and link-preview description and the summary in /llms.txt now use the home page's introduction.
- 89362c8: "Software I Use" is off the blog; it stays in the vault as a draft.
- d86e5dc: A post without an `updated_at` date no longer shows "Updated 1 January 1970".
- Updated dependencies [e13a177]
  - @mia-cx/marker@0.1.0

## 0.2.2

### Patch Changes

- 65e4161: The about page calls Wplace a pixel art MMO, not an MMORPG.

## 0.2.1

### Patch Changes

- 6b22029: The home portrait fades at the same height on both themes, low enough to keep the intro readable over it.
- 70bc64a: The home portrait feathers out in a soft ellipse instead of a straight fade.

## 0.2.0

### Minor Changes

- 4cf4dc5: mia.cx has a light theme again, on white paper with the field's light over it. It follows the system setting, and the button in the header switches it.

### Patch Changes

- 8414b09: The printed CV's skills sit closer together, and Languages lines up with the end of the timeline.
- 33ccee3: The home page has depth: with a mouse, the portrait, the text and the light over them drift apart, the nearest the most.

## 0.1.1

### Patch Changes

- 45a7677: The changelog reads as plain notes, without formatting markers.

## 0.1.0

### Minor Changes

- 331ce3c: Home and the footer offer the CV as a download, in Colour and print-friendly.
- e16c624: The printed CV takes mia.cx's look, with the portrait and the field, on white paper.
- f7f3ac5: The CV downloads as a dated PDF from /cv.pdf, in Colour or Print and titled for a role.
- be3c4d6: The CV has its own page at /cv, which can be titled for a role and shown in Colour or Print.
- 7f2ae1b: The printed CV's first page shows a log-scale timeline of work, education and creative practice.
- 426b919: Printing /work adds an Appendix after the CV: every listed project with its tagline, its address and a QR code.
- 71d5d3d: Printing a work write-up, post or Textile policy gives a clean document on white paper, without the site's header and
  footer, and with links followed by their address.
- 4ba7ca7: Printing a page now gives Mia's CV, two A4 pages; work write-ups, posts and the Textile policies print themselves.

### Patch Changes

- b46b0fb: Caelestis's live link points at caelest.is.
- cd543f3: Pages other than home show their content straight away while the field fades in behind them, and the home page shows
  within 2.5 s even when the graphics are slow to start.
