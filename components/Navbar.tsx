"use client";

import { useState, useEffect } from "react";
import { personalInfo } from "@/lib/data";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["home", "projects", "about", "contact"];
import ThemeToggle from "./ThemeToggle";


export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("home");

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "auto";
    }, [open]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-30% 0px -80% 0px", // controls trigger area
                threshold: 0,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    const handleScroll = (id: string) => {
        setOpen(false);

        setTimeout(() => {
            const element = document.getElementById(id);
            if (!element) return;

            const offset = 80;
            const top = element.offsetTop - offset;

            window.scrollTo({
                top,
                behavior: "smooth",
            });
        }, 0); // wait for menu close animation
    };
    return (
        <nav
            className={`fixed w-full z-50 transition border-b border-border ${scrolled
                ? "bg-white/70 dark:bg-black/70 backdrop-blur shadow-sm"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-300 text-sm font-semibold">
                        {personalInfo.initials}
                    </div>
                    <div className="font-semibold text-lg">
                        {personalInfo.name}
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    {/* Desktop Links */}
                    <div className="hidden md:flex gap-8 text-sm text-gray-600">
                        {links.map((link) => (
                            <button
                                key={link}
                                onClick={() => handleScroll(link)}
                                className={`
    relative
    group
    text-sm
    transition-all
    duration-300

    focus:outline-none
    focus:ring-2
    focus:ring-text
    rounded-sm

    ${active === link
                                        ? "text-navActive font-medium"
                                        : "text-nav hover:text-navHover"
                                    }
  `}
                            >
                                {link.charAt(0).toUpperCase() + link.slice(1)}

                                {/* underline */}
                                <span
                                    className={`
      absolute
      left-0
      -bottom-1
      h-[1.5px]
      bg-current
      transition-all
      duration-300

      ${active === link
                                            ? "w-full"
                                            : "w-0 group-hover:w-full"
                                        }
    `}
                                />
                            </button>
                        ))}
                    </div>
                    <ThemeToggle />

                    {/* Mobile Menu Icon */}
                    <button
                        className="md:hidden"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`
    md:hidden
    overflow-hidden
    transition-all
    duration-300
    ease-[cubic-bezier(0.22,1,0.36,1)]
    origin-top
    ${open
                        ? "max-h-96 opacity-100 scale-y-100"
                        : "max-h-0 opacity-0 scale-y-95"
                    }
  `}
            >
                <div
                    className="
      bg-card
      border-t border-border
      border-b border-border
      backdrop-blur
      px-6 py-5
      flex flex-col gap-4
      shadow-sm
    "
                >
                    {links.map((link) => (
                        <button
                            key={link}
                            onClick={() => handleScroll(link)}
                            className={`
          text-left
          relative
          group
          py-2
          rounded-md
          text-base
          transition-all
          duration-300
          ${active === link
                                    ? "text-navActive bg-[rgba(var(--bg-rgb),0.08)]"
                                    : "text-nav hover:text-navHover hover:bg-[rgba(var(--bg-rgb),0.05)]"
                                }
        `}
                        >
                            {link.charAt(0).toUpperCase() + link.slice(1)}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}