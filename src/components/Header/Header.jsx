// import { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { navSections } from "../../data/navigation";

// function Header() {
//   const [openMenu, setOpenMenu] = useState(null);

//   return (
//     <header className="sticky top-0 z-50 bg-white shadow-sm">
//       <div className="bg-neutral-100">
//         <div className="mx-auto flex max-w-7xl items-center justify-end gap-4 px-5 py-2 text-xs font-semibold text-neutral-700 sm:px-8">
//           <NavLink to="/help" className="hover:text-neutral-950">
//             Help
//           </NavLink>
//           <span className="text-neutral-300">|</span>
//           <NavLink to="/all-pages" className="hover:text-neutral-950">
//             All Pages
//           </NavLink>
//           <span className="text-neutral-300">|</span>
//           <NavLink to="/signup" className="hover:text-neutral-950">
//             Join Us
//           </NavLink>
//           <span className="text-neutral-300">|</span>
//           <NavLink to="/login" className="hover:text-neutral-950">
//             Sign In
//           </NavLink>
//         </div>
//       </div>

//       <div
//         className="relative"
//         onMouseLeave={() => setOpenMenu(null)}
//       >
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
//           <Link to="/" className="flex items-center gap-3" aria-label="Nike home">
//             <img
//               src="/temp/Thinkart Light cut.png"
//               alt="Nike"
//               className="h-9 w-auto"
//             />
//           </Link>

//           <nav className="hidden items-center gap-8 text-sm font-bold lg:flex">
//             {navSections.map((section) =>
//               section.to ? (
//                 <NavLink
//                   key={section.label}
//                   to={section.to}
//                   className="py-3 text-neutral-900 hover:text-neutral-500"
//                 >
//                   {section.label}
//                 </NavLink>
//               ) : (
//                 <button
//                   key={section.label}
//                   type="button"
//                   onMouseEnter={() => setOpenMenu(section.label)}
//                   className="py-3 text-neutral-900 hover:text-neutral-500"
//                 >
//                   {section.label}
//                 </button>
//               ),
//             )}
//           </nav>

//           <div className="hidden min-w-52 rounded-full bg-neutral-100 px-5 py-2 text-sm text-neutral-500 sm:block">
//             Search  styles  sports  gear
//           </div>
//         </div>

//         {navSections
//           .filter((section) => section.columns)
//           .map((section) => (
//             <div
//               key={section.label}
//               onMouseEnter={() => setOpenMenu(section.label)}
//               className={`absolute left-0 right-0 top-full bg-white shadow-xl transition ${
//                 openMenu === section.label
//                   ? "visible opacity-100"
//                   : "invisible opacity-0"
//               }`}
//             >
//               <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-8 py-8 md:grid-cols-4">
//                 {section.columns.map((column) => (
//                   <div key={column.heading}>
//                     <h2 className="mb-4 text-sm font-bold text-neutral-950">
//                       {column.heading}
//                     </h2>
//                     <ul className="space-y-3 text-sm text-neutral-500">
//                       {column.links.map(([label, to]) => (
//                         <li key={`${label}-${to}`}>
//                           <NavLink
//                             to={to}
//                             className="hover:text-neutral-950"
//                             onClick={() => setOpenMenu(null)}
//                           >
//                             {label}
//                           </NavLink>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//       </div>

//       <div className="bg-neutral-950 px-5 py-3 text-center text-sm font-medium text-white">
//         Free delivery in 2-4 days. Easy returns and size exchanges.
//         <NavLink to="/new-arrivals" className="ml-2 underline underline-offset-4">
//           Shop now
//         </NavLink>
//       </div>
//     </header>
//   );
// }

// export default Header;


import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navSections } from "../../data/navigation";

function Header() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* 🔝 Top bar */}
      <div className="bg-neutral-100">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-4 px-5 py-2 text-xs font-semibold text-neutral-700 sm:px-8">
          <NavLink to="/help" className="hover:text-black hover:bg-white">Help</NavLink>
          <span className="text-neutral-300">|</span>
          <NavLink to="/all-pages" className="hover:text-black hover:bg-white">All Pages</NavLink>
          <span className="text-neutral-300">|</span>
          <NavLink to="/signup" className="hover:text-black hover:bg-white">Join Us</NavLink>
          <span className="text-neutral-300">|</span>
          <NavLink to="/login" className="hover:text-black hover:bg-white">Sign In</NavLink>
        </div>
      </div>

      {/* 🔽 Main header */}
      <div
        className="relative"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/temp/Thinkart Light cut.png"
              alt="Thinkart"
              className="h-9 w-auto"
            />
          </Link>

          {/* Nav */}
          <nav className="hidden items-center gap-8 text-sm font-bold lg:flex">
            {navSections.map((section) =>
              section.to ? (
                <NavLink
                  key={section.label}
                  to={section.to}
                  className={({ isActive }) =>
                    `py-3 transition ${
                      isActive
                        ? "text-black"
                        : "text-neutral-900 hover:text-neutral-500"
                    }`
                  }
                >
                  {section.label}
                </NavLink>
              ) : (
                <button
                  key={section.label}
                  type="button"
                  onMouseEnter={() => setOpenMenu(section.label)}
                  className={`py-3 transition ${
                    openMenu === section.label
                      ? "text-black"
                      : "text-neutral-900 hover:text-neutral-500"
                  }`}
                >
                  {section.label}
                </button>
              )
            )}
          </nav>

          {/* Search */}
          <div className="hidden min-w-220px rounded-full bg-neutral-100 px-5 py-2 text-sm text-neutral-500 sm:block hover:bg-neutral-200 transition cursor-pointer">
            Search styles, sports, gear
          </div>
        </div>

        {/* 🔥 Mega Menu */}
        {navSections
  .filter((section) => section.columns)
  .map((section) => (
    <div
      key={section.label}
      onMouseEnter={() => setOpenMenu(section.label)}
      onMouseLeave={() => setOpenMenu(null)}
      className="relative"
    >
      <div
        className={`absolute left-0 right-0 top-full pt-2 z-40 transition-all duration-300 ${
          openMenu === section.label
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 bg-white px-10 py-10 shadow-xl md:grid-cols-4">
          
          {section.columns.map((column) => (
            <div key={column.heading}>
              
              <h2 className="mb-4 text-sm font-semibold text-neutral-900">
                {column.heading}
              </h2>

              <ul className="space-y-3 text-sm text-neutral-500">
                {column.links.map(([label, to]) => (
                  <li key={`${label}-${to}`}>
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        `block transition ${
                          isActive
                            ? "text-black font-medium"
                            : "hover:text-black"
                        }`
                      }
                      onClick={() => setOpenMenu(null)}
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>
      </div>
    </div>
  ))}
       
      </div>
      

      {/* 🚚 Bottom banner */}
      <div className="bg-neutral-950 px-5 py-3 text-center text-sm font-medium text-white">
        Free delivery in 3-7 days. Easy returns and size exchanges.
        <NavLink
          to="/new-arrivals"
          className="ml-2 underline underline-offset-4 hover:text-gray-300 hover:bg-neutral-950"
        >
          Shop now
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
