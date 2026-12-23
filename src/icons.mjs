// A small standalone stroke set. Inline paths keep file:// examples usable.
export const paths = {
  sparkles: "M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 1v6m-3-3h6M4 2v3M2.5 3.5h3",
  star: "m12 2 3 6.5 7 .7-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-.7z",
  search: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5.5 5.5",
  copy: "M10 9h9q2 0 2 2v8q0 2-2 2h-9q-2 0-2-2v-8q0-2 2-2ZM15 5q0-2-2-2H5Q3 3 3 5v9q0 2 2 2",
  download: "M12 2v13m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",
  upload: "M12 16V3m-5 5 5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4",
  check: "m4 12 5 5L20 6",
  plus: "M12 4v16M4 12h16",
  minus: "M4 12h16",
  close: "M6 6l12 12M6 18 18 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  moon: "M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  back: "M21 12H3m7-7-7 7 7 7",
  external: "M5 19 19 5M6 5h13v13",
  down: "m5 9 7 7 7-7",
  chevron: "m9 5 7 7-7 7",
  code: "m6 7-5 5 5 5m12-10 5 5-5 5M14 4l-4 16",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  box: "m12 2 10 5v10l-10 5-10-5V7l10-5Zm0 20V12M2 7l10 5 10-5M7 4.5l10 5",
  layers: "m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  layout: "M3 3h18v18H3zM3 9h18M9 9v12",
  sliders: "M3 6h5m4 0h9M3 18h9m4 0h5M8 4h4v4H8zM12 16h4v4h-4z",
  type: "M4 8V4h16v4m-8-4v16m-4 0h8",
  tag: "M3 3h9l9 9q1 1 0 2l-7 7q-1 1-2 0l-9-9V3ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  pointer: "m10 10 11 4.5-5 1.5-1.5 5L10 10ZM5.5 5.5 3 3M10 5V2M5 10H2m4 4-2 2m10-10 2-2",
  form: "M2 5h20v14H2zM8 9v6m-2-6h4m-4 6h4m3-3h.1m3 0h.1",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10v.1",
  alert: "M11 4q1-2 2 0l9 15q1 2-1 2H3q-2 0-1-2ZM12 9v5m0 3v.1",
  zap: "m14 2-11 12h8l-1 8 11-12h-8z",
  chat: "M4 3h16q2 0 2 2v11q0 2-2 2H9l-6 4V5q0-2 1-2ZM7 8h10m-10 5h7",
  heart: "M12 21 4 13C-3 5 7-1 12 7c5-8 15-2 8 6Z",
  home: "M2 11 12 2l10 9m-18-2v12h6v-7h4v7h6V9",
  bell: "M5 11q0-8 7-8t7 8q0 4 3 6H2q3-2 3-6ZM10 21h4",
  trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
  mail: "M2 5h20v14H2zM2 5l10 8L22 5",
  calendar: "M3 5h18v16H3zM7 2v6m10-6v6M3 11h18",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21q0-7 8-7t8 7",
  play: "M6 3v18l15-9Z",
  refresh: "M3 11a9 9 0 1 1 2 7M3 4v7h7",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20",
  list: "M3 5h.2M3 12h.2M3 19h.2M8 5h13M8 12h13M8 19h13",
  terminal: "m4 6 6 6-6 6m10 0h6",
  image: "M3 3h18v18H3ZM3 18l6-6 4 4 3-3 5 5M16 8h.1",
  edit: "M3 21l5-1L21 7l-4-4L4 16l-1 5ZM13 7l4 4",
  lock: "M5 10h14v11H5zM8 10V6a4 4 0 1 1 8 0v4m-4 4v3"
}
export function icon(name, size = 20) {
  if (!paths[name]) throw Error('Unknown icon ' + name)
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}
export const sprite = '<svg xmlns="http://www.w3.org/2000/svg">\n' + Object.keys(paths).map(name =>
  icon(name).replace('<svg ', `<symbol id="${name}" `).replace('</svg>', '</symbol>')
).join('\n') + '\n</svg>\n'
