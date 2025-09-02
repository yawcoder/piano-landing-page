'use client'
import Image from "next/image";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar (){
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="min-h-10 border-2 border-gray-300 md:border-none flex justify-between items-center px-4 py-2 md:px-10 md:">
            <div className="flex items-center gap-2 font-black text-2xl md:w-1/2">
                <Image 
                    src= "/logo.png"
                    width={80}
                    height={80}
                    alt = "logo"
                />
                Play the Piano
            </div>
            <ul className="hidden md:flex md:items-center md:w-1/2 md:justify-between gap-6 md:text-lg">
                <li>Home</li>
                <li>About</li>
                <li>Price</li>
                <li>Login</li>
                <li className="border-2 border-black rounded-sm px-8 py-1 font-black">Enroll Now</li>
            </ul>
            
            {/* Mobile Hamburger Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <button className="md:hidden flex flex-col gap-1">
                        <div className="w-6 h-0.5 bg-black"></div>
                        <div className="w-6 h-0.5 bg-black"></div>
                        <div className="w-6 h-0.5 bg-black"></div>
                    </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] px-5">
                    <nav className="flex flex-col gap-4 mt-8">
                        <a href="#" className="text-lg font-medium hover:text-gray-600" onClick={() => setIsOpen(false)}>
                            Home
                        </a>
                        <a href="#" className="text-lg font-medium hover:text-gray-600" onClick={() => setIsOpen(false)}>
                            About
                        </a>
                        <a href="#" className="text-lg font-medium hover:text-gray-600" onClick={() => setIsOpen(false)}>
                            Price
                        </a>
                        <a href="#" className="text-lg font-medium hover:text-gray-600" onClick={() => setIsOpen(false)}>
                            Login
                        </a>
                        <a href="#" className="border-2 border-black rounded-sm px-8 py-2 text-center font-medium hover:bg-black hover:text-white transition-colors" onClick={() => setIsOpen(false)}>
                            Enroll Now
                        </a>
                    </nav>
                </SheetContent>
            </Sheet>
        </nav>
    )
}