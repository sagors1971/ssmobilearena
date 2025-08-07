"use client";

import { useState } from "react";
import { User, Scale, Home, Menu, Grid, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import MobileNav from "./MobileNav";
import DesktopNav from "./DesktopNav";

export default function Navbar() {
  // activePanel: null, 'user' or 'compare'
  const [activePanel, setActivePanel] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleUserPanel = () => {
    setActivePanel(activePanel === "user" ? null : "user");
  };

  const toggleComparePanel = () => {
    setActivePanel(activePanel === "compare" ? null : "compare");
  };

  return (
    <div className="shadow-md relative  xl:px-64 lg:px-36 ">
      {/* Top Navbar */}
      <div className="flex items-center justify-between px-4 py-3 gap-8 bg-gray-100 lg:px-6 lg:py-4">
        <div className="md:w-1/3">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl lg:text-2xl font-bold text-blue-600"
          >
            SSMobileArena
          </Link>
        </div>
        {/* Desktop Search + Icons */}
        <div className="hidden lg:flex items-center gap-4 md:w-2/3">
          <div className="flex relative justify-center items-center flex-1">
            <Input
              type="text"
              placeholder="Search phones..."
              className="border rounded-md px-3 py-2 text-sm"
            />
            <Search className="absolute right-1.5 w-6 h-6 bg-white" />
          </div>

          <button
            onClick={toggleUserPanel}
            className="text-gray-700 hover:text-blue-500"
            aria-label="Toggle User Panel"
          >
            <User className="w-6 h-6" />
          </button>
          <button
            onClick={toggleComparePanel}
            className="text-gray-700 hover:text-blue-500"
            aria-label="Toggle Compare Panel"
          >
            <Scale className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Search + Hamburger + Icons */}
        <div className="flex items-center gap-3 lg:hidden w-full">
          <div className="flex relative justify-center items-center flex-1 w-1/2">
            <Input
              type="text"
              placeholder="Search phones..."
              className="border rounded-md px-3 py-2 text-sm"
            />
            <Search className="absolute right-1.5 w-6 h-6 cursor-pointer bg-white hover:text-blue-500" />
          </div>
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Toggle Mobile Menu" className="cursor-pointer"
          >
            <Menu className="w-6 h-6 text-gray-700 hover:text-blue-500" />
          </button>
        </div>
      </div>

      {/* Desktop Bottom Navbar Links */}
      <DesktopNav/>

      {activePanel === "user" && (
        <div className="absolute z-50 p-4 bg-white shadow-xl rounded-xl w-60 right-4 top-16 lg:block hidden">
          {/* Desktop user panel */}
          <p className="text-sm font-semibold mb-2">User Panel</p>
          <Link
            href="/login"
            className="block text-sm text-blue-600 hover:underline"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="block text-sm text-blue-600 hover:underline mt-1"
          >
            Register
          </Link>
        </div>
      )}

      {activePanel === "user" && (
        <div className="fixed bottom-16 right-0 -translate-x-1 z-50 p-4 bg-white shadow-xl rounded-xl w-[50%] lg:hidden">
          {/* Mobile user panel */}
          <p className="text-sm font-semibold mb-2">User Panel</p>
          <Link
            href="/login"
            className="block text-sm text-blue-600 hover:underline"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="block text-sm text-blue-600 hover:underline mt-1"
          >
            Register
          </Link>
        </div>
      )}

      {activePanel === "compare" && (
        <div className="absolute z-50 p-4 bg-white shadow-xl rounded-xl w-72 right-4 top-16 lg:block hidden">
          {/* Desktop compare panel */}
          <p className="text-sm font-semibold mb-2">Compare Panel</p>
          <p className="text-sm text-gray-600">Add devices to compare...</p>
        </div>
      )}

      {activePanel === "compare" && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 p-4 bg-white shadow-xl rounded-xl w-[90%] lg:hidden">
          {/* Mobile compare panel */}
          <p className="text-sm font-semibold mb-2">Compare Panel</p>
          <p className="text-sm text-gray-600">Add devices to compare...</p>
        </div>
      )}

      {/* Mobile Menu Drawer (No search input inside) */}
      {showMobileMenu && <MobileNav />}

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-white border-t shadow z-50">
        <div className="flex justify-around items-center py-2 text-xs text-gray-700">
          <Link href="/" className="flex flex-col items-center">
            <Home className="w-6 h-6" />
            <span>Home</span>
          </Link>
          <Link href="/categories" className="flex flex-col items-center">
            <Grid className="w-6 h-6" />
            <span>Category</span>
          </Link>
          <button
            onClick={toggleComparePanel}
            className="flex flex-col items-center"
          >
            <Scale className="w-6 h-6" />
            <span>Compare</span>
          </button>
          <button
            onClick={toggleUserPanel}
            className="flex flex-col items-center"
          >
            <User className="w-6 h-6" />
            <span>Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
