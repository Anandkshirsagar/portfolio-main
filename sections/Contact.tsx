"use client";

import { useState } from "react";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    return (
        <section id="contact" className="py-24 px-6 text-center scroll-mt-20">
            <h2 className="text-3xl font-semibold mb-6">Contact</h2>

            <form className="max-w-md mx-auto flex flex-col gap-4">
                <input
                    placeholder="Name"
                    className="
  w-full
  rounded-xl
  border border-inputBorder
  bg-input
  px-4 py-3
  text-inputText
  placeholder:text-inputPlaceholder
  transition-all duration-300

  focus:outline-none
  focus:ring-2
  focus:ring-text
  focus:border-transparent
"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    placeholder="Email"
                    className="
  w-full
  rounded-xl
  border border-inputBorder
  bg-input
  px-4 py-3
  text-inputText
  placeholder:text-inputPlaceholder
  transition-all duration-300

  focus:outline-none
  focus:ring-2
  focus:ring-text
  focus:border-transparent
"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <textarea
                    placeholder="Message"
                    className="
  w-full
  rounded-xl
  border border-inputBorder
  bg-input
  px-4 py-3
  text-inputText
  placeholder:text-inputPlaceholder
  transition-all duration-300

  focus:outline-none
  focus:ring-2
  focus:ring-text
  focus:border-transparent
"
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                />

                <button
  className="
    mt-2
    rounded-full
    bg-button
    px-6 py-3
    text-buttonText
    font-medium
    transition-all duration-300

    hover:scale-[1.02]
    hover:opacity-90

    focus:outline-none
    focus:ring-2
    focus:ring-text
  "
>
  Send Message
</button>
            </form>
        </section>
    );
}