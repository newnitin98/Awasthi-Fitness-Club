import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";

/* [TBC] — replace all src values with real AFC gym photos */
const galleryItems = [
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80", alt: "Main training floor", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80", alt: "Barbell training"    },
  { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80", alt: "CrossFit rig"        },
  { src: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&q=80", alt: "Dumbbell zone"       },
  { src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80", alt: "Squat rack"          },
  { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=80", alt: "Cardio zone"         },
];

export default function GalleryPreview() {
  return (
    <section className="section-pad bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <SectionLabel>Inside AFC</SectionLabel>
            <SectionHeading light>See Where You&apos;ll Train.</SectionHeading>
          </div>
          <a
            href="/gallery"
            className="text-sm font-semibold text-[#E31E24] hover:text-white transition-colors self-start md:self-auto"
          >
            View Full Gallery →
          </a>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-3 h-[480px] md:h-[400px]">
          {galleryItems.map((item, i) => (
            <div
              key={item.alt}
              className={`relative overflow-hidden rounded-xl img-overlay ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
