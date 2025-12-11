import React from "react";
import PromoCard from "./PromoCard";
import { MdOutlineArrowForwardIos,MdOutlineArrowBackIos  } from "react-icons/md";

import heroImg from '../assets/hero_image.jpg';

const HomeSection = ({promos}) => {
  return (
    <section className="w-full bg-linear-to-b from-emerald-800/60 to-emerald-200/30 py-8">
      <div className="max-w-[1400px] mx-auto px-4">

        {/* HERO ROW */}
        <div className="relative flex justify-center gap-6 items-center mb-8">
          {/* left text */}
          <div className="col-span-12 lg:col-span-7 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Starting ₹99</h2>
            <p className="text-xl md:text-2xl mb-6 font-medium">
              Bestselling mobile accessories
            </p>

            <div className="flex gap-8 text-white/90 text-sm">
              <div>
                <div className="font-semibold">Wide</div>
                <div>Selection</div>
              </div>

              <div className="border-l border-white/40 pl-6">
                <div className="font-semibold">Top</div>
                <div>Brands</div>
              </div>
            </div>
          </div>

          {/* right hero image */}
          <div className="col-span-12 lg:col-span-5 flex justify-end">
            <img
              src={heroImg}
              alt="hero"
              className="w-full max-w-sm object-contain rounded"
            />
          </div>

          {/* left and right arrows */}
          <button className="absolute cursor-pointer left-2 top-1/2 -translate-y-1/2  p-2  hidden md:flex">
            <span className="text-xl">
                <MdOutlineArrowBackIos    fontSize={50}/>
            </span>
          </button>
          <button className="absolute cursor-pointer right-2 top-1/2 -translate-y-1/2 bg-transparent   p-2  hidden md:flex">
            <span className="text-xl">
                <MdOutlineArrowForwardIos fontSize={50}/>
            </span>
          </button>
        </div>

        {/* GRID ROW */}
        <div className="grid  lg:grid-cols-4 gap-6">
          {promos.slice(0,4).map((elem, idx) => (
            <div key={idx} className="min-h-[260px]">
              <PromoCard isSigninBox={elem.isSigninBox
              } heading={elem.title} items={elem.items} />
            </div>
          ))}   

        
        </div>

      </div>
    </section>
  );
};

export default HomeSection;
