import { ArrowLeftIcon, EllipsisVerticalIcon, MapPinIcon, PlusIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import NewCategoriesButton from "./components/categories/new-categories-button";
import { CategoriesButton } from "./components/categories/categories-button";
import raphAvatar from "./assets/images/raph-profile-photo.jpg";
import femaleCategory from "./assets/images/female-categories.jpg";
import raphCoverPhoto from "./assets/images/raph-cover-photo.jpg";
import { PictureGrid } from "./components/categories/picture-grid";
import Gowns from "./assets/images/gown-categories.png";
import maleCategory from "./assets/images/male-categories.png";
import MenuSquareIcon from "./components/icons/menu-sqaure-icon";
import ArrowRetweet from "./components/icons/arrow-retweet";
import StoreRetweet from "./components/icons/store-retweet";
import OrangeBadge from "./components/icons/orange-badge";
import Picture1 from "./assets/images/picture-1.jpg";
import Picture2 from "./assets/images/picture-2.png";
import Picture3 from "./assets/images/picture-3.jpg";
import Picture4 from "./assets/images/picture-4.png";
import Picture5 from "./assets/images/picture-5.png";
import Picture6 from "./assets/images/picture-6.png";
import BlueBadge from "./components/icons/blue-badge";
import tShirt from "./assets/images/t-shirt.jpg";
import AiVideoIcon from "./components/icons/ai-video";

// import "./App.css";

const categories = [
  { label: "Male", image: maleCategory },
  { label: "Female", image: femaleCategory },
  { label: "Gowns", image: Gowns },
  { label: "T-Shirts", image: tShirt },
];

const tabs = [
  {
    id: "grid",
    icon: MenuSquareIcon,
  },
  {
    id: "video",
    icon: AiVideoIcon,
  },
  {
    id: "repost",
    icon: ArrowRetweet,
  },
  {
    id: "store",
    icon: StoreRetweet,
  },
] as const;

const images = [
  Picture1,
  Picture2,
  Picture3,
  Picture4,
  Picture5,
  Picture6,
  Picture1,
  Picture2,
  Picture3,
  Picture4,
  Picture5,
  Picture6,
];

function App() {
  const [activeTab, setActiveTab] = useState(tabs.length - 1);

  return (
    <>
      <header className="relative">
        {/* Cover Photo */}
        <div className="relative">
          <ArrowLeftIcon className="size-5 text-white/80 absolute top-4 left-4 z-10 hover:text-white cursor-pointer md:hidden" />
          <img
            src={raphCoverPhoto}
            alt="Raph Cover Photo"
            className="w-full h-full max-h-78 object-cover object-center select-none"
          />
          <EllipsisVerticalIcon className="size-5 text-white/80 absolute top-4 right-4 z-10 hover:text-white cursor-pointer md:hidden" />
        </div>

        {/* Avatar + Actions Row */}
        <div className="absolute inset-x-0 top-full -translate-y-1/2 flex items-start justify-between px-4 max-w-5xl mx-auto">
          {/* Avatar */}
          <div className="relative">
            <img
              src={raphAvatar}
              alt="Profile Avatar"
              className="size-22.5 xs:size-25 sm:size-30 md:size-35 lg:size-40 rounded-full border-3 sm:border-4 border-white object-cover object-center"
            />
            {/* edit profile picture */}
            <button className="absolute bottom-1.25 sm:bottom-1 lg:bottom-2 left-2 sm:left-4 bg-white rounded-full p-0.5 outline outline-black -outline-offset-2 hover:bg-gray-100 transition-colors">
              <PlusIcon className="size-4 sm:size-5 text-gray-600" />
            </button>

            <div className="absolute bottom-0 -right-4.5 md:-right-5">
              {/* <img
              src={nextLogo}
              alt="Next.js Logo"
              className="size-10 sm:size-12 md:size-14 lg:size-16 object-cover object-center"
            /> */}

              <p className="relative bg-black font-bold rounded-[22%] size-10 sm:size-12 md:size-14 lg:size-16 text-xs md:text-lg text-center text-white px-1.5 py-0.5 flex items-center justify-center border-2 border-white cursor-pointer">
                Next
                <OrangeBadge className="size-4 sm:size-5 xl:size-6 absolute -bottom-0.5 -right-2.5 md:-right-3" />
              </p>
            </div>
          </div>

          {/* Edit Profile Button */}
          <button className="mt-15 sm:mt-22 lg:mt-26 px-4.5 py-1 rounded-full border border-gray-300 text-sm font-medium text-black hover:bg-gray-100 transition-colors">
            Edit Profile
          </button>
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-4 mt-12 xs:mt-14 sm:mt-18 md:mt-20 xl:mt-24">
        <div className="flex items-start justify-between gap-4">
          {/* Left */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h1 className="truncate text-2xl font-bold">
                Raphael Ugo Chinemeogo
              </h1>

              <BlueBadge className="size-4 shrink-0" />
            </div>

            <p className="text-sm text-neutral-500">@ugoraphael</p>
          </div>

          {/* Right */}
          <div className="flex shrink-0 gap-6 text-center">
            <div>
              <p className="text-xl font-bold leading-none">3.5M</p>
              <p className="mt-1 text-xs text-neutral-500">Followers</p>
            </div>

            <div>
              <p className="text-xl font-bold leading-none">2.3K</p>
              <p className="mt-1 text-xs text-neutral-500">Following</p>
            </div>

            <div>
              <p className="text-xl font-bold leading-none">406</p>
              <p className="mt-1 text-xs text-neutral-500">Posts</p>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-3 max-w-2xl">
          <p className="text-[15px] leading-7 text-neutral-800">
            <span className="font-semibold text-[#243A8F]">[Founder]</span> CEO
            & founder, Next Technologies
            <br />
            I Inspire lives and aim at transforming problems into
            <br />
            solutions while keeping it safe. Lets Journey ❤️
          </p>
        </div>

        {/* Location */}
        <div className="mt-2 flex items-center gap-1 text-sm text-neutral-500">
          <MapPinIcon className="size-4" />
          <span>Enugu State, Nigeria</span>
        </div>
      </div>

      <aside>
        {/* Categories */}
        <div className="flex items-center xs:justify-center gap-4 mbs-4 overflow-x-auto scrollbar-hide pb-2 px-4">
          <NewCategoriesButton />
          {categories.map((category) => (
            <CategoriesButton key={category.label} category={category} />
          ))}
        </div>
      </aside>
      <main className="max-w-5xl mx-auto">
        <hr className="border-0 h-px bg-linear-to-r from-[rgb(234,234,234)] via-[#444444] to-[#EAEAEA] mx-4" />
        <div className="relative flex my-3">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(index);
                }}
                className="relative flex flex-1 justify-center pbe-1.5"
              >
                <Icon
                  className={`size-6 transition-colors duration-300 ${
                    activeTab === index ? "text-black" : "text-[#888888]"
                  }`}
                />

                {activeTab === index && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 h-0.5 w-10 rounded-full bg-black"
                    transition={{
                      type: "spring",
                      stiffness: 450,
                      damping: 35,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        {/* Content for the active tab would go here */}
        <div className="px-2 overflow-hidden">
          <div key={tabs[activeTab].id}>
            <PictureGrid images={images} />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
// xs:h-50.25 md:h-61.5 xl:h-78
