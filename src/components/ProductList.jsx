"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import ComparePanel from "./nav/ComparePanel";


export default function ProductList({ products }) {
  const [compareList, setCompareList] = useState([]);

  const handleAddCompare = (product) => {
    if (!compareList.find((p) => p.id === product.id) && compareList.length < 3) {
      setCompareList([...compareList, product]);
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddCompare={handleAddCompare} // now valid
          />
        ))}
      </div>

      <div className="mt-8">
        <ComparePanel compareList={compareList} />
      </div>
    </>
  );
}
