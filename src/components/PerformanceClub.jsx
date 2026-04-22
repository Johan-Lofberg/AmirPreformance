const features = [
  { label: 'Private Studio', icon: 'bolt' },
  { label: 'Advanced Biometrics', icon: 'analytics' },
  { label: 'Custom Nutrition', icon: 'restaurant' },
]

export default function PerformanceClub() {
  return (
    <section id="gym" className="relative py-48 px-8 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 bg-[#030712]">
        <img
          alt="Gym Interior"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjSj9wQfQ7q7XX0xL_D1FlzrBTTLrTCH_ug4-XpIE5TAK01354CgD-md3zTUyOC_KrYEnBH7ip1AkRonJNcLYhZeYOIQIwkcxdc3EftTuIcnHCRbFzmJ8F0-yhaevdKMra87Pfl8kq5W1sndhtn451VMv6ImCLFQEEZ99MBLC-wO7yIeI-t_qMF-jXdKEcCSq7n2pbNkyNngtW5ztFWCddmTJCJhdDxSLMRrD2z3rsJ-du-yxrVcGufM9TePflfAfeEr2X0OHSlBQ"
          className="w-full h-full object-cover opacity-20 grayscale"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        {/* Heading */}
        <div className="md:w-1/2">
          <h2 className="text-6xl md:text-8xl font-headline font-black text-white uppercase leading-[0.8] tracking-tighter mb-8">
            THE<br />PERFORMANCE<br />CLUB
          </h2>
          <p className="text-[#d1d5db] text-xl max-w-md font-body leading-relaxed">
            A sanctuary of concrete, iron, and intent. No distractions, no
            ego—only the pursuit of peak output.
          </p>
        </div>

        {/* Feature list */}
        <div className="md:w-1/2 grid grid-cols-1 gap-1">
          {features.map((feature, i) => (
            <div
              key={feature.label}
              className={`p-8 bg-[#1f2937]/60 backdrop-blur-md flex justify-between items-center group hover:bg-white/10 transition-all cursor-default border-white/5 ${
                i === 0 ? 'border-y' : 'border-b'
              } border-white/5`}
            >
              <span className="font-headline font-bold text-2xl uppercase text-white">
                {feature.label}
              </span>
              <span className="material-symbols-outlined text-[#d1d5db] group-hover:translate-x-2 transition-transform">
                {feature.icon}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
