import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <h2 className="text-xl font-black">Nike</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-neutral-400">
            Performance footwear, apparel and equipment for athletes at every
            level. Built for movement, styled for every day.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
            Support
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>
              <Link to="/help" className="hover:text-white">
                Help
              </Link>
            </li>
            <li>Order status</li>
            <li>Returns</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
            Legal
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>All rights reserved</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
