import Image from "next/image";

const galleryImages = [
  "/images/blooming-valley-aquatic-learning-zone.jpeg",
  "/images/blooming-valley-children-playing-swings.jpeg",
  "/images/blooming-valley-forest-walkway-zone.jpeg",
  "/images/blooming-valley-garden-learning-space.jpeg",
  "/images/blooming-valley-hand-pump-water-learning-zone.jpeg",
  "/images/blooming-valley-holistic-learning-morality.jpeg",
  "/images/blooming-valley-nature-classroom-hut.jpeg",
  "/images/blooming-valley-preprimary-classroom.jpeg",
  "/images/blooming-valley-sand-play-desert-zone.jpeg",
  "/images/blooming-valley-slide-play-area.jpeg",
  "/images/blooming-valley-swing-playground-area.jpeg",
  "/images/blooming-valley-welcome-learning-environment.jpeg",
];

export default function GallerySection() {
  return (
    <section id="gallery" className="relative overflow-hidden border-t border-secondary/10 bg-success/5">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-5"
        style={{
          backgroundImage:
            'url("/images/blooming-valley-garden-learning-space.jpeg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white/40 p-8 text-center backdrop-blur-sm sm:p-12">
          <h2 className="text-2xl font-heading font-semibold text-darkText sm:text-3xl">
            Campus Gallery
          </h2>
          <p className="mt-4 text-darkText/80">
            A glimpse into our campus, classrooms, experiential zones, and joyful learning spaces.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
          {galleryImages.map((src, idx) => (
            <div
              key={idx}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-secondary/20 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
            >
              <Image
                src={src}
                alt="Blooming Valley School gallery image"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

