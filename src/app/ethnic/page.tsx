import type { Metadata } from "next";
import { CollectionPageView } from "@/components/CollectionPageView";

export const metadata: Metadata = {
  title: "Ethnic Wear",
  description:
    "Anarkalis, shararas and lehengas adorned with hand embroidery and timeless artistry.",
};

export default function EthnicPage() {
  return <CollectionPageView slug="ethnic" />;
}
