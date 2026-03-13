"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PackageMonitorPage() {
  return (
    <SkillDetailPage
      title="Package Monitor"
      subtitle="Track deliveries and prevent porch piracy"
      rating={4.6}
      reviewCount="1,543"
      tags={[
        { label: "Security", color: "#DDD8CE" },
        { label: "Home", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-package-monitor-hero.jpg"
      aboutText="Package Monitor uses NEO's front-door awareness to track every delivery. It recognizes delivery drivers, alerts you the moment a package arrives, monitors packages left on your porch, and can even guide trusted neighbors to retrieve packages when you're away. It tracks all your incoming shipments in one dashboard and sends theft-deterrent announcements if someone lingers near your deliveries."
      learnsChips={[
        "Delivery detection",
        "Driver recognition",
        "Theft deterrence",
        "Shipment tracking",
        "Neighbor coordination",
        "Arrival alerts",
      ]}
      pricing={[
        { label: "Watch", price: "Free", description: "Basic alerts" },
        {
          label: "Guard",
          price: "$3.99/mo",
          description: "Full monitoring + tracking",
          popular: true,
        },
        {
          label: "Secure",
          price: "$7.99/mo",
          description: "Smart lock integration",
        },
      ]}
      reviews={[
        {
          name: "Steven Park",
          avatar: "",
          initials: "SP",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "March 2026",
          text: "Had three packages stolen in two months before installing Package Monitor. Since then, zero losses. The instant alerts mean I can ask my neighbor to grab a package within minutes of delivery. The theft-deterrent announcement actually scared off someone who lingered too long — caught it on camera.",
        },
        {
          name: "Danielle Cooper",
          avatar: "",
          initials: "DC",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "February 2026",
          text: "The unified tracking dashboard is really convenient. Instead of checking five different carrier apps, everything shows up in one place. It correctly identified UPS, FedEx, and USPS drivers and even learned our regular Amazon driver by name. Minor wish: better integration with apartment building lobbies.",
        },
        {
          name: "Trevor Hong",
          avatar: "",
          initials: "TH",
          avatarColor: "#C4956A",
          rating: 4,
          date: "January 2026",
          text: "We order a lot online and used to have no idea when things arrived until we checked. Now we get instant photos of each delivery with a timestamp. The neighbor coordination feature was great over the holidays when we were traveling — our neighbor collected seven packages for us with NEO's guidance.",
        },
      ]}
    />
  );
}
