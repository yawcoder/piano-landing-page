import Image from "next/image";
import { Button } from "./ui/button";
import { Mail, Globe, MapPin } from "lucide-react";

export default function Hero() {
    return (
        <section className="w-full py-5 md:py-0 md:px-30 md:flex md:justify-between md:w-full overflow-hidden">
            <div className="text-center md:text-left md:w-1/2 md:mt-10">
                {/* Mobile View */}
                <p className="text-4xl font-black md:text-6xl">Master the Piano in Just 6 weeks</p>
                <p className="hidden md:block text-lg mt-5">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
                </p>
                <div className="mt-10 hidden md:flex md:justify-between">
                    <Button className="text-lg rounded-full p-5 ">
                        <span className="mr-1 w-4 h-4 rounded-full bg-white"></span>
                        ENROLL NOW
                    </Button>
                    <div className="flex flex-col gap-4 text-lg">
                        <p className="">
                            <Mail className="w-4 h-4 inline mr-2" />
                            isaac16anim@gmail.com
                        </p>
                        <a href="http://isaacanim.com" target="_blank" rel="noopener noreferrer">
                            <Globe className="w-4 h-4 inline mr-2" />
                            https://isaacanim.com
                        </a>
                        <p>
                            <MapPin className="w-4 h-4 inline" />
                            Anywhere ST, Any City, 12345
                        </p>
                    </div>
                </div>
            </div>
            <div className=" flex w-[110vw] md:w-1/2 md:justify-end">
                <div className="mt-10 md:mt-4 ml-3 md:hidden">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam</p>
                    <Button className="mt-5 rounded-full p-5">
                        <span className="w-4 h-4 rounded-full bg-white"></span>
                        ENROLL NOW
                    </Button>
                    <div className="flex flex-col gap-4 md:text-lg mt-5 md:mt-0">
                        <p className="">
                            <Mail className="w-4 h-4 inline mr-2" />
                            isaac16anim@gmail.com
                        </p>
                        <a href="http://isaacanim.com" target="_blank" rel="noopener noreferrer">
                            <Globe className="w-4 h-4 inline mr-2" />
                            https://isaacanim.com
                        </a>
                        <p>
                            <MapPin className="w-4 h-4" />
                            Anywhere ST, Any City, 12345
                        </p>
                    </div>
                </div>
                <Image
                    src="/hero.png"
                    width={500}
                    height={100}
                    alt='playing piano'
                    className="w-full md:w-9/10"
                />
            </div>
        </section>
    )
}