/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StarRating } from "./star-rating";
import { Button } from "@/components/ui/button";

interface FeaturedCardProps {
  title: string;
  description: string;
  image: string;
  rating: number;
  price: string;
  href?: string;
}

export function FeaturedCard({ title, description, image, rating, price, href }: FeaturedCardProps) {
  const content = (
    <>
      <div className="relative h-[180px] w-full overflow-hidden bg-pill-bg">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-2.5 p-4">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-[#B8764A]" />
          <span className="text-[11px] font-semibold tracking-[1.5px] text-[#B8764A]">
            FEATURED SKILL
          </span>
        </div>
        <h2 className="text-xl font-bold leading-tight text-text-primary">
          {title}
        </h2>
        <p className="text-[13px] leading-relaxed text-text-secondary">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <StarRating rating={rating} />
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-accent-warm">
              {price}
            </span>
            <Button
              size="sm"
              className="rounded-full bg-pill-active px-5 py-2 text-sm font-medium text-text-on-dark hover:bg-pill-active/90"
            >
              Get
            </Button>
          </div>
        </div>
      </div>
    </>
  );

  const cls = "block overflow-hidden rounded-xl border border-border-subtle bg-card-bg shadow-md";

  if (href) {
    return <Link href={href} className={cls}>{content}</Link>;
  }
  return <div className={cls}>{content}</div>;
}
