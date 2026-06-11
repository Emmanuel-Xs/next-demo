export const CategoriesButton = ({
  category,
}: {
  category: { label: string; image: string };
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-1 shrink-0">
      <button className="size-16 xs:size-18 md:size-22 rounded-full border border-[#acacac] text-sm font-medium text-black hover:bg-gray-100 transition-colors flex items-center justify-center overflow-hidden p-1">
        <img
          src={category.image}
          alt={`${category.label} Category`}
          className="rounded-full w-full h-full object-cover object-center"
        />
      </button>
      <span className="text-xs md:text-sm font-bold text-[#2f2f2f] whitespace-nowrap">
        {category.label}
      </span>
    </div>
  );
};
