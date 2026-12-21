import type { Metadata } from "next";
import { CollectionPageView } from "@/components/CollectionPageView";

export const metadata: Metadata = {
  title: "Sarees",
  description:
    "Handwoven silks, featherlight organzas and heirloom Banarasis — drapes that carry stories.",
};

export default function SareesPage() {
  return <CollectionPageView slug="sarees" />;
}
