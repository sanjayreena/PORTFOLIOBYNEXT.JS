"use client";
import { ModeToggle } from "@/components/ui/ModeToggle";
import Link from "next/dist/client/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import LandingPage from "@/components/ui/LandingPage";
import MiddlePart from "@/components/ui/MiddlePart";
import NavBar from "@/components/ui/NavBar";
import Grid from "@/components/ui/Grid";
export default function Home() {
  return (
    <body>
      <div className="h-[50vh] md:h-screen  bg-gradient-to-t bg-indigo-200 to-white space-x-4 relative overflow-hidden">
        {/* Navbar */}
        <nav className="w-full fixed top-0 bg-transparent  z-50 bg-white">
          <NavBar />
        </nav>
        {/* Main Content */}
        <div className="container mx-auto px-4 py-20 flex items-center justify-center ">
          <LandingPage />
        </div>
      </div>
    
       <div className="h-screen">
        <MiddlePart />
      </div>
      <div>
        <Grid />
      </div>
    
    </body>
  );
}
