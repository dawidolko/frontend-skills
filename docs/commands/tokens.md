# tokens

What the installed skills cost an agent, in estimated tokens.

<!-- run: tokens | in: fixtures/projects/react-vite | after: init --agents claude --only accessibility --yes --no-audit -->
```text
$ npx github:dawidolko/frontend-skills tokens
Token estimates (frontend-skills estimate v1 (calibrated on o200k)).
  Claude Code            always ~1296 (13 skills listed ~1161, instruction block ~135); a glob rule file ~459 when a matching file is open
On use:
  .claude/skills/fe-a11y-aria/SKILL.md                 ~1080
  .claude/skills/fe-a11y-carousel-toast/SKILL.md       ~791
  .claude/skills/fe-a11y-combobox/SKILL.md             ~872
  .claude/skills/fe-a11y-core/SKILL.md                 ~1097
  .claude/skills/fe-a11y-dialog/SKILL.md               ~858
  .claude/skills/fe-a11y-forms/SKILL.md                ~875
  .claude/skills/fe-a11y-keyboard/SKILL.md             ~1157
  .claude/skills/fe-a11y-media/SKILL.md                ~781
  .claude/skills/fe-a11y-menus/SKILL.md                ~872
  .claude/skills/fe-a11y-tables/SKILL.md               ~864
  .claude/skills/fe-a11y-tabs-accordion/SKILL.md       ~821
  .claude/skills/fe-a11y-testing/SKILL.md              ~621
  .claude/skills/fe-a11y-visual/SKILL.md               ~1009
```

"Always" is in the context of every session: names, descriptions and the instruction block. The rest is loaded when a skill is used or a matching file is open. `--all` lists every skill of the package.

To pay less: `init --without <area>`, `init --only <area>`, or `init --format skills` to leave out the rule files. The method and its measured error are in [How token cost is measured](../tokens.md).
