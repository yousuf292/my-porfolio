/** YV brand mark: a "V" whose centre stroke drops into a "Y" stem, with a cyan full stop. */
export function Mark({ size = 36, draw = false, className = '' }: { size?: number; draw?: boolean; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" focusable="false">
      <path className={draw ? 'mark-draw' : ''} pathLength={1} d="M12 13l20 26 20-26" stroke="#F5F7FA" strokeWidth="6.5" strokeLinejoin="round" strokeLinecap="round" />
      <path className={draw ? 'mark-draw mark-draw-2' : ''} pathLength={1} d="M32 39v15" stroke="#2563EB" strokeWidth="6.5" strokeLinecap="round" />
      <circle className={draw ? 'mark-dot' : ''} cx="51" cy="52" r="4.2" fill="#06B6D4" />
    </svg>
  )
}
