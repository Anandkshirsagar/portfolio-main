import { footerInfo } from "@/lib/data";
import { Phone, Mail } from "lucide-react";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.036-1.849-3.036-1.85 0-2.134 1.445-2.134 2.939v5.666h-3.554V9h3.414v1.561h.049c.476-.9 1.637-1.849 3.369-1.849 3.601 0 4.267 2.37 4.267 5.456v6.284zM5.337 7.433c-1.145 0-2.072-.93-2.072-2.078 0-1.148.927-2.078 2.072-2.078 1.145 0 2.072.93 2.072 2.078 0 1.148-.927 2.078-2.072 2.078zM6.785 20.452H3.89V9h2.895v11.452z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
    const { contact, name } = footerInfo;
    return (
        <footer className="border-t mt-20">
            <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Left */}
                <p className="text-sm text-gray-500">
                    © {new Date().getFullYear()} {footerInfo.name}. All rights reserved.
                </p>

                {/* Right - Social Links */}
                <div className="flex items-center gap-6 text-gray-600">

         {/* Phone */}
<a
  href={contact.phone}
  className="
    relative
    group
    flex items-center gap-2
    text-nav
    hover:text-navHover
    transition-all duration-300

    focus:outline-none
    focus:ring-2
    focus:ring-text
    rounded-sm
  "
  aria-label="Call phone"
>
  <Phone size={18} />

  <span className="hidden sm:inline text-sm">
    Phone
  </span>

  {/* underline */}
  <span
    className="
      absolute
      left-0
      -bottom-1
      h-px
      w-0
      bg-current
      transition-all
      duration-300
      group-hover:w-full
    "
  />
</a>

{/* LinkedIn */}
<a
  href={contact.linkedin}
  target="_blank"
  rel="noopener noreferrer"
  className="
    relative
    group
    flex items-center gap-2
    text-nav
    hover:text-navHover
    transition-all duration-300

    focus:outline-none
    focus:ring-2
    focus:ring-text
    rounded-sm
  "
  aria-label="Visit LinkedIn profile"
>
  <LinkedInIcon size={18} />

  <span className="hidden sm:inline text-sm">
    LinkedIn
  </span>

  {/* underline */}
  <span
    className="
      absolute
      left-0
      -bottom-1
      h-px
      w-0
      bg-current
      transition-all
      duration-300
      group-hover:w-full
    "
  />
</a>

{/* Email */}
<a
  href={contact.email}
  className="
    relative
    group
    flex items-center gap-2
    text-nav
    hover:text-navHover
    transition-all duration-300

    focus:outline-none
    focus:ring-2
    focus:ring-text
    rounded-sm
  "
  aria-label="Send email"
>
  <Mail size={18} />

  <span className="hidden sm:inline text-sm">
    Email
  </span>

  {/* underline */}
  <span
    className="
      absolute
      left-0
      -bottom-1
      h-px
      w-0
      bg-current
      transition-all
      duration-300
      group-hover:w-full
    "
  />
</a>
        </div>
            </div>
        </footer>
    );
}