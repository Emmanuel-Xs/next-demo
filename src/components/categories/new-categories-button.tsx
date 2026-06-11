import { PlusIcon } from "lucide-react";

function NewCategoriesButton() {
  return (
    <div className="flex flex-col items-center justify-center gap-1 shrink-0">
      <button className="size-16 xs:size-18 md:size-22 rounded-full border border-[#8c8c8c] text-sm font-medium text-black hover:bg-gray-100 transition-colors flex items-center justify-center overflow-hidden p-1">
        <PlusIcon className="size-6" />
      </button>
      <span className="text-xs md:text-sm font-bold text-[#2f2f2f] whitespace-nowrap">
        New
      </span>
    </div>
  );
}

export default NewCategoriesButton;
