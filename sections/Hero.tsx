"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import HeroBackground from "./HeroBackground";

export default function Hero() {
    return (
        <section
            id="home"
            className="
    relative
    flex flex-col
    justify-center
    items-center
    text-center
    px-6

    pt-32
    pb-20

    md:pt-40
    md:pb-28

    lg:pt-48
    lg:pb-32
  "
        >
            <HeroBackground />
            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1], // smooth premium easing
                }}
                className="text-5xl md:text-7xl font-semibold tracking-tight"
            >
                {personalInfo.title}
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mt-6 text-gray-500 max-w-xl text-lg"
            >
                {personalInfo.description}
            </motion.p>

            <div className="mt-10 flex gap-4">
                <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    href="#projects"
                    className="px-6 py-3 bg-button text-buttonText rounded-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.07 }}
                >
                    View Projects
                </motion.a>
                <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    href="/Frontend_Engineer_React_NextJS_4+Yrs.pdf"
                    rel="noopener noreferrer"
                    target="_blank"
                    // className="px-6 py-3 border rounded-full text-sm transition-all duration-300 hover:scale-[1.03]"
                    className="px-6 py-3 border rounded-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    View Resume
                </motion.a>
            </div>
        </section>
    );
}

<section className="h-screen flex flex-col justify-center items-center text-center px-6">

</section>