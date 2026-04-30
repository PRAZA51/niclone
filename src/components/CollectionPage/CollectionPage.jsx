import { productCards } from "../../data/navigation";

function CollectionPage({ page }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
            {page.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-neutral-950 sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-neutral-600">
            {page.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {productCards.map((item) => (
            <article key={item.name} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 space-y-1">
                <h2 className="text-lg font-bold text-neutral-950">
                  {item.name}
                </h2>
                <p className="text-sm text-neutral-500">{item.category}</p>
                <p className="text-sm font-semibold text-neutral-900">
                  {item.price}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CollectionPage;
