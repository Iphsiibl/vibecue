// Small inline symbols keep the site self-contained on any Pages subpath.
const paths = {
  tune: 'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h5m4 0h9M11 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-5 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  toolbox: 'M3 7h18v13H3zM8 7V4h8v3M3 12h7m4 0h7M10 11h4v3h-4Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2C6.5 7 6.5 17 12 22c5.5-5 5.5-15 0-20Z',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  library: 'M4 4v16M8 4v16m4-15 4-1 4 15-4 1z',
  bookmark: 'M7 3h10q2 0 2 2v16l-7-4.5L5 21V5q0-2 2-2Z',
  history: 'M3 12a9 9 0 1 0 2-5.66L3 9m0-5v5h5m4-2v5l3 2',
  search: 'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16 16l5 5',
  close: 'M6 6l12 12M6 18 18 6',
  upRight: 'M6 18 18 6M7 6h11v11',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6 6-6-6 6-6',
  down: 'm6 9 6 6 6-6',
  flow: 'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm10 10h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2ZM7 11v3q0 3 3 3h3',
  terminal: 'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3Zm2 5 3 3-3 3m6 0h4',
  sort: 'M7 4v16m-3-3 3 3 3-3M12 5h9m-9 5h7m-7 5h4',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M4 5h.5m0 7H4m0 7h.5M9 5h11M9 12h11M9 19h11',
  copy: 'M11 8h7.5q2.5 0 2.5 2.5v8Q21 21 18.5 21h-8Q8 21 8 18.5v-8Q8 8 11 8ZM4 16q-1-0.5-1-2V5.5Q3 3 5.5 3H14q1.5 0 2 1.5',
  steps: 'M4 10a2 2 0 1 0 .01 0ZM12 10a2 2 0 1 0 .01 0ZM20 10a2 2 0 1 0 .01 0ZM6 12h4m4 0h4',
  check: 'M4 12l5 5L20 6',
  plus: 'M5 12h14M12 5v14',
  share: 'M9 14a5 5 0 0 0 7 .5l4-4a5 5 0 0 0-7-7l-2 2m4 4.5a5 5 0 0 0-7-.5l-4 4a5 5 0 0 0 7 7l2-2',
  save: 'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
  edit: 'm4 16-1 5 5-1L21 7l-4-4Zm10-10 4 4',
  bulb: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zm1 4h4',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  rocket: 'M8 14 5 13q-1-.5-1-1.5l3-4q1-1 2-1h3M10 16l1 3q.5 1 1.5 1l4-3q1-1 1-2v-3M8 14C9 9 14 3 21 3c0 7-6 12-11 13Zm6-5a1.4 1.4 0 1 0 2.8 0A1.4 1.4 0 1 0 14 9ZM6.5 16.5C4 16.5 3 19 3 21c2 0 4.5-1 4.5-3.5',
  layers: 'm12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  bug: 'M9 8V6a3 3 0 0 1 6 0v2M9.5 4 8 2m6.5 2L16 2M6 12q0-4 4-4h4q4 0 4 4v3a6 6 0 0 1-12 0Zm6 1v8M3 7l3.5 3M2 14h4m-3 6 3.5-3M21 7l-3.5 3m.5 4h4m-4.5 3 3.5 3',
  layout: 'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 9h18M10 9v12',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
  box: 'm12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  plug: 'M9 2v6m6-6v6M5 8h14M7 8v4a5 5 0 0 0 10 0V8m-5 9v5',
  gauge: 'M4.5 19a10 10 0 1 1 15 0h-15ZM12 15l5-6M6 12h.2M9 8h.2M13 7h.2',
  magic: 'm3 18 11-11 3 3L6 21ZM11 10l3 3M5 3v4M3 5h4m12 8v6m-3-3h6M19 2v4m-2-2h4',
}

export function icon(name, size = 18) {
  if (name === 'github') return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.17c-3.25.7-3.93-1.38-3.93-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.74-1.54-2.6-.29-5.33-1.3-5.33-5.77 0-1.28.46-2.32 1.2-3.14-.12-.3-.52-1.48.12-3.1 0 0 .98-.31 3.2 1.2a11 11 0 0 1 5.84 0c2.22-1.5 3.2-1.2 3.2-1.2.63 1.62.24 2.8.12 3.1.75.82 1.2 1.86 1.2 3.14 0 4.48-2.74 5.47-5.35 5.76.42.37.8 1.08.8 2.18v3.2c0 .31.21.67.81.55A11.6 11.6 0 0 0 12 .7Z"/></svg>`
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}
