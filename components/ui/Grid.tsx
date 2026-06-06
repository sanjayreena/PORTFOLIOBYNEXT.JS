import React from "react";
import Box from "@/components/ui/Box";

const Grid = () => {
  return (
    <div className="container mx-auto h-[90vh] flex flex-col items-start justify-center gap-10 w-full ">
      <div className="h-[40vh] flex items-start justify-center gap-20 mt-300 md:mt-0 text-center px-6 w-full">
        <div className="  flex flex-col items-center space-y-6">
          {/* Small Heading */}
          <h2 className="text-indigo-600 font-semibold tracking-[4px] uppercase">
            Services
          </h2>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            What Do I <span className="text-indigo-600">Offer?</span>
          </h1>

          {/* Description */}
          <p className="text-gray-600 text-lg leading-relaxed">
            I create modern, responsive, and user-friendly websites with clean
            design and powerful functionality to help businesses grow online.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button className="bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 text-white px-6 py-3 rounded-xl font-semibold shadow-lg">
              Explore Services
            </button>

            <button className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 px-6 py-3 rounded-xl font-semibold">
              Contact Me
            </button>
          </div>
        </div>
      </div>

      <Box />
    </div>
  );
};

export default Grid;
