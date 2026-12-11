const variants = {
  success: {
    container: "border-emerald-200 bg-emerald-50 text-emerald-800",
    title: "Sucesso",
  },
  error: {
    container: "border-red-200 bg-red-50 text-red-800",
    title: "Erro",
  },
  warning: {
    container: "border-amber-200 bg-amber-50 text-amber-900",
    title: "Atenção",
  },
};

export default function Alert({ variant = "success", title, children }) {
  const style = variants[variant] ?? variants.success;

  return (
    <div role="alert" className={`rounded-xl border p-4 ${style.container}`}>
      <p className="text-sm font-bold">{title ?? style.title}</p>
      <p className="mt-1 text-sm leading-6">{children}</p>
    </div>
  );
}