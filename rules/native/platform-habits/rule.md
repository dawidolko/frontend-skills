---
id: native/platform-habits
title: "The app follows the habits of each platform: back gesture, haptics, share sheet, date picker, permissions."
severity: moderate
check: manual
applies:
  - jsx
stack:
  - react-native
skill: fe-react-native
since: 1.1.0
sources:
  - title: React Native, Platform-Specific Code
    url: https://reactnative.dev/docs/platform-specific-code
  - title: Android, Predictive back design
    url: https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back
  - title: Apple, Human Interface Guidelines
    url: https://developer.apple.com/design/human-interface-guidelines/
---

## Why

A person uses your app between ten others. A back button that leaves the form without asking, or a permission asked before anything was explained, feels broken even when the code works.

## Fix

Go through the main path on both systems. Back closes the top layer first and never loses typed text. A permission is asked at the moment of its use, after one sentence that says why. Use the share sheet and the date picker of the system.

## Examples

Bad: the camera permission is asked on the first screen after installing.

Good: the person taps "Scan the receipt", reads why the camera is needed, and is asked then.
