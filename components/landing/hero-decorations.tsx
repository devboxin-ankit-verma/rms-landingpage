import { HeroChefHat, HeroReceipt, HeroUtensils } from "@/components/icons/rms-icons";

export function HeroDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute top-[18%] left-[4%] hidden lg:block opacity-80 animate-float">
        <HeroUtensils className="h-16 w-16" />
      </div>
      <div className="absolute top-[28%] right-[6%] hidden md:block opacity-70 animate-float-delayed">
        <HeroChefHat className="h-14 w-14" />
      </div>
      <div className="absolute bottom-[22%] left-[8%] hidden md:block opacity-60 animate-float">
        <HeroReceipt className="h-12 w-12" />
      </div>
    </div>
  );
}
