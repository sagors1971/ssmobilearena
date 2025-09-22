import BrandsCard from "@/components/BrandsCard";

export default function Home() {
  return (
    <div className="w-full h-max flex">
      {/* left */}
      <div className="w-1/3 flex flex-col mt-8 h-[40vh]">
      <BrandsCard/>
      </div>
      {/* right */}
      <div className="w-2/3 flex flex-col mt-8  h-[50vh] lg:h-[40vh]">
     
      <div className="flex w-full">
      <div className="flex w-1/2 bg-green-500">

      </div>
      <div className="flex w-1/2 bg-red-700"></div>
      </div>
      </div>
    </div>
  );
}
