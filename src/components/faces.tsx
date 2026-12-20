import { cn } from '@/lib/utils'
import type { RatingValue } from '@/types'

interface FaceProps {
  skin: string
  hair: string
  /** A verdict opens the eye. Without one, the face stays sealed. */
  verdict?: RatingValue | null
  mirrored?: boolean
  className?: string
}

/** One cut-paper profile, looking right. Decorative: the words beside it carry the meaning. */
function Face({ skin, hair, verdict, mirrored, className }: FaceProps) {
  const mouth = verdict === 'up' ? 'M82 108Q90 120 103 110' : verdict === 'down' ? 'M82 118Q90 106 101 112' : 'M84 113L101 110'
  return (
    <svg viewBox="0 0 120 178" aria-hidden="true" className={cn('block h-full w-auto', mirrored && '-scale-x-100', className)}>
      <path d="M0 0H92C104 40 98 62 118 92L102 100C104 116 100 126 84 128C70 132 66 148 69 166L0 178Z" fill={skin} />
      <path d="M0 0H92C96 22 84 36 60 34C40 34 34 60 30 96L0 120Z" fill={hair} />
      {verdict ? (
        <g className="eye-open">
          <path d="M62 72Q78 56 94 71Q78 86 62 72Z" fill="#fff" />
          <circle cx="82" cy="71" r="6.5" fill="var(--stage-ink)" />
        </g>
      ) : (
        <path d="M64 70Q78 82 92 71" fill="none" stroke="var(--stage-ink)" strokeWidth="6" strokeLinecap="round" />
      )}
      <path d={mouth} fill="none" stroke="var(--stage-ink)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

interface FacesProps {
  one?: RatingValue | null
  two?: RatingValue | null
  children?: React.ReactNode
  className?: string
}

/** Two people facing one film. Their eyes open together, and only when both verdicts are in. */
export function Faces({ one, two, children, className }: FacesProps) {
  const open = Boolean(one && two)
  const apart = open && one !== two
  return (
    <div className={cn('relative flex h-44 items-stretch justify-between', className)} data-open={open}>
      <div className={cn('transition-transform duration-500', apart && '-rotate-6 -translate-x-2')}>
        <Face skin="var(--person-one)" hair="var(--stage-ink)" verdict={open ? one : null} />
      </div>
      {children && <div className="absolute inset-0 flex items-center justify-center">{children}</div>}
      <div className={cn('transition-transform duration-500', apart && 'rotate-6 translate-x-2')}>
        <Face skin="var(--person-two)" hair="var(--plum)" verdict={open ? two : null} mirrored />
      </div>
    </div>
  )
}
