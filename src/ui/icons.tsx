const paths = {
  home: 'M4 10.6 12 4l8 6.6V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z',
  catalog: 'M5 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM15 4h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM5 14h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM17 14a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
  profile: 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.8 20c.9-3.3 3.8-5 7.2-5s6.3 1.7 7.2 5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  check: 'M5 12.5 10 17l9-10',
  lock: 'M7 11h10a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM9 11V8a3 3 0 0 1 6 0v3',
  copy: 'M10 9h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM5 15V5a1 1 0 0 1 1-1h9',
  link: 'M14 5h5v5M19 5l-8 8M18 14v5H5V6h5',
  close: 'M7 7l10 10M17 7 7 17',
  chevron: 'M9.5 6l6 6-6 6',
  clock: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 8v4.5l3 1.8',
  spark: 'M12 4c.6 4.4 3.6 7.4 8 8-4.4.6-7.4 3.6-8 8-.6-4.4-3.6-7.4-8-8 4.4-.6 7.4-3.6 8-8z',
  terminal: 'M5 8l4 4-4 4M12 16h7',
  layers: 'M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4',
  book: 'M12 6c-2-1.5-4.5-2-8-2v14c3.500 0 6 .5 8 2 2-1.500 4.500-2 8-2V4c-3.500 0-6 .5-8 2zM12 6v14',
  send: 'M20 4 4 11l6 3 3 6z M10 14l5-5',
  pen: 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3',
  globe: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM4 12h16M12 4c-5 4.500-5 11.500 0 16M12 4c5 4.500 5 11.500 0 16',
  trophy: 'M8 4h8v6a4 4 0 0 1-8 0zM8 6H5c0 3 1.500 4.500 3.500 4.500M16 6h3c0 3-1.500 4.500-3.500 4.500M12 14v3M8.500 20h7M10 17h4v3h-4z',
  info: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 11v5M12 8v.01',
  bulb: 'M9.500 17h5M10.500 20h3M12 4a5.500 5.500 0 0 0-3.300 9.900c.6.5.8 1.100.8 1.800V17h5v-1.300c0-.7.2-1.300.8-1.800A5.500 5.500 0 0 0 12 4z',
  alert: 'M12 4.500 20.500 19h-17zM12 10v4M12 16.500v.01',
  target: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 8.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7z',
  sun: 'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.400 7 17M17 7l1.400-1.400',
  moon: 'M19 14.500A7.500 7.500 0 0 1 9.500 5 7.500 7.500 0 1 0 19 14.500z',
  auto: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 4v16M12 8h5.500M12 12h8M12 16h5.500',
  replay: 'M5 12a7 7 0 1 0 2.2-5.100M7 3.500v3.700h3.700',
} as const
export type IconName = keyof typeof paths
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg className={`ic ic-${name}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
export function Logo() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <rect width="26" height="26" rx="8" fill="var(--solid)" />
      <g fill="var(--solid-ink)"><rect x="7" y="7" width="12" height="3" rx="1.500" /><rect x="7" y="11.500" width="9" height="3" rx="1.500" opacity=".7" /><rect x="7" y="16" width="6" height="3" rx="1.500" opacity=".45" /></g>
    </svg>
  )
}
