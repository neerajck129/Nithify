export default function Section({ title, children, scroll }) {
  return (
    <section className="mt-8">
      <h3 className="text-xl md:text-2xl font-bold mb-3">{title}</h3>
      {scroll ? <div className="flex gap-3 md:gap-4 overflow-x-auto no-bar -mx-4 px-4 md:mx-0 md:px-0 pb-1">{children}</div> : children}
    </section>)
}
