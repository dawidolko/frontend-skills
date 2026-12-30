/*
 * Patterns for the words of an interface: what a state or a control has to say, in which order, with a good and a bad
 * example. state: Where it is used. says: The parts in their order. The examples are ours; replace the subject, keep
 * the shape.
 */
const t = (id, name, state, says, good, bad, why) => ({ id, name, state, says, good, bad, why })

export const COPY = [
  t(
    'empty-first',
    'Nothing yet',
    'empty',
    ['What will be here', 'How to make the first one'],
    'Your visits will appear here. Book the first one.',
    'No data',
    'A first empty screen is an invitation, not a result.'
  ),
  t(
    'empty-search',
    'Nothing found',
    'empty',
    ['What was searched', 'What can be changed', 'A way back'],
    'No lamps under 40 zł. Remove the price filter or see all lamps.',
    'Oops! Nothing here.',
    'The filter that causes it is the fastest fix.'
  ),
  t(
    'empty-done',
    'All done',
    'empty',
    ['That it is finished', 'When something new comes'],
    'No open requests. New ones arrive here by themselves.',
    'You have no items.',
    'An empty work list is a success and should read like one.'
  ),
  t(
    'empty-no-access',
    'Not allowed',
    'empty',
    ['What is behind it', 'Who can open it'],
    'Only the owner sees invoices. Ask Marta for access.',
    '403',
    'People can act when they know whom to ask.'
  ),
  t(
    'error-field-missing',
    'Field left empty',
    'error',
    ['What to enter'],
    'Enter your date of birth',
    'This field is required',
    'The label may be off screen; the message must stand alone.'
  ),
  t(
    'error-field-format',
    'Wrong format',
    'error',
    ['What is expected', 'An example'],
    'Enter the postcode as 5 digits, like 35-001',
    'Invalid format',
    'An example is shorter than a rule.'
  ),
  t(
    'error-field-range',
    'Out of range',
    'error',
    ['The limit', 'What to do outside it'],
    'Up to 8 guests online. For more, call 17 000 00 00.',
    'Value too high',
    'The limit is news to the reader; the way around it is the help.'
  ),
  t(
    'error-summary',
    'Several errors',
    'error',
    ['How many', 'A link to each field'],
    'Two answers need a change: Date of visit, Phone number',
    'Please correct the errors below',
    'With zoom, only one field is in view.'
  ),
  t(
    'error-ours',
    'Our fault',
    'error',
    ['What did not happen', 'What is kept', 'What to do'],
    'The order was not sent. Your basket is kept. Try again in a minute.',
    'Something went wrong',
    'The first worry is: did it go through, did I lose it?'
  ),
  t(
    'error-offline',
    'No connection',
    'error',
    ['The state', 'What still works', 'What happens later'],
    'You are offline. You can go on writing; we save when the connection is back.',
    'Network error',
    'It tells whether to stop.'
  ),
  t(
    'error-not-found',
    'Page is gone',
    'error',
    ['That the address leads nowhere', 'Likely places'],
    'There is no page at this address. It may have moved: try the timetable or search.',
    '404! Lost in space?',
    'A joke does not help anyone find a thing.'
  ),
  t(
    'error-payment',
    'Payment refused',
    'error',
    ['No money was taken', 'Why, if known', 'Another way'],
    'The bank refused the payment. Nothing was charged. Try another card or pay by transfer.',
    'Transaction failed (code 05)',
    'Fear of paying twice stops the second try.'
  ),
  t(
    'loading-short',
    'Short wait',
    'loading',
    ['What is being fetched'],
    'Loading free times',
    'Please wait...',
    'Named work feels shorter and is read out sensibly.'
  ),
  t(
    'loading-long',
    'Long wait',
    'loading',
    ['What happens', 'How long', 'Whether one may leave'],
    'Making the report, about 2 minutes. You can close this page; we send it by email.',
    'Processing...',
    'Permission to leave is the most useful part.'
  ),
  t(
    'success-done',
    'It worked',
    'success',
    ['What happened', 'What comes next'],
    'Visit booked for Tuesday, 14:30. We sent the address to your email.',
    'Success!',
    'The fact is the confirmation.'
  ),
  t(
    'success-undo',
    'Done, with a way back',
    'success',
    ['What was done', 'Undo'],
    'Invoice archived. Undo',
    'Are you sure you want to archive?',
    'Undo costs one press in the rare case; a question costs one every time.'
  ),
  t(
    'confirm-delete',
    'Deleting',
    'dialog',
    ['What disappears', 'Whether it can come back', 'Buttons with verbs'],
    'Delete 3 photos? They cannot be restored. [Delete photos] [Keep them]',
    'Are you sure? [Yes] [No]',
    'The buttons make sense without the question.'
  ),
  t(
    'confirm-cost',
    'It will cost',
    'dialog',
    ['The sum', 'When it is charged', 'How to stop'],
    'Pay 48 zł now and every month. Cancel any time in Settings.',
    'Continue to unlock Premium',
    'A price in the button prevents disputes.'
  ),
  t(
    'confirm-leave',
    'Leaving with changes',
    'dialog',
    ['What would be lost', 'Save first'],
    'Your description is not saved. [Save and leave] [Leave without saving]',
    'Changes you made may not be saved.',
    'The better choice is one of the buttons.'
  ),
  t('button-action', 'Button', 'control', ['A verb', 'Its object'], 'Book visit', 'Submit', 'It is read without the text around it.'),
  t(
    'button-cancel',
    'Way out',
    'control',
    ['What is kept'],
    'Keep appointment',
    'Cancel (in a window about cancelling)',
    '"Cancel" next to "Cancel appointment" is a riddle.'
  ),
  t(
    'link-purpose',
    'Link',
    'control',
    ['What is behind it'],
    'See the opening hours in Rzeszów',
    'Click here',
    'Screen readers list links without their sentences.'
  ),
  t('label-field', 'Field label', 'form', ['The thing, as a noun'], 'Email', 'Please type in your e-mail address below', 'Labels are scanned, not read.'),
  t('hint-why', 'Why we ask', 'form', ['The use of the answer'], 'Phone: only if the doctor is late', 'Phone*', 'People give data when the reason is clear.'),
  t(
    'hint-optional',
    'Optional',
    'form',
    ['The word'],
    'Message (optional)',
    'Fields with * are required',
    'Mark the smaller group; most fields should be needed anyway.'
  ),
  t(
    'consent',
    'Consent',
    'form',
    ['What is sent', 'How often', 'How to stop'],
    'Send me new dates, at most once a month. A link in each email ends it.',
    'I agree to receive marketing communication',
    'Consent to something unclear is no consent.'
  ),
  t(
    'status-late',
    'Bad news',
    'status',
    ['The new fact', 'The reason if known', 'What the reader can do'],
    'Now arriving Thursday, not Wednesday: the ferry did not run. You can change the address.',
    'Your parcel is experiencing delays',
    'The new date is the news.'
  ),
  t('status-time', 'How fresh', 'status', ['When it was measured'], 'Updated at 14:05', 'Live', 'A time can be checked, "live" cannot.'),
  t(
    'notice-change',
    'Something changed',
    'notice',
    ['What is different', 'Since when', 'What to do'],
    'From 1 March visits start 15 minutes earlier. Your booked times stay.',
    'We have updated our service to serve you better',
    'The reader wants to know if it touches them.'
  ),
  t(
    'heading-page',
    'Heading of a page',
    'page',
    ['What can be done here', 'For whom or where'],
    'Book a visit in Rzeszów',
    'Welcome to our website',
    'A heading is an answer to "am I in the right place?".'
  ),
  t(
    'price',
    'Price',
    'page',
    ['Sum with tax', 'Per what', 'What is extra'],
    '320 zł per night for two, breakfast 35 zł',
    'From only 199!',
    'A price that never happens costs trust.'
  ),
  t(
    'people',
    'Numbers of people',
    'page',
    ['The figure', 'What it counts', 'The date'],
    '412 members, March 2026',
    'Trusted by thousands',
    'A claim without a source is decoration.'
  )
]
