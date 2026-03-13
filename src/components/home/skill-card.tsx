/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StarRating } from "./star-rating";

interface SkillCardProps {
  name: string;
  image: string;
  tag: string;
  tagColor: string;
  rating: number;
  price: string;
  href?: string;
}

export function SkillCard({ name, image, tag, tagColor, rating, price, href }: SkillCardProps) {
  const content = (
    <>
      <div className="relative h-[100px] w-full overflow-hidden bg-pill-bg">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-1.5 p-3 pb-3.5">
        <h3 className="text-sm font-semibold leading-tight text-text-primary">
          {name}
        </h3>
        <span
          className="w-fit rounded-md px-2 py-0.5 text-[10px] font-medium text-text-primary"
          style={{ backgroundColor: tagColor }}
        >
          {tag}
        </span>
        <StarRating rating={rating} />
        <div className="flex items-center">
          <span
            className={`text-[13px] font-semibold ${
              price === "Free" ? "text-accent-warm" : "text-text-primary"
            }`}
          >
            {price}
          </span>
        </div>
      </div>
    </>
  );

  const cls = "block overflow-hidden rounded-2xl border border-border-subtle bg-card-bg shadow-sm";

  if (href) {
    return <Link href={href} className={cls}>{content}</Link>;
  }
  return <div className={cls}>{content}</div>;
}
