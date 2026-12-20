/** Every screen shares one width, one margin and one title style. */
export function Page({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-10 pt-6 md:px-8 md:pt-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        {aside && <p className="text-base font-medium text-muted-foreground">{aside}</p>}
      </div>
      {children}
    </div>
  )
}
