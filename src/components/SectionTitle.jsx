export default function SectionTitle({ number, children, id }) {
  return (
    <div className="mb-14">
      <div className="eyebrow mb-4 flex items-center gap-3">
        {number}
        <span className="w-10 h-px bg-accent/50" aria-hidden="true" />
      </div>
      <h2 id={id} className="font-serif text-4xl sm:text-5xl font-semibold text-paper leading-tight">
        {children}
      </h2>
    </div>
  )
}
