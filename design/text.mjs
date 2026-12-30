/*
 * Text for the files the design engine writes. esc: Text inside HTML. attr: Text inside a quoted attribute. slug: A plain
 * name for files and ids. css: A font family or another name inside single quotes in CSS.
 */
const HTML = { '&': '&amp;', '<': '&lt;', '>': '&gt;' }
export const esc = (text) => String(text).replace(/[&<>]/g, (c) => HTML[c])
export const attr = (text) => esc(text).replace(/"/g, '&quot;')
export const css = (text) => `'${String(text).replace(/[^\p{L}\p{N} _-]/gu, '')}'`
export const slug = (text) =>
  String(text)
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
