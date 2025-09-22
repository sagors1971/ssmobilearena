import React from 'react'
import { ListPlus, Megaphone, Search, Smartphone } from "lucide-react";
import Link from "next/link";
const BrandsCard = () => {
  return (
    <div className="w-full overflow-hidden bg-gray-50">
        <Link href="" className="group  text-md font-semibold">
          <div className="flex items-center justify-center bg-gray-400 w-full h-12 group-hover:bg-amber-700 transition">
            <div className="flex  relative gap-1 text-white">
              <Smartphone />
              <div className="absolute top-1 left-2 bg-gray-400 rounded-full w-4 h-4 group-hover:bg-amber-700 transition">
                {" "}
                <Search className="w-full h-full" />
              </div>
              <div className="transition uppercase">Mobile Finder</div>
            </div>
          </div>
        </Link>
        <div className="bg-gray-100">
          <div className="w-full">
            <ul className="grid grid-cols-3">
              {[
                "Samsung",
                "Oppo",
                "Vivo",
                "Realme",
                "Xiaomi",
                "iPhone",
                "Iqoo",
                "Nokia",
                "OnePlus",
                "Realme",
                "Xiaomi",
                "iPhone",
                "Iqoo",
                "Nokia",
                "OnePlus",
                "Realme",
                "Xiaomi",
                "iPhone",
                "Iqoo",
                "Nokia",
                "OnePlus",
              ].map((brand, i) => (
                <li
                  key={i}
                  className="border-r border-gray-300 h-10 text-center border-b"
                >
                  <Link
                    href=""
                    className="hover:bg-amber-700 transition h-full w-full flex items-center justify-center text-sm font-semibold uppercase tracking-wide hover:text-white"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex w-full h-12 bg-gray-400">
          <div className="flex items-center justify-center w-1/2 border-r border-r-gray-300 hover:bg-amber-700 h-full">
            <Link
              href=""
              className="flex items-center justify-center gap-1 text-white uppercase"
            >
              <ListPlus />
              ALL BRANDS
            </Link>
          </div>
          <div className="flex items-center justify-center w-1/2 border-r border-r-gray-300 hover:bg-amber-700 h-full">
            <Link
              href=""
              className="flex items-center justify-center gap-1 text-white uppercase"
            >
              <Megaphone />
              ALL RUMORS
            </Link>
          </div>
        </div>
      </div>
  )
}

export default BrandsCard
