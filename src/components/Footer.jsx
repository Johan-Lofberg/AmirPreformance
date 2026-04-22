const links = ['Instagram', 'LinkedIn', 'Terms', 'Privacy']

export default function Footer() {
  return (
    <footer className="bg-[#030712] flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 border-t border-white/5">
      <div className="flex flex-col gap-4 items-center md:items-start mb-8 md:mb-0">
        <div className="text-xl font-black text-white uppercase font-headline tracking-tighter">
          AMIR PERFORMANCE
        </div>
        <p className="text-[#9ca3af] font-body text-sm tracking-widest uppercase">
          © 2024 Amir Performance. All rights reserved.
        </p>
      </div>

      <div className="flex flex-col items-center md:items-end gap-6">
        <div className="flex gap-8">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[#9ca3af] font-body text-sm tracking-widest uppercase hover:text-white transition-opacity duration-150 opacity-80 hover:opacity-100"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="text-[#9ca3af] text-xs uppercase tracking-[0.2em]">
          Contact: elite@amirperformance.com
        </div>
      </div>
    </footer>
  )
}
