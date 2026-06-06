"use client";
import Script from "next/script";

const LandingPage = () => {
  return (
    <div className="">
      {/* Landing Page Content */}
      {/* Image */}
      <img
        src="/products/man.png"
        alt="Landing Image"
        width={1000}
        height={300}
        className="object-cover lg:left-0 h-5/6 mx-auto absolute bottom-0 right-0 "
      />
      {/* circle */}
      <div className="hidden md:block absolute -bottom-1/4 right-0 left-0 mx-auto w-[50%] h-[90%] bg-indigo-800 rounded-full -z-10"></div>
      {/* animated text */}
      <div className="absolute left-15 right-0 top-30 mx-auto text-black space-y-2 md:left-30 md:top-1/4 md:text-3xl lg:left-50">
        <span className="md:text-xl lg:text-3xl xl:text-4xl font-serif">
          Freelance
        </span>

        <h1
          id="text"
          className="md:text-3xl lg:text-4xl xl:text-6xl font-bold text-red-500 font-sans"
        >Devloper</h1>
      </div>
      {/* animated image */}
      <div className="hidden  lg:flex lg:flex-col lg:gap-4 absolute bottom-0 top-0 m-auto lg:right-2 xl:right-18 w-[33%] h-[28%] xl:bg-white rounded-md p-4">
        <h1 className="text-2xl font-bold text-indigo-800">Hi, I'm Sanjay</h1>

        <p className="text-md text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <button className="bg-indigo-600 text-white w-25 p-1 rounded-lg font-bold">
          Hire Me
        </button>
      </div>
      <Script src="/AutoTyping.js" strategy="lazyOnload" />{" "}
    </div>
  );
};

export default LandingPage;
