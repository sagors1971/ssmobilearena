import Image from "next/image";

const LatestPhoneCard = () => {
  const phones = [
    { id: 1, name: "Samsung Galaxy S25 Ultra", price: "$1299", image: "/001.jpg" },
    { id: 2, name: "iPhone 16 Pro Max", price: "$1399", image: "/001.jpg" },
    { id: 3, name: "Google Pixel 9 Pro", price: "$999", image: "/001.jpg" },
    { id: 4, name: "OnePlus 13 Pro", price: "$899", image: "/001.jpg" },
    { id: 5, name: "Xiaomi Mi 15 Ultra", price: "$799", image: "/001.jpg" },
    { id: 6, name: "Sony Xperia Z7", price: "$899", image: "/001.jpg" },
    { id: 7, name: "Huawei Mate 70 Pro", price: "$1099", image: "/001.jpg" },
    { id: 8, name: "Oppo Find X8", price: "$849", image: "/001.jpg" },
    { id: 9, name: "Vivo X100 Ultra", price: "$799", image: "/001.jpg" },
    // { id: 10, name: "Realme GT 7 Pro", price: "$699", image: "/001.jpg" },
    // { id: 11, name: "Asus ROG Phone 9", price: "$1199", image: "/001.jpg" },
    // { id: 12, name: "Motorola Edge 50 Ultra", price: "$899", image: "/001.jpg" },
  ];

  return (
    <div className="w-full h-full overflow-y-auto [&::-webkit-scrollbar]:w-2 
  [&::-webkit-scrollbar-track]:bg-gray-100 
  [&::-webkit-scrollbar-thumb]:bg-gray-400 
  [&::-webkit-scrollbar-thumb:hover]:bg-gray-600 p-2">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {phones.map((phone) => (
          <div
            key={phone.id}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
          >
            {/* Image */}
            <div className="relative w-full h-40">
              <Image
                src={phone.image}
                alt={phone.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-2 space-y-1 text-sm md:text-md">
              <h3 className="font-semibold line-clamp-2">{phone.name}</h3>
              <p className="text-green-600">{phone.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestPhoneCard;
