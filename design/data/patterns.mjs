/*
 * Page and section patterns by product: which parts, in which order, why this order, and what usually goes wrong. They are
 * structure, not decoration; the look comes from the style.
 * kind: page (a whole screen) or section (one part of it). fits: products of design/brief.mjs.
 * check: One question that shows whether it worked. rules: Rules of the dictionary that matter most here.
 */
const p = (id, name, kind, fits, parts, why, avoid, check, rules) => ({ id, name, kind, fits, parts, why, avoid, check, rules })

export const PATTERNS = [
  p(
    'slot-picker',
    'Slot picker',
    'section',
    'health restaurant sport civic',
    [
      'Who or what the visit is for',
      'Days as a row, with weekday and date',
      'Free times under each day',
      'The next free slot, named in words',
      'What happens after choosing'
    ],
    'People choose a day first and a time second; showing both at once saves a screen.',
    'A month calendar where most days are empty, and times that look free until the last step.',
    'Can the first free slot be found in five seconds without scrolling?',
    ['a11y/target-size', 'ux/current-location']
  ),
  p(
    'visit-summary',
    'Visit summary',
    'page',
    'health stay event restaurant',
    ['Date, time and place in one block', 'What to bring', 'Change or cancel, with the deadline', 'Add to calendar', 'Contact for questions'],
    'After booking people come back for one thing: when and where.',
    'A thank-you page without the data, and cancelling only by phone.',
    'Does a printed copy hold everything needed on the day?',
    ['ux/confirm-destructive']
  ),
  p(
    'product-shelf',
    'Product shelf',
    'page',
    'shop',
    [
      'Category name and number of goods',
      'Filters with the number behind each option',
      'Goods: picture, name, price, one difference',
      'Load more, with the count so far'
    ],
    'Comparing needs equal pictures, equal text lengths and the price in the same place.',
    'Endless scroll that hides the footer, and prices that appear on hover.',
    'After opening a product and going back, is the place in the list kept?',
    ['ux/refresh-in-place', 'perf/img-dimensions']
  ),
  p(
    'product-page',
    'Product page',
    'page',
    'shop',
    [
      'Pictures at useful angles, one with a sense of scale',
      'Name, price, delivery date',
      'Choice of size or colour, with what is out of stock',
      'Add to basket',
      'Measurements, material, care',
      'Returns in one sentence'
    ],
    'The questions come in this order: is it the one, what does it cost, when does it arrive.',
    'A price without delivery, and a size choice that only says "unavailable" after pressing.',
    'Can someone answer "will it fit and when will it come" without opening a tab?',
    ['seo/jsonld-required', 'a11y/form-errors']
  ),
  p(
    'basket',
    'Basket',
    'section',
    'shop restaurant',
    ['Lines with quantity to type or step', 'Remove, with undo', 'Delivery cost or the way to know it', 'Sum with tax', 'One action to pay'],
    'Surprises in the sum are why people leave.',
    'A voucher field above the total, which sends people away to look for one.',
    'Is the final sum visible before any personal data is asked for?',
    ['ux/review-before-submit']
  ),
  p(
    'checkout',
    'Checkout',
    'page',
    'shop event stay',
    ['Contact', 'Delivery', 'Payment', 'Check and pay', 'The order beside every step'],
    'Guest first; an account is offered after payment, when the data is already there.',
    'Forced registration, and one long page without a sense of the end.',
    'Can the order be finished with autofill and one hand?',
    ['a11y/autocomplete-valid', 'ux/current-location']
  ),
  p(
    'kpi-with-reason',
    'Number with its reason',
    'section',
    'dashboard money admin sport',
    ['The number with unit and period', 'Change against a named period', 'The largest part of the change', 'Link to the rows behind it'],
    'A number alone asks a question; the reason beside it answers one.',
    'Eight equal tiles, and arrows without saying "against what".',
    'Can a reader say what to do next after reading the block?',
    ['design/one-primary']
  ),
  p(
    'overview-dashboard',
    'Overview',
    'page',
    'dashboard freight admin',
    ['What needs a person now', 'One main trend with the target', 'Two or three breakdowns', 'Recent changes', 'Time of the data'],
    'Exceptions first, trend second, details on demand.',
    'A wall of charts in equal sizes.',
    'With everything normal, is the page calm?',
    ['a11y/no-color-only', 'ux/loading-state']
  ),
  p(
    'filter-table',
    'Table with filters',
    'page',
    'admin dashboard money freight',
    [
      'Search and saved filters',
      'Active filters as removable words',
      'Table with sort in the header',
      'Row actions at the end of the row',
      'Count, page size, pages'
    ],
    'Daily work happens here; the filter state must survive a reload, so it lives in the URL.',
    'Actions that appear only on hover, and filters that reset after an edit.',
    'Does the address, sent to a colleague, show the same rows?',
    ['a11y/table-headers', 'ux/filters-visible']
  ),
  p(
    'record-page',
    'Record',
    'page',
    'admin money freight property',
    ['Name, state and the main action', 'Facts in a list of terms', 'What happened, newest first', 'Related records', 'Dangerous actions at the end'],
    'One place for one thing: state first, history last.',
    'Tabs that hide the one field people need.',
    'Can the state be told from the first line?',
    ['a11y/list-children']
  ),
  p(
    'bulk-edit',
    'Edit many',
    'section',
    'admin shop',
    ['Select rows, or all that match', 'How many are selected', 'The actions that apply', 'Preview of the change', 'Undo'],
    'The number of rows is the risk, so it is always visible.',
    '"Select all" that means only this page.',
    'Before pressing, is it clear how many records change?',
    ['ux/confirm-destructive']
  ),
  p(
    'docs-article',
    'Reference page',
    'page',
    'docs devtool',
    ['What it does in one sentence', 'The shortest working example', 'Options in a table', 'Errors and what they mean', 'Related pages'],
    'Readers copy first and read second.',
    'A history of the feature before the example.',
    'Does the first example run when pasted as it is?',
    ['a11y/heading-order', 'a11y/scrollable-region-focusable']
  ),
  p(
    'docs-home',
    'Documentation home',
    'page',
    'docs devtool',
    ['Search', 'Start here, in three steps', 'Tasks, named with verbs', 'Reference', 'What changed'],
    'New readers need a path, returning readers need search.',
    'A grid of icons that repeats the menu.',
    'Can a newcomer reach a running example in two clicks?',
    ['a11y/landmarks']
  ),
  p(
    'live-cover',
    'Cover with the real thing',
    'section',
    'launch devtool course',
    ['One sentence: what it does for whom', 'The product itself, working or drawn from real data', 'One action', 'What it costs or that it is free'],
    'The product explains itself faster than an abstract picture.',
    'A gradient, a badge "new", two equal buttons and a screenshot in perspective.',
    'Hide the logo: is it still clear what the page sells?',
    ['design/own-direction', 'design/one-primary']
  ),
  p(
    'how-it-works',
    'Three moments',
    'section',
    'launch money course health',
    ['Before: the situation the reader knows', 'The step they take', 'What they have afterwards', 'How long it takes'],
    'A real sequence with times and results, not three icons.',
    'Numbered circles for things that are not steps.',
    'Does each step name something the reader can see or hold?',
    ['design/own-direction']
  ),
  p(
    'price-table',
    'Prices',
    'section',
    'launch money course sport',
    ['What everybody gets', 'Plans by who they are for', 'Price with tax and period', 'Limits in numbers', 'How to leave'],
    'Differences go in rows, so the eye compares across.',
    '"Most popular" without data and "contact us" as a price.',
    'Can the yearly cost for one concrete user be worked out?',
    ['ux/review-before-submit']
  ),
  p(
    'questions',
    'Real questions',
    'section',
    'launch health civic shop event',
    ['Questions people asked, in their words', 'The answer in the first sentence', 'A link when there is more'],
    'It takes load off support when the questions are real.',
    'Advertising written as questions.',
    'Did a customer really ask it?',
    ['html/details-summary']
  ),
  p(
    'date-range',
    'Stay from and to',
    'section',
    'stay property',
    ['Two dates with nights counted', 'Month with prices or free days', 'Guests', 'Total with all fees', 'Cancellation in one line'],
    'Price depends on dates, so both are seen together.',
    'A price "from" that no date gives.',
    'Is the total the same on the next page?',
    ['ux/review-before-submit', 'html/input-type']
  ),
  p(
    'place-page',
    'Place',
    'page',
    'stay restaurant property event',
    ['Where it is, in words and on a map', 'What it is like, with real pictures', 'Facts: size, access, hours', 'How to get there without a car', 'Booking'],
    'People check if it suits them before they check the price.',
    'Pictures without captions, and a map as the only address.',
    'Would a wheelchair user know whether they can get in?',
    ['seo/jsonld-required']
  ),
  p(
    'lead-story',
    'Front page',
    'page',
    'editorial media',
    ['One lead', 'Three to five seconds, smaller', 'Sections with their own lead', 'Most recent, by time', 'Corrections'],
    'Size says what matters today.',
    'Twelve equal cards.',
    'Squint: is there one first thing?',
    ['a11y/heading-order']
  ),
  p(
    'long-read',
    'Long read',
    'page',
    'editorial docs cause',
    [
      'Heading, summary, author, date, reading time',
      'Text in one column',
      'Notes and sources beside the text',
      'Figures with a sentence on what they show',
      'What to read next'
    ],
    'The page should be forgotten while reading.',
    'Bars that follow the scroll and boxes between paragraphs.',
    'Is the line between 45 and 75 characters on a laptop?',
    ['design/measure', 'a11y/text-spacing']
  ),
  p(
    'project-index',
    'Index of work',
    'page',
    'portfolio',
    ['Name, year, role, client or kind', 'One line about the result', 'A picture on the project page, not in the list', 'Contact as text'],
    'A list shows range at once and loads fast.',
    'A mosaic of pictures without names.',
    'Can a visitor find the project closest to theirs in ten seconds?',
    ['a11y/link-text']
  ),
  p(
    'case-page',
    'One project',
    'page',
    'portfolio launch',
    ['The problem in two sentences', 'What was made, large', 'Decisions with reasons', 'Result with numbers and their source', 'Who did what'],
    'Decisions show skill better than pictures.',
    'Mock-ups on marble.',
    'Is any number there without a source? Remove it.',
    ['design/placeholder-copy']
  ),
  p(
    'menu-card',
    'Menu',
    'page',
    'restaurant',
    ['Hours and whether it is open now', 'Dishes by course, with prices', 'Allergens as words or numbers with a key', 'Booking or a phone number', 'Address'],
    'It is read on a phone, in the street, often in the sun.',
    'A PDF.',
    'Can the price of a dish be found with one thumb in three seconds?',
    ['seo/jsonld-required', 'a11y/contrast-literal']
  ),
  p(
    'lesson',
    'Lesson',
    'page',
    'course',
    ['Goal in one sentence', 'One idea', 'An exercise with an answer at once', 'What was wrong and why', 'Next, and where you are'],
    'An answer within seconds teaches more than a longer text.',
    'Points and flames that reward opening the app.',
    'After an error, does the learner know what to try?',
    ['a11y/status-message-live', 'ux/error-recovery']
  ),
  p(
    'course-path',
    'Path of a course',
    'section',
    'course docs',
    ['Where you are', 'What is done', 'The next lesson with its length', 'What is locked and why'],
    'The next step is bigger than the past ones.',
    'A map of badges.',
    'Can the learner continue with one press from the first screen?',
    ['a11y/no-color-only']
  ),
  p(
    'account-overview',
    'Account',
    'page',
    'money',
    ['Balance and what is available', 'What will leave soon', 'Latest transactions by day', 'Transfer and other main tasks'],
    'People open it to answer: can I pay for this?',
    'Offers above the balance.',
    'Are positive and negative amounts told apart without colour?',
    ['a11y/no-color-only', 'i18n/intl-format']
  ),
  p(
    'money-form',
    'Send money',
    'section',
    'money cause',
    ['To whom, with recent names', 'How much, with the fee', 'When it arrives', 'Check, with the name of the receiver', 'Receipt'],
    'The check step repeats the amount and the name in large type.',
    'A confirmation that only says "Are you sure?".',
    'Would a wrong digit be noticed before sending?',
    ['ux/confirm-destructive', 'ux/review-before-submit']
  ),
  p(
    'give',
    'Donation',
    'section',
    'cause',
    ['What one amount does, concretely', 'Three amounts and a free one', 'Once or monthly, with no default for monthly', 'Where the money goes, as a table'],
    'A concrete effect beats a sad picture.',
    'A monthly gift chosen in advance.',
    'Is the way to stop a monthly gift written before paying?',
    ['ux/review-before-submit']
  ),
  p(
    'programme',
    'Programme',
    'page',
    'event media',
    ['Days', 'Hours down, rooms across', 'What is on now', 'My choice, kept on the device', 'Changes, with the time of the change'],
    'Conflicts between rooms are only visible in a grid; on a phone it becomes a list by hour.',
    'Speakers in a grid of circles and times in a PDF.',
    'At 14:10, can a guest find the next talk in one look?',
    ['a11y/table-headers', 'a11y/scrollable-region-focusable']
  ),
  p(
    'ticket-choice',
    'Tickets',
    'section',
    'event sport media',
    ['Kinds with price and what they include', 'How many are left, only if true', 'Quantity', 'Sum with fees'],
    'All fees are in the first price.',
    'A timer in the basket without need.',
    'Is the first price also the last?',
    ['ux/review-before-submit']
  ),
  p(
    'service-start',
    'Start of a service',
    'page',
    'civic health money',
    ['What the service is for', 'Who can use it', 'What you need at hand', 'How long it takes', 'Start'],
    'It stops people who would fail at step six.',
    'A login as the first screen.',
    'Can someone tell in 20 seconds if this is for them?',
    ['ux/plain-errors']
  ),
  p(
    'one-question',
    'One question per page',
    'section',
    'civic health money course',
    ['The question as the heading', 'Help directly below', 'The answer', 'Continue', 'Back that keeps the answer'],
    'It works on small screens, with zoom and with stress.',
    'Progress bars that jump.',
    'Is the answer kept after going back?',
    ['a11y/input-label', 'ux/keep-input']
  ),
  p(
    'check-answers',
    'Check your answers',
    'page',
    'civic shop money health',
    ['Answers as question and answer', 'Change beside each', 'What happens after sending', 'Send'],
    'Mistakes are cheaper here than after.',
    'A form that is only greyed out.',
    'Does "change" return to the check, not through all steps?',
    ['ux/review-before-submit']
  ),
  p(
    'shipment-trail',
    'Trail of a shipment',
    'section',
    'freight shop',
    ['Where it is now, in words', 'Expected arrival with a range', 'Stops with times', 'What to do when late'],
    'The next event is more useful than the past.',
    'A map with a moving truck and no time.',
    'Does the first line answer "when"?',
    ['a11y/no-color-only']
  ),
  p(
    'board',
    'Status board',
    'page',
    'freight event sport admin',
    ['Rows ordered by time', 'State as a word and a shape', 'Late and changed rows marked', 'Time of the last update'],
    'It is read from three metres.',
    'Pages that turn by themselves.',
    'Can a late row be found in a black-and-white print?',
    ['a11y/no-color-only', 'a11y/pause-auto-motion']
  ),
  p(
    'trace',
    'Trace of a request',
    'section',
    'devtool',
    ['Total time', 'Steps as bars on one time axis', 'The slowest step marked', 'Input and output of a step'],
    'Length is time, so the slow part is seen before it is read.',
    'A list of durations without a common axis.',
    'Is the cause visible without opening a step?',
    ['a11y/chart-alternative']
  ),
  p(
    'plan-and-facts',
    'Plan with facts',
    'section',
    'property stay',
    ['Floor plan with sizes', 'Area, floor, year, energy class', 'Price and monthly costs', 'What is not included'],
    'A plan answers more than twenty pictures.',
    'Pictures from corners with a wide lens.',
    'Can a buyer tell if their table fits?',
    ['a11y/img-alt']
  ),
  p(
    'training-week',
    'Week of training',
    'section',
    'sport health',
    ['Seven days with planned and done', 'Today, large', 'Change against last week', 'Rest is a plan too'],
    'A week is the unit people plan in.',
    'Rings that punish a day off.',
    'Does a missed day show what to do now?',
    ['a11y/no-color-only']
  ),
  p(
    'episode-list',
    'Episodes',
    'page',
    'media editorial course',
    ['Latest, with play', 'Title, length, date, one sentence', 'Transcript', 'Where else to listen'],
    'Length decides what fits the bus ride.',
    'A player that starts by itself.',
    'Is there a transcript for every episode?',
    ['a11y/media-alternative', 'a11y/no-autoplay-audio']
  ),
  p(
    'sign-in',
    'Sign in',
    'page',
    'admin money course shop dashboard',
    ['Email and password that a manager can fill', 'Passkey', 'Forgotten password', 'Create an account, as a link'],
    'The shortest page of the product.',
    'Blocking paste, and "wrong data" without saying what to do.',
    'Does a password manager fill it at once?',
    ['a11y/autocomplete-valid', 'html/password-autocomplete']
  ),
  p(
    'settings',
    'Settings',
    'page',
    'admin dashboard money media launch',
    ['Groups named like the user thinks', 'Each setting with its effect', 'Saved at once, or one save per group', 'Export and delete account'],
    'Search beats a deep tree.',
    'Mixing settings that save at once with some that need a button.',
    'Is it always clear whether a change is saved?',
    ['ux/confirm-destructive']
  ),
  p(
    'first-run',
    'First run',
    'section',
    'launch admin dashboard devtool',
    ['One example the user can touch', 'Three tasks at most', 'What is ready and what is missing', 'A way to skip'],
    'An example with data teaches more than a tour.',
    'Eight tooltips in a row.',
    'Can it be skipped and found again?',
    ['ux/empty-state']
  ),
  p(
    'site-footer',
    'Footer that works',
    'section',
    'shop launch cause civic restaurant event stay editorial property',
    ['Contact with hours', 'What people look for at the end: returns, access, jobs', 'Legal links', 'Language'],
    'People scroll down on purpose to find contact and conditions.',
    'Forty links in five columns that repeat the menu.',
    'Is there a phone number or an address a person answers?',
    ['a11y/landmarks']
  )
]
