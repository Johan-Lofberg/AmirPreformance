const includes = [
  'Comprehensive Bio-Analysis',
  'Structural Integrity Assessment',
  'Bespoke Periodization Plan',
  '24/7 Performance Support',
]

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[#0a0a0a] py-32 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-xs uppercase tracking-[0.4em] font-label text-[#9ca3af] mb-8">
          Investment Protocol
        </h2>

        <div className="bg-[#030712] p-16 md:p-24 border border-white/10 shadow-2xl">
          <h3 className="text-3xl font-headline font-bold text-white uppercase tracking-tighter mb-4">
            The Performance Block
          </h3>

          <div className="flex justify-center items-baseline gap-4 mb-8">
            <span className="text-8xl md:text-[10rem] font-headline font-black text-white tracking-tighter">
              10.000
            </span>
            <span className="text-3xl font-headline font-bold text-[#9ca3af] uppercase">
              KR
            </span>
          </div>

          <div className="h-px w-24 bg-[#d1d5db] mx-auto mb-10" />

          <p className="text-xl font-headline font-bold text-white uppercase tracking-widest mb-12">
            10 Elite Workouts
          </p>

          <ul className="text-[#9ca3af] space-y-4 mb-16 text-sm uppercase tracking-widest font-label">
            {includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-8 text-xs text-[#6b7280] tracking-widest uppercase">
            Strictly limited availability. Screening required.
          </p>
        </div>
      </div>
    </section>
  )
}
