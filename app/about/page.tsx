import AboutCharts from '@/components/AboutCharts';
import Reveal from '@/components/Reveal';

const GALLERY_PHOTOS = [
  { src: '/images/about/zetizen.jpg', caption: 'Zetizen Jawa Pos' },
  { src: '/images/about/unair.jpg', caption: 'UNAIR proposal seminar' },
  { src: '/images/about/himti-care.jpg', caption: 'HIMTI Care Vol 3' },
  { src: '/images/about/desk-setup.jpg', caption: 'My desk setup' },
  { src: '/images/about/tortoise.jpg', caption: 'Off-screen buddy' },
  { src: '/images/about/surabaya.jpg', caption: 'Surabaya' },
];

export default function AboutPage() {
  return (
    <section id="page-about">
      {/* White Header Section */}
      <div className="bg-pure border-b border-hairline py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7 enter-left">
              <h1 className="font-sans text-5xl sm:text-6xl font-extrabold tracking-tight text-heading mb-5">
                about.
              </h1>
              <p className="text-lg sm:text-xl text-heading font-medium leading-relaxed mb-4">
                I&apos;m a Frontend, Backend &amp; Machine Learning software engineer based in Surabaya,
                Indonesia.
              </p>
              <p className="text-sm sm:text-base text-bodytext leading-relaxed mb-6">
                Currently pursuing my D4 Informatics Engineering degree at Universitas Airlangga
                (UNAIR), I enjoy transforming complex operational requirements into fast, maintainable
                web systems, scalable backend APIs, and data-driven predictive models. Previously, I
                interned as a Frontend Engineer at PT Jawa Pos working on the Zetizen news portal.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-full bg-offwhite border border-hairline text-xs font-mono text-heading">
                  Surabaya, ID
                </span>
                <span className="px-3 py-1.5 rounded-full bg-offwhite border border-hairline text-xs font-mono text-heading">
                  D4 Informatics — UNAIR
                </span>
              </div>
            </div>

            <div className="md:col-span-5 enter-right flex justify-center md:justify-end">
              <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-hairline bg-offwhite shadow-sm aspect-[4/4.4] flex items-end justify-center pt-6">
                <img
                  src="/images/fotokulagi-removebg-preview.png"
                  alt="Fikri Firmansyah Portrait"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
            </div>
          </div>

          {/* 6-Photo Mini Life & Engineering Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5 mt-14">
            {GALLERY_PHOTOS.map((photo, i) => (
              <Reveal key={i} variant="stagger" delayMs={i * 90}>
                <div className="group rounded-xl overflow-hidden border border-neutral-200/80 bg-pure shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                  <div className="overflow-hidden bg-offwhite">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="px-2.5 py-1.5 text-[11px] font-mono text-bodytext truncate">
                    {photo.caption}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <AboutCharts />
    </section>
  );
}
