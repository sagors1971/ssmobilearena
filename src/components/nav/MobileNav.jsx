import Link from "next/link";
import React from "react";

const MobileNav = () => {
  return (
    <div className="lg:hidden absolute items-center flex justify-center top-16 left-0 w-full bg-white shadow-md z-40 p-4">
      <nav className="flex flex-col gap-3 text-sm font-medium text-gray-700">
        <Link href="/" className="hover:text-blue-500">
          Home
        </Link>
        <Link href="/smartphones" className="hover:text-blue-500">
          Smartphones
        </Link>
        <Link href="/tablets" className="hover:text-blue-500">
          Tablets
        </Link>
        <Link href="/smartwatches" className="hover:text-blue-500">
          Smartwatches
        </Link>
        <Link href="/news" className="hover:text-blue-500">
          News
        </Link>
        <Link href="/compare" className="hover:text-blue-500">
          Compare
        </Link>
        <Link href="/brands" className="hover:text-blue-500">
          Brands
        </Link>
      </nav>
    </div>
  );
};

export default MobileNav;
