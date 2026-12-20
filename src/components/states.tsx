import { Button } from '@/components/ui/button'

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md py-14 text-center">
      <p className="font-display text-2xl">{title}</p>
      <div className="mt-2 space-y-4 text-base text-muted-foreground">{children}</div>
    </div>
  )
}

export function LoadFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <Empty title="We couldn't load your films">
      <p>Check that the app can reach its database, then try again.</p>
      <Button onClick={onRetry}>Try again</Button>
    </Empty>
  )
}

export function Skeleton({ className }: { className: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-xl bg-muted ${className}`} />
}
