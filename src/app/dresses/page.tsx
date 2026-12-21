import type { Metadata } from "next";
import { CollectionPageView } from "@/components/CollectionPageView";

export const metadata: Metadata = {
  title: "Dresses",
  description:
    "From sunlit maxis to candlelit gowns — dresses that move the way you do.",
};

export default function DressesPage() {
  return <CollectionPageView slug="dresses" />;
}
