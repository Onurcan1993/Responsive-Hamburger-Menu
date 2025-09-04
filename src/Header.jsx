import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white text-black px-4 py-3 flex items-center justify-between relative">
      {/* Logo */}
      <div className="text-2xl font-bold">Logo</div>

      {/* Menü (Desktop) */}
      <ul className="hidden md:flex space-x-6">
        <li>
          <a href="#" className="hover:text-gray-500">
            Home
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-500">
            New
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-500">
            Popular
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-500">
            Trending
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-500">
            Categories
          </a>
        </li>
      </ul>

      {/* Hamburger (Mobile) */}
      <button
        className="md:hidden text-2xl focus:outline-none"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      {/* Overlay (arka plan) */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Menü (Sağdan kayan popup) */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white z-50 transform ${
          open ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden`}
      >
        {/* Kapat Butonu */}
        <button
          className="text-3xl absolute top-4 right-4"
          onClick={() => setOpen(false)}
        >
          ×
        </button>

        <ul className="flex flex-col space-y-6 p-6 mt-12">
          <li>
            <a href="#" className="hover:text-gray-500">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-gray-500">
              New
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-gray-500">
              Popular
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-gray-500">
              Trending
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-gray-500">
              Categories
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
