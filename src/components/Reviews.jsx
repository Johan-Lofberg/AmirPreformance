const reviews = [
  {
    id: 1,
    quote:
      '"The structure of the sessions is unmatched. This isn\'t just personal training; it\'s high-performance engineering."',
    name: 'Erik Thorne',
    title: 'CEO, Nexus Corp',
    elevated: false,
  },
  {
    id: 2,
    quote:
      '"10 sessions with Amir changed my entire perspective on recovery and explosive power. Essential for any athlete."',
    name: 'Mikaela S.',
    title: 'Professional Triathlete',
    elevated: true,
  },
  {
    id: 3,
    quote:
      '"The only place where the intensity matches my ambition. The environment alone adds 5kg to every lift."',
    name: 'David Chen',
    title: 'Venture Partner',
    elevated: false,
  },
]

function StarRating() {
  return (
    <div className="flex text-[#d1d5db] mb-8">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined"
          style={{ fontVariationSettings: '"FILL" 1' }}
        >
          star
        </span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-[#111827] py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xs uppercase tracking-[0.4em] font-label text-[#9ca3af] mb-12 text-center">
          Protocol Reviews
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className={`p-12 relative border ${
                review.elevated
                  ? 'bg-[#1f2937] border-white/10 shadow-2xl md:-translate-y-8 z-10'
                  : 'bg-[#111827] border-white/5'
              }`}
            >
              <StarRating />
              <p className="text-xl italic font-body text-white leading-relaxed mb-8">
                {review.quote}
              </p>
              <div className="pt-8 border-t border-white/10">
                <span className="block font-headline font-bold text-white uppercase tracking-tighter">
                  {review.name}
                </span>
                <span className="block text-xs uppercase font-label text-[#9ca3af] tracking-widest mt-1">
                  {review.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
