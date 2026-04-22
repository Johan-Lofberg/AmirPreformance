export default function PersonalBio() {
  return (
    <section id="bio" className="bg-[#0a0a0a] py-32 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">

        {/* Photo */}
        <div className="md:col-span-5 aspect-[4/5] bg-[#111827] relative overflow-hidden">
          <img
            alt="Meet Amir"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM1E6qLWQeKk75f74CVEGkp6kSZu1fW0rtne72KnCb4zi7XC1zzcgFhB5PdkfP6ljPpZSxDJEfE15fjWnW63J9KW-x81DpjJLWrguiNVj7R73HHyqCGFtjhUCtcsSU-iw4Oil_JMQ4QD6aC3WUYEt0pb5PwGcj8NUlAHiPMD6IRu6HzZA2UeH2LfGB6EhbsNHaAOUt9rqMLXjScS3UyFGZYGbNnHnoazMdLjRAJn4inFitVzBcAyN8DJNOF_mzLtKucrieG3-FODo"
            className="w-full h-full object-cover grayscale contrast-125"
          />
          <div className="absolute -bottom-8 -right-8 bg-[#d1d5db] text-black p-12 hidden md:block">
            <span className="block text-4xl font-headline font-black">15+</span>
            <span className="block text-xs uppercase font-label tracking-widest mt-2">
              Years of Impact
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="md:col-span-7">
          <h2 className="text-xs uppercase tracking-[0.3em] font-label text-[#9ca3af] mb-6">
            Master Practitioner
          </h2>
          <h3 className="text-5xl md:text-7xl font-headline font-bold text-white uppercase leading-none mb-10 tracking-tighter">
            Meet Amir
          </h3>

          <div className="space-y-6 text-[#9ca3af] text-lg max-w-xl font-body leading-relaxed">
            <p>
              Performance isn't just about the sweat; it's about the precision
              of the build. My methodology merges structural integrity with
              high-output conditioning to forge physiques that don't just look
              capable—they are capable.
            </p>
            <p>
              As a leading performance architect, I specialize in the radical
              transformation of high-stakes professionals who require their
              bodies to match their mental output.
            </p>
          </div>

          {/* Stats bars */}
          <div className="mt-12 flex gap-4">
            <div className="p-6 bg-[#111827] border border-white/5 flex flex-col gap-2">
              <span className="text-white font-headline font-bold text-xl uppercase">
                Strength
              </span>
              <div className="w-32 h-1 bg-[#374151]">
                <div className="w-full h-full bg-[#d1d5db]" />
              </div>
            </div>
            <div className="p-6 bg-[#111827] border border-white/5 flex flex-col gap-2">
              <span className="text-white font-headline font-bold text-xl uppercase">
                Endurance
              </span>
              <div className="w-32 h-1 bg-[#374151]">
                <div className="w-3/4 h-full bg-[#d1d5db]" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
