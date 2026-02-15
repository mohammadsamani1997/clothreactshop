const categories = ["لباس زنانه", "لباس مردانه", "اکسسوری", "پوشاک روزمره"];

export function CategoryTeasers() {
  return (
    <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
      <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">
        دسته‌بندی‌ها
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {categories.map((category) => (
          <div
            key={category}
            className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-center text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
          >
            {category}
          </div>
        ))}
      </div>
    </section>
  );
}
