import { Link } from "react-router-dom";
import { productCards } from "../../data/navigation";

function Body() {
  return (
    <>
      <section className="bg-neutral-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-neutral-300">
              Nike performance edit
            </p>
            <h1 className="mt-4 text-5xl font-black leading-none sm:text-7xl">
              Move fast. Stay ready.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300">
              Discover responsive running shoes, sweat-ready training layers and
              everyday icons built to carry you from workout to weekend.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/new-arrivals"
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-950 hover:bg-neutral-200"
              >
                Shop New Arrivals
              </Link>
              <Link
                to="/running"
                className="rounded-full border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-neutral-950"
              >
                Explore Running
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <img
              src="/content/P1.jpg"
              alt="Nike running shoe"
              className="h-80 w-full object-cover sm:h-28rem"
            />
            <img
              src="/content/ME 24.jpg"
              alt="Nike sport style"
              className="h-80 w-full object-cover sm:mt-12 sm:h-28rem"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">
              Featured
            </p>
            <h2 className="mt-2 text-3xl font-black text-neutral-950">
              Trending now
            </h2>
          </div>
          <Link
            to="/top-picks"
            className="text-sm font-bold underline underline-offset-4"
          >
            View all picks
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {productCards.map((item) => (
            <article key={item.name}>
              <div className="aspect-4/5 overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-lg font-bold">{item.name}</h3>
              <p className="text-sm text-neutral-500">{item.category}</p>
              <p className="mt-1 text-sm font-semibold">{item.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-neutral-100">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-3">
          {[
            ["Run", "Responsive cushioning and breathable comfort for every pace."],
            ["Train", "Stable support for gym sessions, circuits and heavy reps."],
            ["Live", "Everyday icons that look sharp long after the workout ends."],
          ].map(([title, copy]) => (
            <div key={title} className="bg-white p-6">
              <h3 className="text-2xl font-black">{title}</h3>
              <p className="mt-3 text-neutral-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Body;
