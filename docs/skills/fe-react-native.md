<!-- Written by tools/docs.mjs from skills/frameworks/fe-react-native/SKILL.md. Change the skill, not this page. -->

# React Native (`fe-react-native`)

Builds React Native and Expo screens that are fast and accessible - Pressable with role and label, text scaling, safe areas, FlatList, keyboard, reduced motion, platform habits. Use when a project uses react-native or expo, when a list stutters, when content hides under the notch or the keyboard, when VoiceOver or TalkBack reads nonsense, or when web code is moved to native.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `react-native` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` `**/*.ts` |
| Size (estimated tokens) | 77 always, 821 when used, 497 and 1016 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-react-native/SKILL.md), [example.md](../../skills/frameworks/fe-react-native/references/example.md), [react-native.md](../../skills/frameworks/fe-react-native/references/react-native.md) |

## What it tells the agent

- A pressable has a `role` (native/pressable-role) and, when it shows only an icon, an `accessibilityLabel` (native/pressable-name).
- Words stand in `<Text>`; `{count && …}` renders a 0 and crashes a `View` (native/text-in-view).
- Lists that grow are `FlatList` or `SectionList` with a stable `keyExtractor` (native/virtualized-list, react/no-array-index-key).
- Safe areas come from `react-native-safe-area-context` (native/safe-area).
- Text scales with the system; use `minHeight`, never a fixed `height` around it (native/font-scaling).
- Touch areas are 44 by 44 points on iOS and 48 by 48 dp on Android; add `hitSlop` to small icons.
- State is spoken: `aria-expanded`, `aria-checked`, `aria-selected`, `aria-busy`.
- Animate `transform` and `opacity` on the native thread, and respect the reduced motion setting.
- Back, permissions, sharing and date pickers follow the platform (native/platform-habits).
- Never port `div`, `:hover` or `vh` habits: there is no cascade, no hover and no page.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`native/pressable-name`](../../rules/native/pressable-name/rule.md) | serious | audit | A pressable that shows only an icon or an image has an accessibility label. |
| [`native/pressable-role`](../../rules/native/pressable-role/rule.md) | moderate | audit | A pressable says what it is: role='button', 'link', 'checkbox' or another role. |
| [`native/text-in-view`](../../rules/native/text-in-view/rule.md) | critical | audit | Text stands inside a Text component, never directly inside a View. |
| [`native/virtualized-list`](../../rules/native/virtualized-list/rule.md) | moderate | audit | A long list is a FlatList or SectionList, not .map() inside a ScrollView. |
| [`native/safe-area`](../../rules/native/safe-area/rule.md) | serious | audit | The safe area comes from react-native-safe-area-context, not from the deprecated SafeAreaView. |
| [`native/font-scaling`](../../rules/native/font-scaling/rule.md) | serious | audit | Text grows with the text size of the system: allowFontScaling stays on and no fixed height cuts it. |
| [`native/platform-habits`](../../rules/native/platform-habits/rule.md) | moderate | a person | The app follows the habits of each platform: back gesture, haptics, share sheet, date picker, permissions. |
| [`react/no-array-index-key`](../../rules/react/no-array-index-key/rule.md) | moderate | audit | A list item's key comes from the data (an id), not from the array index. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-react-native
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-react-native/)
