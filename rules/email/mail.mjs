/*
 * Tells whether a file is the source of an email, which follows other rules than a page. HTML is one when it carries markup only
 * mail clients read (conditional comments for Outlook, the VML namespace) or lies in a folder for emails; JSX is one when it
 * imports React Email or jsx-email. A screen of an app that lists messages is not an email.
 */
const FOLDER = /(?:^|\/)(?:e-?mails?|email-templates|mail-templates|newsletters?)\/(?:.*\/)?[^/]+\.html?$/i
const MARKUP = /<!--\[if (?:[a-z]+ )?mso|xmlns:v=["']urn:schemas-microsoft-com:vml/i
const PACKAGE = /\bfrom\s*['"](?:react-email|@react-email\/[\w-]+|jsx-email)['"]/

export const isEmail = (ctx) => (ctx.kind === 'jsx' ? PACKAGE.test(ctx.text) : FOLDER.test(ctx.file) || MARKUP.test(ctx.text))
