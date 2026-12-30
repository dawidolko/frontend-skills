---
id: ux/first-run
title: The first visit leads to one useful result; help appears where it is needed, not as a tour.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-onboarding
since: 1.0.0
sources:
  - title: GOV.UK Design System, Start using a service
    url: https://design-system.service.gov.uk/patterns/start-using-a-service/
  - title: Carbon Design System, Empty states
    url: https://carbondesignsystem.com/patterns/empty-states-pattern/
---

## Why

A tour of eight tooltips is closed by people who do not know yet what they will need, and then it is gone. A form with twelve questions before anything works loses those who only wanted to see.

## Fix

Ask only for what the first result needs and ask for the rest when it matters. Fill the start with an example that can be edited or deleted. Explain a feature the first time it is used. Remember what was dismissed, and leave a way to open the help again.

## Examples

```text
bad   sign up, confirm the address, company size, role, 8-step tour, empty dashboard
good  paste a link, see the report, then "Create an account to keep it"
```
