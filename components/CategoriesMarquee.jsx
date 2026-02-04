import { categories } from "@/assets/assets";

const CategoriesMarquee = () => {
  return (
    <div className="overflow-hidden w-full relative max-w-7xl mx-auto select-none group sm:my-20">
      {/* Left Fade */}
      <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-linear-to-r from-white to-transparent dark:from-background" />

      {/* Track */}
      <div className="flex min-w-[200%] animate-[marqueeScroll_10s_linear_infinite] sm:animate-[marqueeScroll_40s_linear_infinite] group-hover:[animation-play-state:paused] gap-4">
        {[...categories, ...categories, ...categories, ...categories].map(
          (company, index) => (
            <button
              key={index}
              className="
                px-5 py-2 rounded-lg text-xs sm:text-sm
                bg-slate-100 text-slate-500
                hover:bg-slate-600 hover:text-white
                dark:bg-muted dark:text-muted-foreground
                dark:hover:bg-primary dark:hover:text-primary-foreground
                active:scale-95 transition-all duration-300
              "
            >
              {company}
            </button>
          ),
        )}
      </div>

      {/* Right Fade */}
      <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-linear-to-l from-white to-transparent dark:from-background" />
    </div>
  );
};

export default CategoriesMarquee;
