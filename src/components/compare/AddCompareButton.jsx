// "use client";
// import { useState } from "react";
// import { addToCompare } from "@/lib/compareActions";

// export default function AddCompareButton({ product, onAdded }) {
//   const [added, setAdded] = useState(false);

//   const handleClick = async () => {
//     if (added) return;
//     await addToCompare(product);
//     setAdded(true);
//     if (onAdded) onAdded(product);
//   };

//   return (
//     <button
//       onClick={handleClick}
//       disabled={added}
//       className={`px-3 py-1.5 w-full rounded ${added ? "bg-gray-300" : "bg-blue-600 text-white"}`}
//     >
//       {added ? "Added" : "Add to Compare"}
//     </button>
//   );
// }
