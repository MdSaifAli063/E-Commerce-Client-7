import type { Metadata } from "next";
import { CollectionPageView } from "@/components/CollectionPageView";

export const metadata: Metadata = {
  title: "Kurtis",
  description:
    "Chikankari, linen and silk kurtis — heritage craft tailored for modern days.",
};

export default function KurtisPage() {
  return <CollectionPageView slug="kurtis" />;
}
