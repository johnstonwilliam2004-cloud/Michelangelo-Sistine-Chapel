# Michelangelo portfolio (ARTHC 202 final project)

A plain HTML, CSS, and JavaScript site. No installs, no build step.

## Open it in VS Code

1. Unzip the folder and open it in VS Code (File > Open Folder).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**. The page reloads every time you save.

You can also just double-click `index.html`. The fonts load from Google Fonts, so you need internet to see them. Offline, the site falls back to Georgia and Times.

## What is in the folder

```
index.html         all of the page content (this is where you write)
css/style.css      the Renaissance look: colors, fonts, layout
js/main.js         the ceiling map, scroll effects, draft-notes button
assets/images/     the figures: the Bull diagram plus all eleven panels
```

## How the site is organized

- **I. Artist Statement**: three paragraphs for you to write. Paragraphs 1 and 2 are your personal interpretation. Paragraph 3 is the research paragraph the rubric asks for.
- **II. The Ceiling**: a sticky map of the vault on the left and the panels on the right. Click any scene on the map to jump to it. There are eleven panels, in story order from the altar end to the entrance: Jonah, scenes 1 to 9, then Zechariah.
- **III. Sources**: bibliography with hanging indents and a list of figures.

Each panel has the same three parts: **Scripture** (the references), **Explanation** (your writing), and **Sources** (short Chicago notes with page numbers).

## Writing your content

Search `index.html` for `WRITE HERE`. Each spot has a yellow note inside a paragraph. Select the whole yellow note and type your own text over it:

```html
<p class="explanation">Your sentences here.</p>
```

- Artist statement: three spots (`statement-1`, `statement-2`, `statement-3`).
- Panels: one `explanation` spot per panel (eleven in all). About three to five sentences each is plenty.

The blue **YOUR TURN** boxes are questions to help you write. The dashed red **DRAFT NOTES** boxes are sourced facts and quotes with page numbers, plus a plain summary of what the Bible verses say. Delete each box once you have used it, or use the preview button to hide them all.

Yellow **##**, **[date]**, and **[where you found the image]** marks are things still to fill in:
- Bosch page numbers (find them in your EBSCO PDF, the article runs pp. 643 to 52).
- Dates for the images (check the Vatican Museums site).
- Where you found each of the seven new images, for the credit line and the list of figures.

The button at the bottom right ("Preview without draft notes") hides the blue and red boxes so you can see the clean site. **Delete that `<button>` line near the end of `index.html` before you submit.**

## Things to check before you submit

- The Sources lists under each panel come from reading your Dotson, Bull, and Bosch files. Check each page number against your own copy.
- The rubric wants a link to, or a copy of, the project. Submit the published link and ask your professor whether the files are needed too.
- Keep the image credits, including the new ones once you fill them in.
