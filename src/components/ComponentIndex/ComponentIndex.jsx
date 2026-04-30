import { Link } from "react-router-dom";

function ComponentIndex({ routes }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">
        Project routes
      </p>
      <h1 className="mt-3 text-4xl font-black text-neutral-950">
        All component pages
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-neutral-600">
        Every routed component in the project is listed here so you can open and
        review each page directly in the browser.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {routes.map((route) => (
          <Link
            key={route.path}
            to={`/${route.path}`}
            className="border border-neutral-200 p-4 transition hover:border-neutral-950 hover:bg-neutral-50"
          >
            <span className="block text-sm font-bold text-neutral-950">
              {route.title}
            </span>
            <span className="mt-1 block break-words text-xs text-neutral-500">
              /{route.path}
            </span>
            <span className="mt-2 block break-words text-xs text-neutral-400">
              {route.source}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ComponentIndex;
