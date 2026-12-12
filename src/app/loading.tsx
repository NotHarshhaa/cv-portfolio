const blockClass = 'rounded-2xl bg-muted motion-safe:animate-pulse'

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading CV"
      className="mx-auto grid w-full max-w-6xl gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14"
    >
      <div className="space-y-4">
        <div className={`size-22 ${blockClass}`} />
        <div className={`h-20 ${blockClass}`} />
        <div className={`h-60 ${blockClass}`} />
      </div>
      <div className="space-y-4">
        <div className={`h-14 ${blockClass}`} />
        <div className={`h-48 ${blockClass}`} />
        <div className={`h-96 ${blockClass}`} />
      </div>
    </main>
  )
}
