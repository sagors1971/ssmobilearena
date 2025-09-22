import AddCompareButton from "./compare/AddCompareButton";


export default function ProductCard({ product, onAddCompare }) {
  return (
    <div className="border rounded-xl shadow-sm p-4 flex flex-col items-center gap-2">
      <img
        src={product.image}
        alt={product.title}
        className="w-28 h-28 object-contain"
      />
      <h3 className="text-sm font-semibold text-center">{product.title}</h3>
      <p className="text-gray-700 font-medium">${product.price}</p>

      {/* Client button */}
      <AddCompareButton product={product} onAddCompare={onAddCompare} />
    </div>
  );
}
