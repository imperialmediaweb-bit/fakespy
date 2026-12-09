/**
 * Single source of truth for Recharts styling, aligned with the paper tokens in
 * index.css (Recharts needs concrete color strings, not CSS variables).
 */
export const chartTheme = {
  primary: '#c2381a',
  primaryFill: 'rgb(194 56 26 / 0.14)',
  // ink-red first, then ink, then warm neutrals: distinguishable without a rainbow
  series: ['#c2381a', '#1b1814', '#8a5a00', '#2f6b3a', '#1d4fa8', '#9a8f7c'],
  axisTick: { fill: '#574f44', fontSize: 12 },
  tooltip: {
    contentStyle: {
      backgroundColor: '#1b1814',
      border: '1px solid #1b1814',
      borderRadius: 3,
      color: '#f2ece0',
    },
    itemStyle: { color: '#f2ece0' },
    labelStyle: { color: '#b9ae9b' },
  },
} as const;
