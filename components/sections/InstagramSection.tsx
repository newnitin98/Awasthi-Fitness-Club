import InstagramIcon from "@/components/ui/InstagramIcon";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { GYM, LINKS } from "@/lib/constants";

/* [TBC] — Phase 2: replace with live Behold.so or Elfsight embed */
const igPosts = [
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
  "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80",
  "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&q=80",
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80",
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=80",
];

export default function InstagramSection() {
  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        {/* Header */}
        <div className="text-center">
          <SectionLabel>Social</SectionLabel>
          <SectionHeading
            center
            sub={`Real training. Real transformations. Daily motivation from @${GYM.instagram}.`}
          >
            Follow Our Journey.
          </SectionHeading>
        </div>

        {/* 6-cell static grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {igPosts.map((src, i) => (
            <a
              key={i}
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square overflow-hidden rounded-lg group relative img-overlay"
            >
              <img
                src={src}
                alt={`Instagram post ${i + 1} from @${GYM.instagram}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center transition-all duration-300">
                <InstagramIcon
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
          >
            <InstagramIcon size={16} />
            Follow @{GYM.instagram} on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
