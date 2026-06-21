import Image from "next/image";
import { formatPrice } from "@/lib/utils";

interface DestinationCardProps {
  city: string;
  country: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
}

export function DestinationCard({
  city,
  country,
  description,
  price,
  image,
  tags,
}: DestinationCardProps) {
  return (
    <div className="group glass-raised rounded-xl overflow-hidden transition-all duration-300 hover:shadow-glass-hover hover:scale-[1.02]">
      {/* Image */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <Image
          src={image}
          alt={`${city}, ${country}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 right-3 chip-primary">
          From {formatPrice(price)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-semibold text-lg text-on-surface mb-1">
          {city}, {country}
        </h3>
        <p className="text-sm text-on-surface-variant mb-3 line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
