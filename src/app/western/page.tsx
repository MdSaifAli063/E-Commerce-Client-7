import type { Metadata } from "next";
import { CollectionPageView } from "@/components/CollectionPageView";

export const metadata: Metadata = {
  title: "Western Wear",
  description:
    "Co-ords, tops and tailored sets in clean lines and quiet luxury.",
};

export default function WesternPage() {
  return <CollectionPageView slug="western" />;
}
