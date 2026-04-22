const posts = [
  {
    id: 1,
    alt: 'Training clip',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvwkWRtmQOehJwe4kdk-cKdpbdHmfH8ZiQLjJZMNAVOxSwNZpXV1cnR-P1X2iXDFbR6Q_zSSFu5TEc0S8YihrnlFGZClk48Zy4VXIfkLDESPmJryuJ_ov1cgf4I9HbEShOv-xyIX6gkWM39E7HQO47eZT-vO0GIvddI0QGJRm3KqdaY7LNLAtEsOgZBszrdJ8_bZBGly4iLajaE5t7-4q1zSAI8voCvUS1zxZqDuJoMsH7Fwg9m1e1eTEl-KjdAOwNj-oIChk-fkQ',
    className: 'col-span-2 row-span-2',
  },
  {
    id: 2,
    alt: 'Equipment details',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqvVeduI_aGj4sZuB-MJlMuWgbRlqNjchvGSAFqR88zGixkUhX_ANIecg-5IbG3CbxEV68SAwizBtesrqfHEoJGRKne9lQRFXeZX55K3laKtEgZiFC14BmwvzStfLlkQeCZxHgehosCJZMMajWzG1HqN93io9_oxoD2p85pDzSkAzjhayRc2GNhre9qAQk5g9BXvTesXVLGZNZkG28Ow0zrRMKYcyGyZXcTlhbc7gWSAiObVSynOj8PAxLp3kspLGXWj4wCLPGchQ',
    className: 'col-span-1',
  },
  {
    id: 3,
    alt: 'Recovery',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu3mE_FMJga0qr-IKZPjd0BIJlg4tdCYklhjeoKhXS4qGzLN3ysXe8C8xscMx4-Wyd457lSQ-RTgyxEn8Z3_Go6qTGYgrjH5koWQGfG_O6YbEEgodH_jYZ21ZDWbDCaZxvzZCmglMc9qV6JayurHlX4Q2kgNM_616AszyAS6Bc6bo1YU_mt1iDltlm6AmRp4qaqF_8gloPFrWeXUOW2XL7_9HuRGsseimIkbK_8g88CzLHf1b5N6_TpAdbaExJO3ZN2o9OUD2aXGk',
    className: 'col-span-1',
  },
  {
    id: 4,
    alt: 'Client win',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKl0xiqx3nsGdy3JJejYiPphFtaZw-6HaJj2kTsFOVhdDt-5PQ02QGnAFqnyOtVwXeuZn_YyZinSd1QfGt4RggUx2G7HVpjfQ08TcvDqMqpr-q4dEEMN3A6mfIz0ZS0cM3zbRoUzRyoJb1Qadlpi7SrpuSTjIPVrL5j8R2B8s0BuZD9VzGGhw4oQEVpx_1YnXpFQZYVbastZyZ4m2Lbmpil_JVTc9GANBm9aAwlHc7xuAR0luvIXin2WxI-6ao9-Hf3bLqVrB0xW8',
    className: 'col-span-1',
  },
  {
    id: 5,
    alt: 'Biohacking',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPAmVxefIfrcQ6Uc7qiDYIU5t31QfwPZsytF_mtIMsmjDIvIMVciktX5QkQ85GS7pf4yFnBR4GPkKQRNhUNTHON3G17lwO-2HDsh7G0dS4j9B0aTTFsR4RLINr9iX66lKF1wE4Rr7sf--Tr4uY93zCqEpfug2swxNYAZ5MYCu4n6POph9SxxuNwKUHyHTt4Duv1OlY4_U9SY6f2faff5sbdTqOaaDmMY-x5EcAxUaDauTMvYpjC9tFreKEOY6PnL_yvjN2VJptoE0',
    className: 'col-span-1',
  },
]

export default function SocialMedia() {
  return (
    <section id="social" className="bg-[#0a0a0a] py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-5xl font-headline font-bold text-white uppercase tracking-tighter">
            Social media
          </h2>
          <a
            href="#"
            className="text-[#9ca3af] hover:text-white transition-colors font-label uppercase tracking-widest text-sm flex items-center gap-2"
          >
            Follow @AmirPerformance
            <span className="material-symbols-outlined text-lg">arrow_outward</span>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:h-[600px]">
          {posts.map((post) => (
            <div
              key={post.id}
              className={`bg-[#1f2937] overflow-hidden border border-white/5 ${post.className}`}
            >
              <img
                src={post.src}
                alt={post.alt}
                className="w-full h-full object-cover grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
