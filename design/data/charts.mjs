/*
 * Which chart answers which question. The order inside an entry is the order of a decision: the question, the form, the
 * limits, what to write next to it, and what people often use instead.
 */
const c = (id, name, question, use, limit, label, instead, words) => ({ id, name, question, use, limit, label, instead, words })

export const CHARTS = [
  c(
    'number',
    'One number',
    'How much is it now?',
    'A single value people know how to judge.',
    'One value; more than four side by side compete.',
    'Unit, period, and the change against a named period.',
    'A gauge or a ring.',
    'kpi metric value total'
  ),
  c(
    'line',
    'Line',
    'How did it change over time?',
    'A continuous measure over at least six moments.',
    'Four lines; after that, small multiples.',
    'Name each line at its end instead of in a legend; mark the last value.',
    'An area chart, which suggests a sum.',
    'trend time series'
  ),
  c(
    'bar',
    'Horizontal bars',
    'Which is larger?',
    'Names with values, sorted.',
    'About 15 bars; then show the top and "other".',
    'The value at the end of the bar; the axis starts at zero.',
    'A pie.',
    'compare ranking category top'
  ),
  c(
    'column',
    'Columns',
    'How much per period?',
    'Counts in few, equal periods: months, weekdays.',
    'About 12 columns.',
    'Zero line, and every period named.',
    'A line through values that are not continuous.',
    'month week period count'
  ),
  c(
    'stacked-bar',
    'Stacked bar',
    'What does the whole consist of, for several wholes?',
    'Two to four parts whose order has meaning.',
    'Four parts; only the first and the last are easy to compare.',
    'Parts named directly on the first bar.',
    'Several pies side by side.',
    'part whole composition share'
  ),
  c(
    'share-bar',
    'One divided bar',
    'What share does each part have?',
    'Parts of one whole.',
    'Five parts.',
    'Name and per cent on each part; the sum is 100.',
    'A ring chart.',
    'share percentage budget split'
  ),
  c(
    'small-multiples',
    'Small multiples',
    'Do the groups behave alike?',
    'The same chart for 4 to 20 groups, on the same scale.',
    'A shared axis, or say loudly that it differs.',
    'The name of the group above each; one reference line in all.',
    'Ten lines in one chart.',
    'compare groups regions panels'
  ),
  c(
    'slope',
    'Slope',
    'Who rose and who fell between two moments?',
    'Two moments, up to twelve names.',
    'Only two moments.',
    'Names and values at both ends; grey for those that matter less.',
    'Two bar charts to compare by eye.',
    'before after change two'
  ),
  c(
    'dot-range',
    'Dots with a range',
    'How wide is the spread?',
    'Minimum, middle and maximum per group.',
    '15 rows.',
    'Say what the ends are: extremes or percentiles.',
    'An average alone.',
    'range spread percentile latency'
  ),
  c(
    'histogram',
    'Histogram',
    'How are the values distributed?',
    'Many single measurements.',
    'Choose 10 to 30 equal steps.',
    'Middle value and the number of measurements.',
    'A mean without the shape.',
    'distribution frequency response time'
  ),
  c(
    'scatter',
    'Scatter',
    'Are two measures related?',
    'Pairs of values for many things.',
    'Up to a few hundred points; then use density.',
    'Names of the outliers, both axes with units, no cause claimed.',
    'Two lines on two axes.',
    'correlation relation outlier'
  ),
  c(
    'heatmap',
    'Heat map',
    'When or where is it busiest?',
    'Two orders, such as weekday and hour.',
    'Five to seven steps of one hue.',
    'Values in the cells or a table beside; a legend with numbers.',
    'A 3D surface.',
    'hour weekday density calendar activity'
  ),
  c(
    'waterfall',
    'Waterfall',
    'What led from the first sum to the last?',
    'A start, additions, subtractions and an end.',
    '10 steps.',
    'Sign and value on each step, not only colour.',
    'A stacked bar.',
    'profit budget change cashflow'
  ),
  c(
    'timeline',
    'Bars on a time axis',
    'What overlaps, and what waits?',
    'Tasks, requests or shifts with a start and an end.',
    '30 rows before grouping.',
    'Now as a line; the length in words for the longest.',
    'A list of dates.',
    'gantt schedule trace shift project'
  ),
  c(
    'bullet',
    'Bar with a target',
    'Are we where we planned to be?',
    'One measure with a target and a tolerable range.',
    'One target per bar.',
    'Value, target and difference in words.',
    'A speedometer.',
    'target goal plan progress'
  ),
  c(
    'progress',
    'Progress',
    'How much is done?',
    'A task with a known end.',
    'One task; never for a level or a score.',
    '"4 of 9 lessons", then the bar.',
    'A ring with a per cent inside.',
    'done remaining steps completion'
  ),
  c(
    'spark',
    'Line in a row',
    'Roughly, where is it going?',
    'A hint in a table with many rows.',
    'No axis, so no reading of values: the value stands beside it.',
    'The last value, and a text for screen readers.',
    'A full chart per row.',
    'sparkline table inline trend'
  ),
  c(
    'map-areas',
    'Coloured areas',
    'Where is the rate higher?',
    'Rates per area, never raw counts.',
    'Five steps; large areas look more important than they are.',
    'A list of the top areas beside the map.',
    'A map for data where place does not matter.',
    'map region choropleth country'
  ),
  c(
    'map-points',
    'Points on a map',
    'Where are they?',
    'Places people will visit or manage.',
    'Group above about 50 points.',
    'The same places as a list with addresses.',
    'A map as the only way to choose.',
    'map places stores branches location'
  ),
  c(
    'table',
    'A table',
    'What exactly is the value?',
    'Exact figures, several units, or fewer than about ten values.',
    'Five to seven columns on a laptop.',
    'Units in the header, numbers aligned right.',
    'A chart that people read back into numbers.',
    'exact values list lookup'
  )
]
