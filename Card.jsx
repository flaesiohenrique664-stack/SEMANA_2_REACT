export default function Card({ title, description, children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-soft ${className}`}>
      {title && <h3 className="text-base font-bold text-slate-900">{title}</h3>}
      {description && <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>}
      {children && <div className={title || description ? "mt-4" : ""}>{children}</div>}
    </section>
  );
}