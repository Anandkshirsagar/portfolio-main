export default function SectionDivider() {
  return (
    <div className="relative">

      {/* Main line */}
      <div className="h-px bg-border" />

      {/* Center highlight */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          h-px
          w-40
          bg-gradient-to-r
          from-transparent
          via-navActive
          to-transparent
          opacity-40
        "
      />

    </div>
  );
}