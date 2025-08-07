"use client";

export default function ComparePanel({ isMobile = false }, ) {
  const baseClasses =
    "z-50 p-4 bg-white shadow-xl rounded-xl";
  const positionClasses = isMobile
    ? "fixed bottom-16 left-1/2 -translate-x-1/2 w-[90%]"
    : "absolute right-4 top-16 w-72";
  const visibility = isMobile ? "lg:hidden" : "lg:block hidden";


    const [activePanel, setActivePanel] = useState<"user" | "compare" | null>(null);

  return (
    <div className={`${baseClasses} ${positionClasses} ${visibility}`}>
      <p className="text-sm font-semibold mb-2">Compare Panel</p>
      <p className="text-sm text-gray-600">Add devices to compare...</p>
    </div>
  );
}
