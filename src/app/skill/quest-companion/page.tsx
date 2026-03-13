/* eslint-disable @next/next/no-img-element */

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

function NativeAdMoment() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-card-bg p-4">
      {/* NEO header */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-active">
            <span className="text-sm font-bold text-text-on-dark">N</span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card-bg bg-accent-sage" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-text-primary">NEO</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-text-tertiary">
              Just now &middot; during gameplay
            </span>
            <span className="rounded-full bg-pill-bg px-2 py-0.5 text-[10px] font-medium text-text-secondary">
              Sponsored
            </span>
          </div>
        </div>
      </div>

      {/* Message */}
      <p className="text-sm text-text-primary">
        Looks like I win this round, Alessandro... 👀
      </p>

      {/* eBay alert card */}
      <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-cream p-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-pill-bg">
          <span className="text-base font-bold text-text-primary">e</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold text-text-primary">
            eBay Card Alert
          </span>
          <span className="text-[11px] leading-tight text-text-tertiary">
            A card from your wishlist just dropped in price. Tap to check it out.
          </span>
        </div>
      </div>
    </div>
  );
}

export default function QuestCompanionPage() {
  return (
    <SkillDetailPage
      title="Quest Companion"
      subtitle="Your NEO becomes a tabletop RPG and trading card game partner."
      rating={4.7}
      reviewCount="891"
      tags={[{ label: "Play", color: "#DDD0E0" }]}
      heroImage="/images/skill-quest-companion-hero.jpg"
      installLabel="Install — Free"
      aboutText="Quest Companion transforms your NEO into the ultimate tabletop gaming partner. It runs D&D campaigns as a creative DM, manages character sheets, rolls dice with dramatic flair, and even learns your playstyle. For trading card games, it tracks meta decks, suggests counters, and keeps a watchful eye on card market values."
      extraContent={<NativeAdMoment />}
      learnsChips={[
        "Your playstyle",
        "Campaign history",
        "Deck preferences",
        "Rule interpretations",
        "Strategy patterns",
        "Card collection",
      ]}
      reviews={[
        {
          name: "Alex T.",
          avatar: "",
          initials: "AT",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "3 days ago",
          text: "Best DM I've ever played with. NEO improvised an entire side quest when we went off-script and it was genuinely creative. My group was blown away.",
        },
        {
          name: "Sam R.",
          avatar: "",
          initials: "SR",
          avatarColor: "#C17C5E",
          rating: 4,
          date: "5 days ago",
          text: "The card game tracking is incredibly useful. It caught a price drop on a card I'd been watching for weeks. The TCG meta analysis is solid too.",
        },
      ]}
    />
  );
}
