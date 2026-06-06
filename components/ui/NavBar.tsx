"use client";
import { ModeToggle } from "@/components/ui/ModeToggle";
import Link from "next/dist/client/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
const NavBar = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="flex items-center justify-between h-16 gap-2">
      <div className="container mx-auto px-4 py-4 flex items-center gap-4">
        <Image
          src="/products/logo.png"
          alt="Logo"
          width={40}
          height={40}
          className="rounded-full"
        />
        <h1 className="text-2xl font-bold text-indigo-800">Portfolio</h1>
      </div>

      {/* MMiddle part */}
      <ul
        className={`flex flex-col items-center gap-10
  w-full left-0
  md:flex md:flex-row md:w-auto
  absolute md:static
  bg-white md:text-indigo-800
  text-black md:text-2xl md:font-bold
  py-10 md:py-0
  transition-all duration-1000 ease-in
  ${toggle ? "top-[70px] opacity-100" : "top-[-490px] opacity-0"}
  md:opacity-100 md:top-0`}
      >
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/projects">Projects</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
      {/* dark mode toggle */}
      <div className="p-2 flex items-center justify-center space-x-2">
        <img src="/products/moon.png" alt="Dark Mode" className="w-6 h-5" />
        {/* Mobile menu button */}
        <button
          onClick={() => setToggle(!toggle)}
          className="md:hidden p-2 rounded-md  "
        >
          {toggle ? <X /> : <Menu />}
        </button>
      </div>
    </div>
  );
};

export default NavBar;
