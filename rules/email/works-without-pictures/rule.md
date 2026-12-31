---
id: email/works-without-pictures
title: An email says what it is about with pictures off, in plain text and in the preview line.
severity: moderate
check: manual
applies:
  - html
  - jsx
skill: fe-email-html
since: 1.1.0
sources:
  - title: React Email, Preview
    url: https://react.email/docs/components/preview
  - title: RFC 2046, multipart/alternative
    url: https://www.rfc-editor.org/rfc/rfc2046#section-5.1.4
  - title: W3C, Images tutorial
    url: https://www.w3.org/WAI/tutorials/images/
---

## Why

Many clients block pictures until the person allows them, and watches and notifications show only the first words. A message that is one large picture is then empty.

## Fix

Turn pictures off and read the message: the subject, the preview line, the reason, and the button as real text must be there. Send a plain text part with the same content and full addresses.

## Examples

Bad: subject "News", preview line "View in browser", the offer inside a picture.

Good: subject "Your order 1204 is on its way", preview line "It arrives on Tuesday before noon", the address and the link as text.
