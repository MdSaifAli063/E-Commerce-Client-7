import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Skanda Fashions — celebrating elegance, style and every woman with traditional and contemporary collections.",
};

export default function AboutPage() {
  return <AboutContent />;
}
