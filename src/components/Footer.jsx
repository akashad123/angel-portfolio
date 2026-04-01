export default function Footer() {
  return (
    <footer className="relative bg-bg w-full pt-[15vh] pb-8 overflow-hidden font-sans uppercase">
      {/* Container with px-[4vw] to match global layout */}
      <div className="px-[4vw] flex flex-col items-start w-full">

        {/* Top Labels */}
        <div className="mb-8">
          <p className="text-accent text-[10px] tracking-[0.25em] font-bold opacity-80 mb-4">
            / OPEN CHANNEL / P. 006
          </p>
          <p className="text-primary text-[11px] font-medium tracking-wider opacity-90">
            LET'S BUILD SOMETHING SECURE.
          </p>
        </div>

        {/* Big Email */}
        <div className="mb-[10vh] w-full">
          <a
            href="mailto:angelrameshan2004@gmail.com"
            className="text-primary text-[clamp(22px,5vw,64px)] font-[800] tracking-[-0.02em] leading-none hover:text-white transition-colors duration-500 will-change-transform"
          >
            angelrameshan2004@gmail.com
          </a>
        </div>

        {/* Glowing Line */}
        <div
          className="w-full h-[1.5px] bg-accent opacity-80 mb-6"
          style={{
            boxShadow: "0 0 8px var(--accent-primary), 0 0 16px rgba(34, 211, 238, 0.3)"
          }}
        />

        {/* Bottom Area: Links & Copyright */}
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-10 md:gap-0">

          {/* Social Links */}
          <ul className="flex flex-wrap gap-6 md:gap-10">
            {[
              {
                name: "GITHUB",
                url: "https://github.com/angel71004",
              },
              {
                name: "LINKEDIN",
                url: "https://linkedin.com/in/angel-arerath",
              },
            ].map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted text-[11px] tracking-[0.1em] font-bold opacity-80 hover:text-accent hover:opacity-100 transition-all duration-300"
                >
                  {link.name} ↗
                </a>
              </li>
            ))}
          </ul>

          {/* Copyright Row */}
          <div className="flex flex-col md:flex-row items-start md:items-end gap-2 md:gap-8 text-muted text-[10px] tracking-[0.15em] opacity-60">
            <p>© 2026 ANGEL</p>
            <p className="hidden md:block">·</p>

          </div>

        </div>

      </div>
    </footer>
  );
}
