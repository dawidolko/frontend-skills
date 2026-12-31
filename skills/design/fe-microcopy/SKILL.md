---
name: fe-microcopy
description: Writes the words of an interface - buttons, links, labels, hints, errors, empty states, confirmations, dates and numbers - short, concrete, polite and ready for translation. Use when naming a button, writing an error message, a tooltip, an empty state or a dialog, reviewing UI text, or when copy sounds like marketing, like a machine or like AI.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Interface text
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "ux/button-verb ux/plain-errors a11y/link-text"
  version: 1.0.1
---

# Interface text

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- A button is a verb with its object: "Send invoice", not "OK" or "Submit" (ux/button-verb).
- A link names its target; never "click here" (a11y/link-text).
- An error says how to fix it, with the name of the field, without blame, "oops" or "please" (ux/plain-errors).
- One thing has one name everywhere: not Remove, Delete and Discard for the same action.
- Lead with what matters: "Paid until 3 May", not "Please note that your plan…".
- Sentence case. No exclamation marks, no capitals for emphasis.
- Cut words that every product uses: seamless, powerful, effortless, unlock, elevate.
- Numbers are true and have a unit; no invented figures or quotes.
- Whole sentences with placeholders and plural forms, never glued parts (`fe-i18n`).

## Do this

1. Read `lessons.md` and existing texts for the voice, the form of address and the names of things. Keep a small list of terms. `frontend-skills search copy error` shows what a message in that state has to say.
2. Write each text as the answer to the question the person has at that moment.
3. Say it aloud to someone. Take the spoken sentence, then cut what is not needed.
4. Check the pairs: title and button of a dialog, menu entry and heading, label and error use the same words.
5. Put the texts into the message files of the project with a note for translators: where it stands, what the placeholders are.
6. Test with a much longer text (German, Finnish) and with 0, 1, 2, 5 and 22 items.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds empty link texts, placeholder text, glued sentences and hand-made plurals.
- By hand: read only the headings, links and buttons of the page. They should tell the story without the paragraphs.

## References

- [references/microcopy.md](references/microcopy.md): formulas for buttons, errors, dialogs, empty states and notifications with weak and better examples, words to avoid, numbers, and notes for translators. Read it when you write or review interface text.
- [references/example.md](references/example.md): words on buttons and in errors, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
