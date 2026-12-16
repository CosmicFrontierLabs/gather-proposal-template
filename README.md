# Propose an observation on gather

Choose **Use this template → Create a new repository** and make your copy public. Edit [proposal.md](proposal.md) on the default branch. Its first block must be a single plain-text level-one heading: that becomes the proposal title. Replace the example with your observing question and plan. Organize the rest however you like. Keep supporting material in the repository and link to it from the proposal.

The included **thumbnail.png** is a 640 × 480 illustration of the example light curve. Replace it with a figure that reads well at feed size, keeping the main feature near the center. The example also embeds it in the Markdown. If you remove the thumbnail, remove that image reference too. For the title image on the proposal page, add **cover.png**. Both are optional. Each PNG can be up to 2 MiB and 4096 pixels per dimension. Keep the Markdown file within 128 KiB and the title within 160 characters.

## Place the observation on the sky map

Copy [pointing.example.json](pointing.example.json) to `pointing.json` at the repository root. Replace the illustrative coordinates with your target's catalog position or the center of your proposed field. List each science target once, up to 32 per proposal. Give each a descriptive name of up to 100 characters. In the proposal, cite the coordinate source and include any observing epoch or proper-motion correction needed for execution.

Use the ICRS frame and JSON numbers in decimal degrees. Right ascension increases eastward from 0 (inclusive) to 360 (exclusive). Convert hours to degrees by multiplying by 15. Declination ranges from −90 to +90. The file must be UTF-8 and at most 16 KiB. For a moving target without a representative fixed direction, omit the file and describe the ephemeris in the proposal. The map uses published revisions; a new target appears after you sync and publish. Removing the file and publishing removes the proposal's markers.

Write inline math with single dollar signs and display equations between double-dollar lines. The **Validate proposal** Action checks the document, renders equations with KaTeX, and checks the image files on pushes and pull requests. Its result checks formatting and whether the document can be displayed. Scientific correctness, observing feasibility, and allocation of telescope time require review.

Paste your public repository URL into [gather’s proposal page](https://gather.cosmicfrontier.org/proposals/new). Review the preview before submitting. After you edit the repository, import the updated commit into gather for review.

To run the same checks locally with Node.js 22:

```sh
npm ci --ignore-scripts
npm run validate
```
