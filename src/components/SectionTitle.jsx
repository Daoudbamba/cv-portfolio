export default function SectionTitle({ children }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-3xl font-bold text-slate-100 shrink-0">{children}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-slate-700 to-transparent" />
    </div>
  )
}
