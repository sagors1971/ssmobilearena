import Image from "next/image";
import { Clock, MessageCircle } from "lucide-react";
import Link from "next/link";

const ReviewSection = () => {
  return (
    <div className="w-2/3 pl-3 gap-2 h-full flex">
      {/* Left Section */}
      <div className="w-1/2">
        <Link href="/reviews/samsung-galaxy-s25-ultra" className="block h-full">
          <div className="relative w-full h-full overflow-hidden shadow-lg cursor-pointer">
            <Image
              src="/001.jpg"
              alt="Samsung Galaxy S25 Ultra"
              fill
              className="object-cover"
            />

            {/* Top Overlay */}
            <div className="absolute top-0 left-0 w-full flex justify-between px-4 py-2 bg-black/40 text-white text-sm">
              <div className="flex items-center gap-2">
                <Clock size={16} /> <span>16 hours ago</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle size={16} /> <span>16</span>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="absolute bottom-0 left-0 w-full bg-black/50 px-4 py-3 text-white">
              <h2 className="text-lg font-semibold">Samsung Galaxy S25 Ultra</h2>
              <p className="text-sm line-clamp-2">
                A quick review of the latest Samsung flagship with powerful specs
                and sleek design.
              </p>
            </div>
          </div>
        </Link>
      </div>

      {/* Right Section */}
      <div className="w-1/2 flex flex-col gap-2">
        {/* Card 1 */}
        <Link href="/reviews/iphone-16-pro-max" className="block flex-1">
          <div className="relative w-full h-full overflow-hidden shadow-md cursor-pointer">
            <Image
              src="/001.jpg"
              alt="iPhone 16 Pro Max"
              fill
              className="object-cover"
            />

            {/* Top Overlay */}
            <div className="absolute top-0 left-0 w-full flex justify-between px-4 py-2 bg-black/40 text-white text-xs">
              <div className="flex items-center gap-1">
                <Clock size={14} /> <span>8 hours ago</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle size={14} /> <span>12</span>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="absolute bottom-0 left-0 w-full bg-black/50 px-3 py-2 text-white">
              <h3 className="text-md font-semibold">iPhone 16 Pro Max</h3>
              <p className="text-xs line-clamp-1">
                Apple’s newest powerhouse with A19 chip and titanium frame.
              </p>
            </div>
          </div>
        </Link>

        {/* Card 2 */}
        <Link href="/reviews/google-pixel-9-pro" className="block flex-1">
          <div className="relative w-full h-full overflow-hidden shadow-md cursor-pointer">
            <Image
              src="/001.jpg"
              alt="Google Pixel 9 Pro"
              fill
              className="object-cover"
            />

            {/* Top Overlay */}
            <div className="absolute top-0 left-0 w-full flex justify-between px-4 py-2 bg-black/40 text-white text-xs">
              <div className="flex items-center gap-1">
                <Clock size={14} /> <span>5 hours ago</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle size={14} /> <span>9</span>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="absolute bottom-0 left-0 w-full bg-black/50 px-3 py-2 text-white">
              <h3 className="text-md font-semibold">Google Pixel 9 Pro</h3>
              <p className="text-xs line-clamp-1">
                A stunning device with the best AI-powered camera yet.
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ReviewSection;
