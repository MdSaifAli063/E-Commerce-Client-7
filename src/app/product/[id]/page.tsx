import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/ProductDetailView";
import { byId, PRODUCTS } from "@/data/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = byId(Number(id));
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.desc,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = byId(Number(id));
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (x) => x.cat === product.cat && x.id !== product.id
  ).slice(0, 4);

  const thumbs = [
    product.img,
    ...PRODUCTS.filter((x) => x.id !== product.id && x.cat === product.cat)
      .slice(0, 3)
      .map((x) => x.img),
  ];

  return (
    <ProductDetailView product={product} related={related} thumbs={thumbs} />
  );
}
