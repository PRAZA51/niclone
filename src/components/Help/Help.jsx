const topics = [
  "Account settings and shopping",
  "Checkout and payment",
  "Shipping and delivery",
  "Returns and replacements",
  "Refunds",
  "Order status and issues",
];

function Help() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">
            Nike support
          </p>
          <h1 className="mt-3 text-4xl font-black text-neutral-950 sm:text-5xl">
            Getting help is easy.
          </h1>
          <p className="mt-4 text-lg leading-8 text-neutral-600">
            Sign in for faster help with recent orders, returns, refunds and
            delivery updates. You can also browse common topics below.
          </p>
          <button className="mt-8 rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white hover:bg-neutral-700">
            Sign in for order help
          </button>
        </div>

        <div>
          <h2 className="text-2xl font-black text-neutral-950">
            Browse topics
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {topics.map((topic) => (
              <article
                key={topic}
                className="border border-neutral-200 p-5 transition hover:border-neutral-950"
              >
                <h3 className="font-bold text-neutral-950">{topic}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  Find quick answers, next steps and contact options for this
                  support area.
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Help;
