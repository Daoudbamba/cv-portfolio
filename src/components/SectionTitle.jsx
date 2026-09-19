export default function SectionTitle({ number, children }) {
  return (
    <div className="mb-14">
      <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">
        {number}
      </div>
      <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-paper">{children}</h2>
    </div>
  )
}
