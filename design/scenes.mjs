/*
 * The sample content of the preview: one fictional product per kind (design/brief.mjs), with the words, rows, fields and
 * messages such a product really needs. Nothing here is a claim about a real company, person or number.
 * kind: site (a page with a cover) or app (a screen for daily work). signature: The block of design/signatures.mjs that
 * makes this product what it is. patterns: The patterns of design/data/patterns.mjs that the page follows.
 * charts: The chart choices worth knowing for it. table.num: Columns with figures. table.state: The column with a state
 * and the meaning of each word (ok, wait, bad). table.price: The column shown large when the rows are drawn as offers.
 */
export const SCENES = {
  health: {
    kind: 'site',
    brand: 'Lipowa Clinic',
    nav: ['Book a visit', 'Doctors', 'Prices', 'Getting here'],
    title: 'See a doctor this week',
    lead: 'Choose a time below. You need no account, and you can move the visit until the evening before.',
    action: 'Book this time',
    second: 'Call 17 000 00 00',
    signature: 'slots',
    patterns: ['slot-picker', 'visit-summary', 'one-question', 'service-start'],
    charts: ['line', 'dot-range', 'table'],
    cards: {
      title: 'Doctors who see new patients',
      items: [
        ['Anna Wolska', 'Family doctor', 'Room 4, ground floor. Speaks Polish and English.'],
        ['Piotr Zając', 'Heart and blood pressure', 'Room 11, by the lift. ECG on the same day.'],
        ['Ewa Śliwa', 'Skin', 'Room 7. Bring photos of changes you noticed.']
      ]
    },
    table: {
      title: 'What a visit costs',
      head: ['Visit', 'Length', 'With insurance', 'Without'],
      rows: [
        ['First visit', '30 min', '0 zł', '190 zł'],
        ['Follow-up', '15 min', '0 zł', '120 zł'],
        ['ECG with description', '20 min', '0 zł', '80 zł'],
        ['Visit at home', '45 min', '60 zł', '260 zł']
      ],
      num: [1, 2, 3]
    },
    form: {
      title: 'Who is coming?',
      note: 'We use this only for this visit.',
      fields: [
        ['name', 'Name and surname', 'text', 'name', '', 'Janina Kowal'],
        ['phone', 'Phone', 'tel', 'tel', 'Only if the doctor is late', '600 00', 'Enter a phone number with 9 digits, like 600 000 000'],
        ['reason', 'What brings you in? (optional)', 'textarea', '', 'One sentence is enough', '']
      ],
      submit: 'Confirm the visit'
    },
    dialog: {
      open: 'Cancel a visit',
      title: 'Cancel the visit on Tuesday?',
      text: 'The time goes back to other patients at once. You can book a new one whenever you like.',
      yes: 'Cancel the visit',
      no: 'Keep the visit'
    },
    empty: ['You have no visits', 'Your next visit will be shown here, with the room and what to bring.', 'Book the first one'],
    error: ['The visit was not booked', 'Someone took 9:40 a moment ago. Your details are kept; choose another time.', 'Show free times'],
    loading: 'Loading free times',
    success: 'Visit booked for Tuesday, 9:40. We sent the address by text message.'
  },
  shop: {
    kind: 'site',
    brand: 'Glina & Dąb',
    nav: ['Kitchen', 'Lamps', 'Furniture', 'Delivery', 'Basket (2)'],
    title: 'Things for a table that gets used',
    lead: 'Six makers, small series. Everything shown is in the workshop and leaves within two days.',
    action: 'See all 48 things',
    second: 'What arrived today',
    signature: 'shelf',
    patterns: ['product-shelf', 'product-page', 'basket', 'checkout'],
    charts: ['bar', 'column', 'number'],
    cards: {
      title: 'Before you order',
      items: [
        ['Delivery', '14 zł, free from 250 zł', 'Two working days in Poland, up to six in the EU.'],
        ['Returns', '30 days', 'Send it back in any box. We pay for broken things.'],
        ['Seconds', 'From 40% less', 'A crooked rim or a bubble in the glaze. Shown on every picture.']
      ]
    },
    table: {
      title: 'Your basket',
      head: ['Thing', 'Maker', 'Quantity', 'Price'],
      rows: [
        ['Bowl, 14 cm, grey', 'Pracownia Ruda', '2', '118 zł'],
        ['Table lamp', 'Pracownia Ruda', '1', '280 zł'],
        ['Delivery', '', '', '0 zł']
      ],
      sum: ['Together, with tax', '', '3', '398 zł'],
      num: [2, 3]
    },
    form: {
      title: 'Where should it go?',
      note: 'No account needed.',
      fields: [
        ['email', 'Email', 'email', 'email', 'For the parcel number', 'ola@example'],
        ['postcode', 'Postcode', 'text', 'postal-code', '', '35-01', 'Enter the postcode as 5 digits, like 35-001'],
        ['delivery', 'Delivery', 'select', '', '', 'Parcel locker, 14 zł|Courier, 19 zł|Pick up in Rzeszów, free']
      ],
      submit: 'Go to payment'
    },
    dialog: {
      open: 'Empty the basket',
      title: 'Remove both things?',
      text: 'The bowl is one of the last three. We cannot hold it for you.',
      yes: 'Remove both',
      no: 'Keep them'
    },
    empty: ['Your basket is empty', 'Things you add stay here for a week, also without an account.', 'See what arrived today'],
    error: ['The payment was refused', 'Nothing was charged. The basket is kept; try another card or pay by transfer.', 'Choose another way to pay'],
    loading: 'Loading the shelf',
    success: 'Bowl added. Two things in the basket, 398 zł.'
  },
  dashboard: {
    kind: 'app',
    brand: 'Licznik',
    nav: ['Overview', 'Traffic', 'Orders', 'Customers', 'Reports', 'Settings'],
    title: 'Orders this month',
    lead: '1 to 28 January 2027, all shops. Updated at 14:05.',
    action: 'Share this view',
    second: 'Change period',
    signature: 'trend',
    patterns: ['overview-dashboard', 'kpi-with-reason', 'filter-table', 'settings'],
    charts: ['line', 'bar', 'number', 'heatmap', 'small-multiples'],
    cards: {
      title: 'Needs a person',
      items: [
        ['Refunds up in Gdańsk', '19 this week, 6 usual', 'All for the same lamp. The batch may be faulty.'],
        ['Card payments slower', '4.1 s, 1.8 s usual', 'Since 11:20, only on phones.'],
        ['Stock ends on Thursday', '14 bowls left', 'The next delivery is planned for Monday.']
      ]
    },
    table: {
      title: 'Orders by shop',
      head: ['Shop', 'Orders', 'Change', 'Mean value', 'State'],
      rows: [
        ['Warszawa', '1,204', '+8%', '186 zł', 'On plan'],
        ['Kraków', '877', '+3%', '174 zł', 'On plan'],
        ['Gdańsk', '512', '−11%', '169 zł', 'Below plan'],
        ['Rzeszów', '346', '+21%', '158 zł', 'Above plan']
      ],
      num: [1, 2, 3],
      state: [4, { 'On plan': 'ok', 'Above plan': 'ok', 'Below plan': 'bad' }]
    },
    form: {
      title: 'Tell me when it changes',
      note: 'One email per day at most.',
      fields: [
        ['measure', 'Measure', 'select', '', '', 'Orders per day|Refunds|Mean value'],
        ['limit', 'When it falls below', 'number', '', 'The mean of the last month is 98', '-5', 'Enter a number above 0'],
        ['email', 'Send to', 'email', 'email', '', 'maja@example.com']
      ],
      submit: 'Save the alert'
    },
    dialog: {
      open: 'Delete report',
      title: 'Delete "Winter sale"?',
      text: 'Three colleagues use this report. They will lose it too; the data stays.',
      yes: 'Delete report',
      no: 'Keep it'
    },
    empty: ['No saved reports', 'Save a view with its filters and it will wait here, ready to share.', 'Save this view'],
    error: ['Orders from Gdańsk are missing', 'The shop has not sent data since 11:20. The other three shops are complete.', 'Try again'],
    loading: 'Loading orders',
    success: 'Alert saved. We check it every day at 7:00.'
  },
  docs: {
    kind: 'site',
    brand: 'Paczka',
    nav: ['Guide', 'Reference', 'Examples', 'Changes'],
    title: 'Send your first parcel label',
    lead: 'One request makes a label. This page takes about five minutes and ends with a PDF on your disk.',
    action: 'Copy the command',
    second: 'Read the reference',
    signature: 'code',
    patterns: ['docs-article', 'docs-home', 'long-read'],
    charts: ['table', 'timeline', 'line'],
    cards: {
      title: 'After the first label',
      items: [
        ['Track a parcel', '3 minutes', 'Ask for the state, or let us call your address when it changes.'],
        ['Labels in bulk', '8 minutes', 'Send up to 500 addresses in one file.'],
        ['Handle errors', '5 minutes', 'What each code means and which ones are worth another try.']
      ]
    },
    table: {
      title: 'Fields of a label',
      head: ['Field', 'Type', 'Needed', 'Meaning'],
      rows: [
        ['to', 'address', 'yes', 'Who receives the parcel'],
        ['weight', 'number', 'yes', 'In grams, up to 30000'],
        ['format', 'text', 'no', '"a6" or "a4"; a6 when left out'],
        ['note', 'text', 'no', 'Printed under the address, 40 letters']
      ],
      num: [],
      code: [0, 1]
    },
    form: {
      title: 'Get a test key',
      note: 'Test labels cost nothing and are never sent.',
      fields: [
        ['email', 'Work email', 'email', 'email', '', 'jan@example.com'],
        ['project', 'Name of the project', 'text', '', 'Lower case, no spaces', 'My shop', 'Use lower case letters and hyphens, like my-shop']
      ],
      submit: 'Create the key'
    },
    dialog: {
      open: 'Revoke a key',
      title: 'Revoke the key "my-shop"?',
      text: 'Programs that use it stop working at once. This cannot be undone.',
      yes: 'Revoke the key',
      no: 'Keep the key'
    },
    empty: ['No page matches "webhok"', 'Did you mean webhook? You can also look in the reference by field name.', 'Search for webhook'],
    error: ['The example did not run', 'The key is missing. Set PACZKA_KEY and run it again.', 'Show how to set it'],
    loading: 'Loading the reference',
    success: 'Key created. It is shown only once, so copy it now.'
  },
  launch: {
    kind: 'site',
    brand: 'Zmiana',
    nav: ['How it works', 'Prices', 'Questions', 'Sign in'],
    title: 'The rota is ready before your coffee',
    lead: 'Zmiana plans shifts for cafés and shops with up to 40 people. It knows who asked for Friday off.',
    action: 'Plan your next week',
    second: 'Open the example',
    signature: 'roster',
    patterns: ['live-cover', 'how-it-works', 'price-table', 'questions', 'first-run'],
    charts: ['timeline', 'number', 'progress'],
    cards: {
      title: 'One Monday with Zmiana',
      items: [
        ['7:40', 'Kasia is ill', 'She presses one button. You see the hole in the week.'],
        ['7:41', 'Three people can come', 'We ask those who are free and under their hours.'],
        ['7:52', 'Olek takes it', 'The rota on the wall display changes by itself.']
      ]
    },
    table: {
      title: 'What it costs',
      head: ['Team', 'Per month', 'Places', 'History'],
      rows: [
        ['Up to 5 people', '0 zł', '1', '1 month'],
        ['Up to 15 people', '79 zł', '3', '1 year'],
        ['Up to 40 people', '149 zł', '10', 'All of it']
      ],
      price: 1,
      num: [1, 2]
    },
    form: {
      title: 'Start with your own team',
      note: 'Free for five people. No card.',
      fields: [
        ['place', 'Name of the place', 'text', 'organization', '', 'Kawa na Rynku'],
        ['people', 'How many people work there?', 'number', '', '', '0', 'Enter at least 1'],
        ['email', 'Your email', 'email', 'email', 'We send the first rota here', '']
      ],
      submit: 'Make the first rota'
    },
    dialog: {
      open: 'Clear the week',
      title: 'Clear next week?',
      text: '23 shifts go back to the list. People are told only when you publish again.',
      yes: 'Clear 23 shifts',
      no: 'Keep the week'
    },
    empty: ['No shifts yet', 'Say when you open and how many people you need. We fill the rest.', 'Set opening hours'],
    error: ['The rota was not published', 'Two shifts on Saturday have nobody. The draft is saved.', 'Show the two shifts'],
    loading: 'Planning 23 shifts',
    success: 'Rota published. 9 people got a message.'
  },
  stay: {
    kind: 'site',
    brand: 'Dwa Domy nad Rzeką',
    nav: ['Rooms', 'Getting here', 'Around', 'Contact'],
    title: 'Two wooden houses by the river',
    lead: 'Forty steps to the water, eleven kilometres to the nearest shop. We light the stove before you come.',
    action: 'Ask for these dates',
    second: 'See both houses',
    signature: 'month',
    patterns: ['date-range', 'place-page', 'visit-summary', 'site-footer'],
    charts: ['heatmap', 'column', 'table'],
    cards: {
      title: 'Within an hour',
      items: [
        ['Beaver path', '4 km, flat', 'Starts at the gate. Boots after rain.'],
        ['Canoe to Dynów', '3 hours', 'We bring you back by car, 60 zł for two.'],
        ['Narrow-gauge train', '25 min by car', 'Runs on weekends from May to September.']
      ]
    },
    table: {
      title: 'The two houses',
      head: ['House', 'Sleeps', 'Stove', 'Night, low season', 'Night, summer'],
      rows: [
        ['By the willow', '2', 'Wood', '260 zł', '340 zł'],
        ['Under the oak', '5', 'Wood and gas', '390 zł', '520 zł']
      ],
      num: [1, 3, 4]
    },
    form: {
      title: 'Write to us',
      note: 'Marta answers, usually the same evening.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Tomasz'],
        ['guests', 'How many of you?', 'number', '', 'The larger house sleeps five', '9', 'Up to 5 guests in one house. For more, take both'],
        ['note', 'Anything we should know? (optional)', 'textarea', '', 'A dog, a late arrival, a cot', '']
      ],
      submit: 'Send the question'
    },
    dialog: {
      open: 'Cancel the stay',
      title: 'Cancel 14 to 18 May?',
      text: 'You get back 680 zł of 1,360 zł, because it is less than 14 days before.',
      yes: 'Cancel the stay',
      no: 'Keep the dates'
    },
    empty: ['No free nights in July', 'June and the second half of August still have some.', 'Show June'],
    error: ['Your message was not sent', 'The connection broke. The text is still in the form.', 'Send again'],
    loading: 'Looking for free nights',
    success: 'Sent. Marta will answer to tomasz@example.com.'
  },
  editorial: {
    kind: 'site',
    brand: 'Brzeg',
    nav: ['Today', 'Rivers', 'Towns', 'Work', 'Letters'],
    title: 'The river rose forty centimetres in one night, and nobody was told',
    lead: 'The gauge at Przemyśl worked. The message went to an office that had moved in spring.',
    action: 'Read the story',
    second: 'Listen, 14 minutes',
    signature: 'front',
    patterns: ['lead-story', 'long-read', 'site-footer'],
    charts: ['line', 'small-multiples', 'map-points', 'table'],
    cards: {
      title: 'Also today',
      items: [
        ['The last basket weaver has two students', 'Work', 'They came for a weekend in March and stayed.'],
        ['Why the new square is empty at noon', 'Towns', 'Stone, no shade, 41 degrees at the bench.'],
        ['You wrote to us about buses', 'Letters', 'Eleven answers, and one timetable we got wrong.']
      ]
    },
    table: {
      title: 'Water level on the San',
      head: ['Gauge', 'Monday', 'Tuesday', 'Warning from'],
      rows: [
        ['Lesko', '182 cm', '214 cm', '300 cm'],
        ['Dynów', '201 cm', '238 cm', '420 cm'],
        ['Przemyśl', '246 cm', '286 cm', '380 cm']
      ],
      num: [1, 2, 3]
    },
    form: {
      title: 'Write to the desk',
      note: 'We print some letters, always with your consent.',
      fields: [
        ['name', 'Name and town', 'text', 'name', '', 'Halina, Sanok'],
        ['email', 'Email', 'email', 'email', 'Not printed', 'halina.example.com', 'Enter an email with @, like name@example.com'],
        ['letter', 'Your letter', 'textarea', '', 'Up to 1,500 letters', '']
      ],
      submit: 'Send the letter'
    },
    dialog: {
      open: 'Stop the newsletter',
      title: 'Stop the morning letter?',
      text: 'The next one would come on Monday at 6:30. You can still read everything here.',
      yes: 'Stop it',
      no: 'Keep it'
    },
    empty: ['Nothing saved yet', 'Stories you save wait here, also without a connection.', 'See today’s front page'],
    error: ['The picture did not load', 'The text is complete. The picture shows the gauge at Przemyśl.', 'Load the picture'],
    loading: 'Loading the front page',
    success: 'Saved for later. You can read it offline.'
  },
  admin: {
    kind: 'app',
    brand: 'Zaplecze',
    nav: ['Requests', 'Orders', 'Stock', 'People', 'Reports', 'Settings'],
    title: 'Requests',
    lead: '14 open, 3 waiting longer than a day.',
    action: 'New request',
    second: 'Export these rows',
    signature: 'queue',
    patterns: ['filter-table', 'record-page', 'bulk-edit', 'sign-in'],
    charts: ['bar', 'number', 'column'],
    cards: {
      title: 'Your day',
      items: [
        ['Answer first', '3 requests', 'Waiting since yesterday morning.'],
        ['Return visits', '2 at 13:00', 'Lamp repair, entrance B.'],
        ['Low stock', '5 things', 'Order before Thursday noon.']
      ]
    },
    table: {
      title: 'Orders to pack',
      head: ['Order', 'Customer', 'Lines', 'Sum', 'State'],
      rows: [
        ['4821', 'Nowak, Ewa', '3', '286.00 zł', 'Paid'],
        ['4820', 'Hotel Orzeł', '18', '4,120.50 zł', 'Waiting for transfer'],
        ['4817', 'Lis, Adam', '1', '49.00 zł', 'Address missing'],
        ['4815', 'Szkoła nr 5', '7', '960.00 zł', 'Paid']
      ],
      num: [2, 3],
      state: [4, { Paid: 'ok', 'Waiting for transfer': 'wait', 'Address missing': 'bad' }]
    },
    form: {
      title: 'Edit order 4817',
      note: 'The customer gets an email when you save.',
      fields: [
        ['customer', 'Customer', 'text', '', '', 'Lis, Adam'],
        ['street', 'Street and number', 'text', '', '', '', 'Enter the street and number'],
        ['ship', 'Ship on', 'date', '', 'The courier comes at 15:00', '2027-01-14']
      ],
      submit: 'Save the order'
    },
    dialog: {
      open: 'Delete 3 orders',
      title: 'Delete 3 selected orders?',
      text: 'Orders 4817, 4820 and 4821. They stay in the archive for 30 days and can be restored.',
      yes: 'Delete 3 orders',
      no: 'Keep them'
    },
    empty: ['No open requests', 'Everything is answered. New requests appear here by themselves.', 'See closed requests'],
    error: ['Order 4817 was not saved', 'Olek changed it two minutes ago. Compare both versions before saving.', 'Compare versions'],
    loading: 'Loading requests',
    success: 'Order 4821 packed. Undo'
  },
  portfolio: {
    kind: 'site',
    brand: 'Ida Morawiec',
    nav: ['Work', 'About', 'Write to me'],
    title: 'Signs, maps and books for places people pass through',
    lead: 'Graphic designer in Rzeszów. Free from March.',
    action: 'Write to me',
    second: 'All work since 2016',
    signature: 'index',
    patterns: ['project-index', 'case-page'],
    charts: ['timeline', 'table'],
    cards: {
      title: 'How a project goes',
      items: [
        ['Weeks 1–2', 'I walk the place', 'With somebody who works there and somebody lost.'],
        ['Weeks 3–6', 'Paper on walls', 'Real size, cheap print. We move it until it works.'],
        ['After that', 'Files and rules', 'Your own people can make the next sign.']
      ]
    },
    table: {
      title: 'What it costs',
      head: ['Work', 'Usual length', 'From'],
      rows: [
        ['Signs for one building', '8 weeks', '18,000 zł'],
        ['Map for print and web', '5 weeks', '9,500 zł'],
        ['Book, up to 200 pages', '10 weeks', '14,000 zł']
      ],
      num: [1, 2]
    },
    form: {
      title: 'Tell me about the place',
      note: 'I answer within two working days.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Bartek'],
        ['email', 'Email', 'email', 'email', '', 'bartek@', 'Enter the whole address, like name@example.com'],
        ['place', 'What is it, and who gets lost there?', 'textarea', '', '', '']
      ],
      submit: 'Send'
    },
    dialog: {
      open: 'Leave the letter',
      title: 'Your letter is not sent',
      text: 'You have written 84 words. They stay on this device for a day.',
      yes: 'Leave without sending',
      no: 'Go on writing'
    },
    empty: ['No film work yet', 'I would like to make titles for a film. If you have one, write to me.', 'See printed work'],
    error: ['The letter was not sent', 'The mail server did not answer. The text is kept in the form.', 'Send again'],
    loading: 'Loading the project',
    success: 'Sent. I answer within two working days.'
  },
  restaurant: {
    kind: 'site',
    brand: 'Pod Kasztanem',
    nav: ['Menu', 'Book a table', 'Where we are'],
    title: 'Open today until 22:00',
    lead: 'Kasztanowa 3, second yard. Twelve tables, a short menu that changes on Thursday.',
    action: 'Book a table',
    second: 'Call 17 000 00 00',
    signature: 'menu',
    patterns: ['menu-card', 'slot-picker', 'place-page', 'site-footer'],
    charts: ['heatmap', 'column', 'table'],
    cards: {
      title: 'Good to know',
      items: [
        ['With a pram or a wheelchair', 'Entrance from the yard', 'No step. The bell is at 90 cm.'],
        ['Allergies', 'Tell us when booking', 'We cook without nuts on request, not without gluten.'],
        ['Large tables', 'From 7 people', 'One menu for all, chosen two days before.']
      ]
    },
    table: {
      title: 'Hours',
      head: ['Day', 'Kitchen', 'Bar'],
      rows: [
        ['Monday', 'closed', 'closed'],
        ['Tuesday to Thursday', '12:00–21:00', '12:00–22:00'],
        ['Friday, Saturday', '12:00–22:30', '12:00–24:00'],
        ['Sunday', '12:00–19:00', '12:00–20:00']
      ],
      num: [1, 2]
    },
    form: {
      title: 'A table for tonight',
      note: 'We hold it for 15 minutes.',
      fields: [
        ['people', 'How many people?', 'number', '', '', '9', 'Up to 6 people online. For more, call us'],
        ['time', 'Time', 'select', '', '', '18:00|18:30|20:15|20:45'],
        ['name', 'Name', 'text', 'name', '', 'Ania']
      ],
      submit: 'Book the table'
    },
    dialog: {
      open: 'Cancel a table',
      title: 'Cancel the table at 20:15?',
      text: 'We give it to the next person on the list. No fee.',
      yes: 'Cancel the table',
      no: 'Keep the table'
    },
    empty: ['No free tables tonight', 'Tomorrow there are four, the first at 17:30.', 'Show tomorrow'],
    error: ['The table was not booked', '20:15 has just gone. Your name and number of people are kept.', 'Show other times'],
    loading: 'Looking for tables',
    success: 'Table for 4, today at 20:45. Ask for Ania.'
  },
  course: {
    kind: 'site',
    brand: 'Szlaczek',
    nav: ['My course', 'Practice', 'Words', 'For parents'],
    title: 'Fractions, lesson 5 of 9',
    lead: 'Today: which is more, one third or one quarter? About ten minutes.',
    action: 'Check the answer',
    second: 'Show me a picture',
    signature: 'lesson',
    patterns: ['lesson', 'course-path', 'one-question'],
    charts: ['progress', 'column', 'dot-range'],
    cards: {
      title: 'Practise something you got wrong',
      items: [
        ['Half and quarter', '4 tasks', 'Two were wrong on Monday.'],
        ['Reading a clock', '6 tasks', 'You mixed up quarter past and quarter to.'],
        ['Adding to 100', '5 tasks', 'Quick ones, all right last time.']
      ]
    },
    table: {
      title: 'This week',
      head: ['Lesson', 'Right', 'Time', 'State'],
      rows: [
        ['What is a part', '8 of 8', '9 min', 'Done'],
        ['Half and quarter', '5 of 7', '14 min', 'Try again'],
        ['Thirds', '7 of 8', '11 min', 'Done'],
        ['Which is more', '', '10 min', 'Today']
      ],
      num: [1, 2],
      state: [3, { Done: 'ok', 'Try again': 'wait', Today: 'now' }]
    },
    form: {
      title: 'Add a child',
      note: 'We need no surname and no photo.',
      fields: [
        ['nick', 'First name or nickname', 'text', '', 'Shown only to you', 'Zosia'],
        ['class', 'Class', 'select', '', '', 'First|Second|Third|Fourth'],
        ['email', 'Email of a parent', 'email', 'email', '', 'mama@example', 'Enter the whole address, like name@example.com']
      ],
      submit: 'Start the course'
    },
    dialog: {
      open: 'Start again',
      title: 'Start fractions from lesson 1?',
      text: 'The four lessons you finished stay in your history. The answers are cleared.',
      yes: 'Start again',
      no: 'Stay on lesson 5'
    },
    empty: ['No words to practise', 'Words you get wrong come here, so you can meet them again.', 'Go to lesson 5'],
    error: ['Your answer was not saved', 'There is no connection. Go on; we save when it is back.', 'Try to save now'],
    loading: 'Getting lesson 5',
    success: 'Right! One third is more, because the whole has fewer parts.'
  },
  money: {
    kind: 'site',
    brand: 'Skarbonka',
    nav: ['Account', 'Transfers', 'Savings', 'Cards', 'Help'],
    title: '2,418.60 zł to spend',
    lead: 'After the rent on Friday. The balance now is 4,218.60 zł.',
    action: 'Send money',
    second: 'Add an account',
    signature: 'account',
    patterns: ['account-overview', 'money-form', 'check-answers', 'sign-in'],
    charts: ['bar', 'waterfall', 'share-bar', 'line'],
    cards: {
      title: 'Put aside',
      items: [
        ['Holiday', '1,350 of 3,000 zł', '300 zł on the first of each month, ready in July.'],
        ['Winter tyres', '800 of 1,600 zł', 'You stopped it in December.'],
        ['Three months of bills', '7,200 zł', 'Reached. It earns 4.1% until 30 June.']
      ]
    },
    table: {
      title: 'Leaving soon',
      head: ['Date', 'To', 'How often', 'Amount'],
      rows: [
        ['Fri 15 Jan', 'Rent, Zielona 8', 'monthly', '−1,800.00 zł'],
        ['Mon 18 Jan', 'Electricity', 'every 2 months', '−212.40 zł'],
        ['Wed 20 Jan', 'Phone', 'monthly', '−45.00 zł']
      ],
      sum: ['Together', '', '', '−2,057.40 zł'],
      num: [3]
    },
    form: {
      title: 'Send money',
      note: 'You check everything once more before it goes.',
      fields: [
        ['to', 'To whom', 'text', '', 'Name, as on the account', 'Maria Lis'],
        ['account', 'Account number', 'text', '', '26 digits', '12 3456', 'Enter all 26 digits; you have 6'],
        ['amount', 'Amount in zł', 'text', '', 'Arrives today before 17:00', '150,00']
      ],
      submit: 'Check the transfer'
    },
    dialog: {
      open: 'Block the card',
      title: 'Block the card ending 4410?',
      text: 'It stops working at once, also in shops. You can unblock it here for 7 days.',
      yes: 'Block the card',
      no: 'Keep it active'
    },
    empty: ['No transfers planned', 'Regular payments wait here, with the day they leave.', 'Plan a transfer'],
    error: ['The transfer was not sent', 'The bank did not answer. No money left your account.', 'Try again'],
    loading: 'Loading transactions',
    success: '150.00 zł sent to Maria Lis. It arrives today.'
  },
  cause: {
    kind: 'site',
    brand: 'Ciepły Nos',
    nav: ['Give', 'Adopt', 'Help on Saturdays', 'Reports'],
    title: 'Heating for 62 dogs until March',
    lead: 'The boiler broke on 3 January. A new one is ordered; we still miss a third of the money.',
    action: 'Give 50 zł',
    second: 'Come and help',
    signature: 'give',
    patterns: ['give', 'long-read', 'site-footer', 'questions'],
    charts: ['progress', 'share-bar', 'bar'],
    cards: {
      title: 'Waiting for a home',
      items: [
        ['Figa', '9 years, 12 kg', 'Likes the sofa and one short walk.'],
        ['Baron', '3 years, 34 kg', 'Needs a garden and somebody at home.'],
        ['Mysza and Kreda', '5 years, together', 'Sisters. We do not part them.']
      ]
    },
    table: {
      title: 'Where the money went in 2026',
      head: ['For', 'Sum', 'Share'],
      rows: [
        ['Food', '148,200 zł', '41%'],
        ['Vet', '119,600 zł', '33%'],
        ['Building and heat', '65,100 zł', '18%'],
        ['Office', '28,900 zł', '8%']
      ],
      sum: ['Together', '361,800 zł', '100%'],
      num: [1, 2]
    },
    form: {
      title: 'Help on a Saturday',
      note: 'From 9 to 13. We lend boots.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Kuba'],
        ['phone', 'Phone', 'tel', 'tel', 'Only if we must cancel', '60', 'Enter a phone number with 9 digits'],
        ['day', 'Which Saturday?', 'select', '', '', '16 January, 4 places|23 January, 7 places|30 January, 2 places']
      ],
      submit: 'I will come'
    },
    dialog: {
      open: 'Stop monthly gift',
      title: 'Stop giving 30 zł a month?',
      text: 'The next payment on 1 February will not be taken. Thank you for the seven months.',
      yes: 'Stop the gift',
      no: 'Keep giving'
    },
    empty: ['No dogs under 5 kg now', 'Small dogs find a home within days. We can write to you when one comes.', 'Tell me when'],
    error: ['The gift did not go through', 'The bank refused the card. Nothing was taken.', 'Try another way'],
    loading: 'Loading dogs',
    success: 'Thank you. 50 zł heats the shelter for four hours.'
  },
  event: {
    kind: 'site',
    brand: 'Styk 27',
    nav: ['Programme', 'Tickets', 'Getting there', 'Archive'],
    title: 'Three days about making things that last',
    lead: '14–16 May 2027, old tram depot, Rzeszów. 38 talks, 9 workshops, one very long table.',
    action: 'Buy a ticket, 240 zł',
    second: 'See the programme',
    signature: 'programme',
    patterns: ['programme', 'ticket-choice', 'live-cover', 'questions'],
    charts: ['timeline', 'heatmap', 'column'],
    cards: {
      title: 'Workshops with free places',
      items: [
        ['Mend a radio', 'Fri 14:00, 6 places', 'Bring your own or take one of ours.'],
        ['Letters from linoleum', 'Sat 10:00, 2 places', 'You keep the block and ten prints.'],
        ['Read a circuit', 'Sun 11:00, 11 places', 'For people who never held a meter.']
      ]
    },
    table: {
      title: 'Tickets',
      head: ['Ticket', 'What it includes', 'Until 31 March', 'After'],
      rows: [
        ['Three days', 'Talks and dinner at the long table', '240 zł', '320 zł'],
        ['One day', 'Talks', '110 zł', '140 zł'],
        ['Student', 'Three days, card at the door', '90 zł', '90 zł']
      ],
      price: 2,
      num: [2, 3]
    },
    form: {
      title: 'Your ticket',
      note: 'The price has all fees in it.',
      fields: [
        ['count', 'How many?', 'number', '', '', '0', 'Enter 1 or more'],
        ['email', 'Email', 'email', 'email', 'The ticket comes here', 'nina@example.com'],
        ['food', 'Dinner on Friday', 'select', '', '', 'With meat|Without meat|I will not come']
      ],
      submit: 'Go to payment'
    },
    dialog: {
      open: 'Return a ticket',
      title: 'Return the three-day ticket?',
      text: 'You get back 240 zł until 30 April. The number becomes free for somebody else.',
      yes: 'Return the ticket',
      no: 'Keep it'
    },
    empty: ['Nothing in your plan', 'Mark talks in the programme and they line up here by hour.', 'Open the programme'],
    error: ['The workshop is full', 'The last place went a minute ago. Two similar ones have room.', 'Show both'],
    loading: 'Loading the programme',
    success: 'In your plan: Friday 14:00, Mend a radio.'
  },
  civic: {
    kind: 'site',
    brand: 'Town of Nowa Rzeka',
    nav: ['Services', 'News', 'Council', 'Contact'],
    title: 'Get a parking card for residents',
    lead: 'The card lets you park in your own zone for a year. It costs 60 zł.',
    action: 'Start now',
    second: 'Do it on paper',
    signature: 'service',
    patterns: ['service-start', 'one-question', 'check-answers', 'questions'],
    charts: ['bar', 'map-points', 'table', 'column'],
    cards: {
      title: 'Related services',
      items: [
        ['Visitor parking', 'For guests, up to 7 days', 'Free twice a year.'],
        ['Card for people with a disability', 'No fee', 'The decision takes up to 14 days.'],
        ['Report a blocked place', 'Any time', 'The town guard answers within an hour.']
      ]
    },
    table: {
      title: 'Zones and prices',
      head: ['Zone', 'Streets', 'First car', 'Second car'],
      rows: [
        ['A', 'Rynek, Kościelna, 3 Maja', '60 zł', '240 zł'],
        ['B', 'Słoneczna, Polna, Sadowa', '60 zł', '180 zł'],
        ['C', 'All other streets', '40 zł', '80 zł']
      ],
      num: [2, 3]
    },
    form: {
      title: 'Where do you live?',
      note: 'Question 1 of 4.',
      fields: [
        ['street', 'Street', 'text', 'address-line1', 'As in your registration', 'Sadowa'],
        ['number', 'House number', 'text', '', '', '', 'Enter the house number'],
        ['flat', 'Flat (optional)', 'text', '', '', '']
      ],
      submit: 'Continue'
    },
    dialog: {
      open: 'Leave the application',
      title: 'Leave without sending?',
      text: 'We keep your answers for 7 days. The number of the application is 2027/114.',
      yes: 'Leave',
      no: 'Go on'
    },
    empty: ['You have no applications', 'After you start one, you can follow it here.', 'See all services'],
    error: ['We could not find this address', 'Check the spelling, or choose the street from the list.', 'Choose from the list'],
    loading: 'Checking the address',
    success: 'Application 2027/114 received. You will have the card by 22 January.'
  },
  freight: {
    kind: 'app',
    brand: 'Rampa',
    nav: ['Today', 'Routes', 'Drivers', 'Docks', 'Costs', 'Settings'],
    title: 'Departures, Thursday 14 January',
    lead: '31 routes, 2 late. Updated at 14:05.',
    action: 'Add a route',
    second: 'Print the board',
    signature: 'board',
    patterns: ['board', 'shipment-trail', 'filter-table', 'overview-dashboard'],
    charts: ['timeline', 'bullet', 'map-points', 'dot-range'],
    cards: {
      title: 'Out of plan',
      items: [
        ['R-118 to Lublin', '40 min late', 'Closed road near Janów. The customer knows.'],
        ['Dock 3', 'Gate does not lift', 'Repair at 16:00. Use dock 5.'],
        ['Driver hours', 'Marek, 8 h 40 min', 'He must stop before 15:25.']
      ]
    },
    table: {
      title: 'Loads without a driver',
      head: ['Load', 'From', 'To', 'Weight', 'Ready'],
      rows: [
        ['L-2207', 'Rzeszów', 'Kielce', '8.4 t', '15:30'],
        ['L-2211', 'Stalowa Wola', 'Radom', '12.0 t', '16:00'],
        ['L-2214', 'Rzeszów', 'Košice', '3.1 t', 'Fri 06:00']
      ],
      num: [3, 4]
    },
    form: {
      title: 'Give a load to a driver',
      note: 'The driver gets it on the phone at once.',
      fields: [
        ['load', 'Load', 'text', '', '', 'L-2207'],
        ['driver', 'Driver', 'select', '', 'Free drivers first', 'Iwona, 3 h 10 min driven|Paweł, 5 h 05 min driven|Marek, no hours left'],
        ['start', 'Leaves at', 'time', '', '', '13:00', 'The load is ready at 15:30. Enter a later time']
      ],
      submit: 'Give the load'
    },
    dialog: {
      open: 'Cancel route R-118',
      title: 'Cancel route R-118?',
      text: 'Four deliveries go back to the list. The driver and two customers get a message.',
      yes: 'Cancel the route',
      no: 'Keep the route'
    },
    empty: ['No loads without a driver', 'All 31 routes are covered. New loads come here first.', 'See all routes'],
    error: ['No position from R-104', 'The last one came at 13:12 near Mielec. The driver answers the phone.', 'Call the driver'],
    loading: 'Loading positions',
    success: 'L-2207 given to Iwona. She leaves at 15:40.'
  },
  devtool: {
    kind: 'site',
    brand: 'sonda',
    nav: ['Docs', 'Examples', 'Changes', 'Source'],
    title: 'See why a request is slow',
    lead: 'One command records a request through all your services and shows where the time went.',
    action: 'Copy the command',
    second: 'Read the docs',
    signature: 'trace',
    patterns: ['live-cover', 'trace', 'docs-article', 'first-run'],
    charts: ['timeline', 'histogram', 'dot-range', 'line'],
    cards: {
      title: 'What it does not do',
      items: [
        ['No agent', 'One binary, 9 MB', 'It stops when you close the terminal.'],
        ['No account', 'Files on your disk', 'A recording is a JSON file you can attach to an issue.'],
        ['No guessing', 'Measured, not sampled', 'It records every request while it runs, and none after.']
      ]
    },
    table: {
      title: 'Slowest routes in this recording',
      head: ['Route', 'Requests', 'Median', '95th', 'State'],
      rows: [
        ['POST /orders', '212', '184 ms', '1,240 ms', 'Slow'],
        ['GET /orders/:id', '1,904', '22 ms', '61 ms', 'Fine'],
        ['GET /stock', '868', '9 ms', '18 ms', 'Fine']
      ],
      num: [1, 2, 3],
      code: [0],
      state: [4, { Slow: 'bad', Fine: 'ok' }]
    },
    form: {
      title: 'Hear about releases',
      note: 'Only releases, about six a year.',
      fields: [
        ['email', 'Email', 'email', 'email', '', 'dev@example', 'Enter the whole address, like name@example.com'],
        ['which', 'Which ones?', 'select', '', '', 'All releases|Only breaking changes']
      ],
      submit: 'Write to me'
    },
    dialog: {
      open: 'Delete recording',
      title: 'Delete orders-14-05.json?',
      text: '212 requests, 4.2 MB. The file is removed from this disk.',
      yes: 'Delete the file',
      no: 'Keep it'
    },
    empty: ['No recordings here', 'Run sonda record in this folder, then open your page once.', 'Copy the command'],
    error: ['Port 4317 is taken', 'Another program listens there: collector, process 8123.', 'Use another port'],
    loading: 'Reading 212 requests',
    success: 'Recorded 212 requests in 30 seconds.'
  },
  property: {
    kind: 'site',
    brand: 'Kamienica Zielona',
    nav: ['Flats', 'The house', 'Costs', 'Visit'],
    title: 'Flat 7: two rooms under the roof',
    lead: 'Third floor, windows to the yard. 58 m², free from 1 April.',
    action: 'Book a visit',
    second: 'Download the plan',
    signature: 'plan',
    patterns: ['plan-and-facts', 'place-page', 'slot-picker', 'site-footer'],
    charts: ['share-bar', 'bar', 'map-points', 'table'],
    cards: {
      title: 'Other flats in the house',
      items: [
        ['Flat 2', '41 m², ground floor', 'One room and a kitchen with a window. 2,100 zł.'],
        ['Flat 5', '72 m², second floor', 'Three rooms, balcony to the street. Free in June.'],
        ['Workshop', '35 m², yard', 'Own entrance, water, three-phase power. 1,500 zł.']
      ]
    },
    table: {
      title: 'What you pay each month',
      head: ['For', 'Sum', 'Note'],
      rows: [
        ['Rent', '2,600 zł', 'Fixed for a year'],
        ['House costs', '380 zł', 'Water for two, cleaning, lift'],
        ['Heating', '210 zł', 'Mean of the last winter']
      ],
      sum: ['Together', '3,190 zł', 'Electricity on your own contract'],
      num: [1]
    },
    form: {
      title: 'Come and see it',
      note: 'Adam shows the flat, about 20 minutes.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Karolina'],
        ['phone', 'Phone', 'tel', 'tel', '', '512', 'Enter a phone number with 9 digits'],
        ['when', 'When?', 'select', '', '', 'Tue 19 Jan, 17:00|Wed 20 Jan, 8:30|Sat 23 Jan, 11:00']
      ],
      submit: 'Book the visit'
    },
    dialog: {
      open: 'Give up the flat',
      title: 'Take back your application?',
      text: 'Flat 7 goes to the next person on the list. Your papers are deleted within a day.',
      yes: 'Take it back',
      no: 'Stay on the list'
    },
    empty: ['No flats under 2,000 zł', 'The cheapest is 2,100 zł. We can write when one becomes free.', 'Write to me'],
    error: ['The plan did not load', 'You can still see all sizes in the list below.', 'Load the plan'],
    loading: 'Loading flats',
    success: 'Visit booked: Saturday 23 January, 11:00, Zielona 8.'
  },
  sport: {
    kind: 'site',
    brand: 'Bieg Nocny',
    nav: ['Training', 'Races', 'Results', 'The club'],
    title: 'Thursday: 8 km, easy',
    lead: 'We meet at 19:00 by the bridge. Lamp on your head, talk all the way.',
    action: 'I am coming',
    second: 'Change my plan',
    signature: 'week',
    patterns: ['training-week', 'board', 'ticket-choice', 'kpi-with-reason'],
    charts: ['column', 'line', 'bullet', 'dot-range'],
    cards: {
      title: 'Groups tonight',
      items: [
        ['6:30 per km', '12 runners', 'Nina leads. Nobody is left behind.'],
        ['5:30 per km', '9 runners', 'Hills twice, by the old mill.'],
        ['4:45 per km', '4 runners', 'Track, 6 × 1,000 m.']
      ]
    },
    table: {
      title: 'Results, New Year run, 10 km',
      head: ['Place', 'Runner', 'Time', 'Against last year'],
      rows: [
        ['1', 'Ola Bąk', '38:12', '−0:41'],
        ['2', 'Michał Wrona', '38:50', '+0:12'],
        ['3', 'Iga Sroka', '39:05', 'first time'],
        ['4', 'Jan Kos', '39:31', '−1:20']
      ],
      num: [0, 2, 3]
    },
    form: {
      title: 'Try one training',
      note: 'The first month is free.',
      fields: [
        ['name', 'Name', 'text', 'name', '', 'Wojtek'],
        ['pace', 'How fast do you run 5 km?', 'select', '', 'A guess is fine', 'I have not tried|Over 35 minutes|25 to 35 minutes|Under 25 minutes'],
        ['phone', 'Phone of somebody close', 'tel', 'tel', 'In case you fall', '60', 'Enter a phone number with 9 digits']
      ],
      submit: 'Come on Thursday'
    },
    dialog: {
      open: 'Skip this week',
      title: 'Skip the rest of the week?',
      text: 'Two sessions move to next week. Your plan for the race in April still holds.',
      yes: 'Skip two sessions',
      no: 'Keep the plan'
    },
    empty: ['No results yet', 'After your first race the time will stand here, next to the goal.', 'Find a race'],
    error: ['Your watch did not send the run', 'The last one we have is from Tuesday. The run is still on the watch.', 'Try again'],
    loading: 'Loading the week',
    success: 'See you on Thursday at 19:00 by the bridge.'
  },
  media: {
    kind: 'site',
    brand: 'Radio Podwórko',
    nav: ['Listen', 'Programmes', 'Schedule', 'Support us'],
    title: 'The lift that knows everybody',
    lead: 'A block of flats in Mielec, eleven floors, one lift operator. Documentary, 28 minutes.',
    action: 'Play, 28 min',
    second: 'Read the transcript',
    signature: 'episodes',
    patterns: ['episode-list', 'programme', 'long-read', 'give'],
    charts: ['line', 'bar', 'heatmap'],
    cards: {
      title: 'Programmes',
      items: [
        ['Podwórko', 'Sundays, 28 min', 'One yard, one story.'],
        ['Taśma', 'First Friday, 50 min', 'Tapes people brought to us.'],
        ['Cisza', 'Every night, 23:55', 'Five minutes of one place without words.']
      ]
    },
    table: {
      title: 'Tonight on air',
      head: ['Hour', 'Programme', 'Length'],
      rows: [
        ['19:00', 'News from the county', '10 min'],
        ['19:10', 'Taśma: a wedding in 1974', '50 min'],
        ['20:00', 'Requests, live', '90 min'],
        ['23:55', 'Cisza: a sawmill at night', '5 min']
      ],
      num: [0, 2]
    },
    form: {
      title: 'Bring us a tape',
      note: 'We copy it for free and give it back.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Pani Stasia'],
        ['phone', 'Phone', 'tel', 'tel', '', '17', 'Enter a phone number with 9 digits'],
        ['what', 'What is on it?', 'textarea', '', 'A guess is enough', '']
      ],
      submit: 'Send it to the desk'
    },
    dialog: {
      open: 'Remove downloads',
      title: 'Remove 6 downloaded episodes?',
      text: 'It frees 214 MB. You can download them again.',
      yes: 'Remove 6 episodes',
      no: 'Keep them'
    },
    empty: ['Nothing to listen to offline', 'Download an episode and it plays without a connection.', 'Choose an episode'],
    error: ['The stream stopped', 'The connection is too slow for live radio. Recorded programmes still play.', 'Play the last episode'],
    loading: 'Loading episodes',
    success: 'Downloaded. 28 minutes, 31 MB.'
  },
  trading: {
    kind: 'app',
    brand: 'Notowania',
    nav: ['Market', 'Wallet', 'Orders', 'History', 'Alerts', 'Settings'],
    title: 'Market, Thursday 14 January',
    lead: 'Open until 17:00. Prices from 14:05:20.',
    action: 'New order',
    second: 'Pause all orders',
    signature: 'market',
    patterns: ['overview-dashboard', 'kpi-with-reason', 'filter-table', 'check-answers'],
    charts: ['line', 'number', 'small-multiples', 'table'],
    cards: {
      title: 'Worth a look',
      items: [
        ['Bieszczady Wood near your limit', '84.20 of 85.00', 'Your order to sell 40 starts at 85.00.'],
        ['San Energy moved a lot', '−6.3% since 9:00', 'It reported before the market opened.'],
        ['Margin is getting thin', '18% left', 'Below 15% we stop new orders and write to you.']
      ]
    },
    table: {
      title: 'Your wallet',
      head: ['Name', 'Pieces', 'Bought at', 'Now', 'Value', 'Result'],
      rows: [
        ['Bieszczady Wood', '40', '71.50', '84.20', '3,368.00 zł', '+508.00 zł'],
        ['San Energy', '120', '23.10', '21.45', '2,574.00 zł', '−198.00 zł'],
        ['Kolej Galicja', '15', '310.00', '318.40', '4,776.00 zł', '+126.00 zł'],
        ['Huta Nowa', '200', '8.02', '8.02', '1,604.00 zł', '0.00 zł']
      ],
      sum: ['Together', '', '', '', '12,322.00 zł', '+436.00 zł'],
      num: [1, 2, 3, 4, 5]
    },
    form: {
      title: 'Tell me at a price',
      note: 'A message to your phone, no order is placed.',
      fields: [
        ['paper', 'Name', 'select', '', '', 'Bieszczady Wood|San Energy|Kolej Galicja|Huta Nowa'],
        ['price', 'When it reaches', 'number', '', 'Now 84.20 zł', '-3', 'Enter a price above 0'],
        ['until', 'Until', 'select', '', '', 'End of today|End of January|I switch it off']
      ],
      submit: 'Save the alert'
    },
    dialog: {
      open: 'Cancel all orders',
      title: 'Cancel 3 waiting orders?',
      text: 'None of them has started. What you already bought stays in the wallet.',
      yes: 'Cancel 3 orders',
      no: 'Keep them'
    },
    empty: ['No waiting orders', 'An order that waits for its price is shown here until it starts or ends.', 'Write an order'],
    error: ['The order was not placed', 'The price moved from 84.20 to 84.95 while you were typing. Nothing was bought.', 'Look at the new price'],
    loading: 'Loading prices',
    success: 'Order placed: sell 40 Bieszczady Wood at 85.00 zł or more, until Friday.'
  },
  language: {
    kind: 'site',
    brand: 'Mówię',
    nav: ['Courses', 'Teachers', 'Prices', 'Sign in'],
    title: 'Order a coffee in Italian this Friday',
    lead: 'Small evening groups for adults. You speak from the first lesson, and nobody asks for the past tense.',
    action: 'Try one lesson',
    second: 'Find your level',
    signature: 'talk',
    patterns: ['lesson', 'course-path', 'live-cover', 'questions'],
    charts: ['bar', 'share-bar', 'number'],
    cards: {
      title: 'How a week goes',
      items: [
        ['Tuesday, 18:30', 'You learn one scene', 'At the bar, at the doctor, on the phone. Twelve sentences.'],
        ['In between', 'Ten minutes a day', 'You answer a recorded voice. The teacher listens and writes back.'],
        ['Thursday, 18:30', 'You play the scene', 'Without notes, in pairs, until it is easy.']
      ]
    },
    table: {
      title: 'Groups that start in February',
      head: ['Language', 'Level', 'When', 'Places', 'A month'],
      rows: [
        ['Italian', 'From zero', 'Tue and Thu, 18:30', '3', '260 zł'],
        ['Spanish', 'A little', 'Mon and Wed, 19:00', '1', '260 zł'],
        ['English', 'For work calls', 'Tue and Fri, 7:30', '4', '290 zł'],
        ['Czech', 'From zero', 'Sat, 10:00', '5', '180 zł']
      ],
      num: [3, 4]
    },
    form: {
      title: 'Come to one lesson',
      note: 'Sit in, say three sentences, decide afterwards.',
      fields: [
        ['name', 'First name', 'text', 'given-name', '', 'Marek'],
        ['group', 'Group', 'select', '', '', 'Italian, Tuesday 2 February|Spanish, Monday 1 February|English, Tuesday 2 February'],
        ['email', 'Email', 'email', 'email', 'We send the address and the way in', 'marek@example', 'Enter the whole address, like name@example.com']
      ],
      submit: 'Keep a chair for me'
    },
    dialog: {
      open: 'Leave the group',
      title: 'Leave the Italian group?',
      text: 'Your place goes to the next person. Your recordings stay with you for a year.',
      yes: 'Leave the group',
      no: 'Stay'
    },
    empty: ['No recordings yet', 'After the first lesson you find your twelve sentences here, read by the teacher.', 'Hear an example'],
    error: ['We did not hear you', 'The microphone is switched off for this page. Nothing was lost.', 'Switch it on'],
    loading: 'Getting your sentences',
    success: 'A chair is waiting: Tuesday 2 February, 18:30, Mickiewicza 4, second floor.'
  },
  sale: {
    kind: 'site',
    brand: 'Ogrodowa 14',
    nav: ['Flats', 'The house', 'Costs', 'Progress', 'Visit'],
    title: 'Twelve flats above a garden',
    lead: 'A small house on a side street, ready in October 2027. Five flats are still free.',
    action: 'Visit the building',
    second: 'All plans',
    signature: 'facade',
    patterns: ['plan-and-facts', 'place-page', 'slot-picker', 'questions'],
    charts: ['share-bar', 'map-points', 'table'],
    cards: {
      title: 'Ten minutes on foot',
      items: [
        ['Primary school no. 8', '6 min', 'Through the park, one crossing with lights.'],
        ['Tram 4 and 9', '4 min', 'Every eight minutes, to the station in eleven.'],
        ['Shop and pharmacy', '2 min', 'On the corner, open until 22:00.']
      ]
    },
    table: {
      title: 'The whole cost of flat 9',
      head: ['For', 'Sum', 'When'],
      rows: [
        ['Flat, 64 m²', '679,000 zł', 'In five parts, as the house grows'],
        ['Place in the garage', '42,000 zł', 'With the keys'],
        ['Notary and court', '6,200 zł', 'On the day of the deed']
      ],
      sum: ['Together', '727,200 zł', 'Kitchen and floors are yours to choose'],
      num: [1]
    },
    form: {
      title: 'Come up with us',
      note: 'Boots and a helmet are waiting. About 40 minutes.',
      fields: [
        ['name', 'Your name', 'text', 'name', '', 'Karolina'],
        ['phone', 'Phone', 'tel', 'tel', 'Only if the weather changes the plan', '512', 'Enter a phone number with 9 digits'],
        ['when', 'When?', 'select', '', '', 'Sat 16 Jan, 10:00|Sat 16 Jan, 11:30|Wed 20 Jan, 15:00']
      ],
      submit: 'Book the visit'
    },
    dialog: {
      open: 'Give up the reservation',
      title: 'Give up flat 9?',
      text: 'It is free for others at once. We return the 2,000 zł within three days.',
      yes: 'Give it up',
      no: 'Keep the reservation'
    },
    empty: ['No flats above 80 m²', 'The largest has 78 m². Two next to each other can be joined until March.', 'Ask about joining'],
    error: ['The flat was not reserved', 'Somebody reserved flat 9 a minute ago. Flat 12 has the same plan, one floor up.', 'See flat 12'],
    loading: 'Loading plans',
    success: 'Visit booked: Saturday 16 January, 10:00, gate from Ogrodowa.'
  }
}
