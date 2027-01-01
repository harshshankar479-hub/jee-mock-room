# Adding a past paper

`node tools/next.js 3` prints the next papers to add, with the file name, label, id pattern and a source page.

## Rules

- **Facts only from the source.** Use the given data, what is asked and the options if shown. Write the question in new words. Never copy a solution, an explanation or whole sentences from any site. NTA's own release (jeemain.nta.nic.in, nta.ac.in) is the best source; use a listing page when that is not readable.
- **Solve every question yourself** before looking at any key. If your answer and the key differ, work it again. Still different, or the data are garbled or incomplete: leave the question out. Never guess at missing data.
- Leave out questions that need a figure, graph, circuit or drawn structure.
- If the source shows no options, either write four sensible ones built on common mistakes, or ask it as a numerical question when the answer is a plain number.
- Check arithmetic-heavy answers (integrals, sums, counts, determinants, numerical physics and chemistry) with a short Python script, not by eye.
- Aim for every usable question in the shift, usually 35 to 55 (more in NEET, MHT CET and KCET papers; cap a paper at about 75, spread over its subjects). Fewer correct ones beat more doubtful ones.

## Format

One file per shift in `shifts/`, in plain text:

```
# JEE Main 2025 · 8 Apr, Shift 2
@ p2504082-1|Gravitation
Question text, maths in $...$ (KaTeX).
- option
- option
- option
- option
= 2
~ The key idea in one or two sentences.
> One worked step per line, with the reason.
> The next step.
! The usual mistake.
```

- Id: the subject letter (`m` maths, `p` physics, `c` chemistry, `b` biology, `e` English, `l` reasoning), then the code that `next.js` prints, then `-` and a number. Never rename or reuse an id: saved results depend on it.
- `=` is the option number, or the value for a numerical question (then give no option lines; say how to round if it is not exact).
- The page reorders options, so never write "the third option" in a solution. Quote the value.
- Several right options (JEE Advanced, WBJEE category 3): `=m 1,3` in place of the `=` line, even if only one option is right.
- Marks come from the exam's usual pattern (`EX` in `app.js`). If a paper's own marks differ, as in most JEE Advanced years, add a line `* 4 -2 adv` (right, wrong, and `adv` for one mark per right option in partial answers).
- Statement questions use: `I is true, II is false`, `I is false, II is true`, `Both are true`, `Both are false`, in that order.
- Inside `$...$`, write `{}^{10}C_3` after an operator, `\mathrm{...}` for chemistry, and no Markdown.
- Use the chapter names that are already in the other files.
- Plain, simple English. No filler.

## Finish

Papers are collected on the `papers` branch, which Vercel does not deploy, and go live when it is shipped to `main`. Vercel allows a limited number of deployments a day, so ship once per session, not once per paper.

```
npm i --prefix /tmp/k katex@0.16.9          # once
NODE_PATH=/tmp/k/node_modules node tools/check.js   # must report 0 problems
bash tools/save.sh "Add <paper>"            # after every paper: commits and pushes to papers
bash tools/ship.sh                          # once, at the end: puts everything live
```

If a paper has no readable source, write the reason in `tools/skipped/<file name>.txt` and save it the same way.
`years/` is built by Vercel (`node tools/build.js`) and is not in git. Run that command to try the site locally.
