import BrandsCard from "@/components/BrandsCard";
import LatestPhones from "@/components/LatestPhones";
import ReviewSection from "@/components/ReviewSection";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full xl:px-64 lg:px-36 md:px-6 sm:px-4 min-h-screen bg-red-500">
      <div className="flex mt-8 h-max">
        {/* left */}
        <BrandsCard />
        {/* right */}
        <ReviewSection />
      </div>
      {/* Latest Phone */}
      <div className="flex justify-start  w-full h-8  my-6 gap-2">
        <div className="w-2/6 flex items-center border-l-6 border-l-gray-600 px-6 py-3 h-full bg-gray-400">
          Latest Phones
        </div>

        <div className="flex flex-2 bg-gray-400">
          <div className="flex justify-between items-center border-l-6 border-l-gray-600 px-6 py-3 h-full bg-gray-400">
            latest Rumours
          </div>
          <div className="flex flex-2 items-center justify-end px-6"><Link href="" className="block hover:underline">See All Rumours</Link></div>
        </div>
      </div>
      <div className="flex my-3 h-[75vh] hidden">
        {/* left */}
        <LatestPhones />
      </div>

      {/* in store Phone */}
      <div className="flex justify-start  w-full h-8  mt-6 gap-2">
        <div className="w-2/6 flex items-center border-l-6 border-l-gray-600 px-6 py-3 h-full bg-gray-400">
          In Store Now
        </div>

        <div className="flex flex-2 bg-gray-400">
          <div className="flex justify-between items-center border-l-6 border-l-gray-600 px-6 py-3 h-full bg-gray-400">
            latest News
          </div>
          <div className="flex flex-2 items-center justify-end px-6"><Link href="" className="block hover:underline">See All News</Link></div>
        </div>
      </div>
      <div className="flex my-3 h-[75vh]">
        {/* left */}
        <LatestPhones />
      </div>
    </div>
  );
}
