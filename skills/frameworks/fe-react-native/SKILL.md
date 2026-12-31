---
name: fe-react-native
description: Builds React Native and Expo screens that are fast and accessible - Pressable with role and label, text scaling, safe areas, FlatList, keyboard, reduced motion, platform habits. Use when a project uses react-native or expo, when a list stutters, when content hides under the notch or the keyboard, when VoiceOver or TalkBack reads nonsense, or when web code is moved to native.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: React Native
  area: frameworks
  lane: B
  requires: react-native
  globs: "**/*.jsx **/*.tsx **/*.ts"
  rules: "native/pressable-name native/pressable-role native/text-in-view native/virtualized-list native/safe-area native/font-scaling native/platform-habits react/no-array-index-key"
  version: 1.1.0
---

# React Native

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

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

## Do this

1. Read `package.json` and `app.json`: Expo or bare, the version, the router, the list and image libraries. Add packages with `npx expo install` in an Expo project.
2. Look for a shared `Button`, `Text` and `Screen` in the project; fix role, scaling and insets there once.
3. Build the states first: loading, empty, offline, error with "Try again".
4. For a row of a list make one accessible element with a label in the order a person would say it.
5. Give a form the right `inputMode`, `autoComplete`, `textContentType` and `returnKeyType`, and keep the field above the keyboard.
6. Try it on both systems with the largest text and with the screen reader on.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` reads the components: names, roles, bare text, long lists, safe areas, scaling.
- By hand: VoiceOver and TalkBack on the main path, one release build on an old phone; a debug build says nothing about speed.

## References

- [references/react-native.md](references/react-native.md): accessibility properties, lists, insets and keyboard, motion, images and a table of web habits that do not carry over. Read it when you build a screen or hunt a slow list.
- [references/example.md](references/example.md): a list of orders in an app, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
