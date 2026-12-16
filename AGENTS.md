# Working on a gather proposal

Edit `proposal.md` at the repository root. Start with a single plain-text title such as `# Does this star brighten on schedule?`. Keep the title within 160 characters and the UTF-8 file within 128 KiB. Use level-two or deeper headings for later sections. Choose sections that fit the observation. Explain the target, the measurement, and what the result could tell a reviewer. Preserve the author's evidence, uncertainties, and citations when revising.

Use `$P$` for inline math. For display math, put `$$` on its own line before and after the expression. Keep supporting notebooks, data, and figures in the repository and link them with repository-relative paths.

The optional root file `thumbnail.png` appears in the proposal list. The optional root file `cover.png` appears at the top of the proposal. Each must be a valid PNG, at most 2 MiB and at most 4096 pixels on either axis. If you replace an example figure, update its caption and Markdown alt text.

For a fixed-target proposal, copy `pointing.example.json` to `pointing.json` and replace all sample values. Use ICRS right ascension and declination in decimal degrees. Each marker represents one science target or field center. Cite coordinate sources in `proposal.md`. The public map reads the published revision only. See [the format](README.md#place-the-observation-on-the-sky-map) for limits.

## Check your changes

From the repository root with Node.js 22, run the same two commands as CI:

```sh
npm ci --ignore-scripts
npm run validate
```

The [Validate proposal workflow](.github/workflows/validate.yml) runs on pushes and pull requests and can also be started manually in GitHub Actions. In a PR, open **Checks → Validate proposal → validate** to read failures, or run `gh pr checks`. The [validator](.github/validation/validate.mjs) checks document structure, equation syntax, sky-pointing metadata, and the two optional images. Fix the reported input and rerun it. Review the scientific argument and confirm the links and figures yourself.

## Preview and publish a revision

Gather imports a commit from the public repository's default branch. After the PR merges, open the proposal in gather and import the latest commit. Check the rendered equations, figures, and source commit in the draft preview. Publishing the revision is a separate action in gather. Until then, readers see the previously published revision, and the repository itself remains public.
