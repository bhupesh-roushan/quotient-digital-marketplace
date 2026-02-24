import { HeroParallaxDemo } from "@/components/accertainity/CanvasRevealEffect";
import { GlareCardDemo } from "@/components/accertainity/GalrehomeCardFooter";
import { HoverBorderGradientDemo } from "@/components/accertainity/sellingbutton";
import { FlipWordsDemo } from "@/components/auth/texteffect";
import BuyerSell from "@/components/buyer/common/buyer-shell";
import { BackgroundLines } from "@/components/ui/background-lines";

import Link from "next/link";

export default function Home() {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  return (
    <BuyerSell>
      {/* HERO */}
      <BackgroundLines className="relative flex items-center justify-center w-full min-h-screen bg-black text-white overflow-hidden px-6 lg:px-[8vw] ">
        {/* Floating Background Logos */}
        <div className="pointer-events-none absolute inset-0 z-10 ">
          <img
            src="./logowhite.svg"
            alt=""
            className="p-5 w-32 sm:w-40 lg:w-48   "
          />

          <img
            src="./logo.svg"
            alt="logo"
            className="hidden md:block absolute w-40 lg:w-48 top-48 right-10 lg:right-45 opacity-60"
          />

          <img
            src="./logo.svg"
            alt="logo"
            className="absolute w-36 md:w-44 top-28 left-[-10vw] md:left-[3vw] opacity-60"
          />

          <img
            src="./logo.svg"
            alt="logo"
            className="hidden sm:block absolute w-32 md:w-36 right-[-4vw] md:right-[6vw] opacity-60"
          />

          <img
            src="./logo.svg"
            alt="logo"
            className="absolute w-40 md:w-44 top-[60%] right-[-14vw] sm:-right-16 lg:-right-12 opacity-60"
          />

          <img
            src="./logo.svg"
            alt="logo"
            className="absolute w-44 md:w-56 top-[82%] -left-8 sm:left-12 md:-left-24 lg:-left-12 opacity-60"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-3xl text-center flex flex-col items-center gap-6 ">
          <FlipWordsDemo words={["better", "cute", "beautiful", "modern"]} />

          <p className="text-sm lg:text-lg max-w-md lg:max-w-3xl text-neutral-300">
            Anyone can earn their first rupee online. Start with what you
            already know, test what works, refine it, and get paid. It&apos;s
            simpler than you think.
          </p>

          <div className="mt-4 w-full max-w-[384px] flex justify-center">
            <Link href="/dashboard/products" className="cursor-pointer">
              <HoverBorderGradientDemo text="Start Selling" />
            </Link>
          </div>
        </div>
      </BackgroundLines>

      {/* Footer */}
      <footer className="bg-black py-24 px-10">
        <div className="sm:flex flex-row h-20 w-full items-center justify-evenly m-10 hidden ">
          <GlareCardDemo text="Hello 1" />
        </div>
        <div className="p-5 hidden sm:block">
          <HeroParallaxDemo />
        </div>
        <div className="m-2 sm:flex items-center justify-center text-white border-none hidden ">
          <p>All Rights reserved @{currentYear} © Bhupesh Roushan </p>
        </div>
      </footer>
    </BuyerSell>
  );
}
