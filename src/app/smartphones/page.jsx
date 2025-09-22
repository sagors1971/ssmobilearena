import ProductList from "@/components/ProductList";

export default function ProductsPage() {
  const products = [
    { id: 1, title: "iPhone 15", price: 999, image: "/iphone.png" },
    { id: 2, title: "Samsung S24", price: 899, image: "/s24.png" },
    { id: 3, title: "Pixel 9", price: 799, image: "/pixel.png" },
  ];

  return <ProductList products={products} />;
}
