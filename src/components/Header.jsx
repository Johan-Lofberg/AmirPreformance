// Drop your video file at: public/videos/hero.mp4
const HERO_VIDEO = '/videos/hero.mp4'

export default function Header() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        muted
        playsInline
        onEnded={(e) => {
          // Freeze on last frame after playback
          e.target.pause()
        }}
      />
      {/* Subtle bottom fade into page */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent pointer-events-none" />
    </section>
  )
}
