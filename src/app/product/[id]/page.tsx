import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/ProductDetailView";
import { byId, CATEGORY_LABELS, IMG_BASE, PRODUCTS } from "@/data/catalog";
import { STORE_CONFIG } from "@/data/storeConfig";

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
  const canonicalPath = `/product/${product.id}`;
  return {
    title: product.name,
    description: product.desc,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${product.name} | ${STORE_CONFIG.name}`,
      description: product.desc,
      url: `${STORE_CONFIG.siteUrl}${canonicalPath}`,
      type: "website",
      images: [
        {
          url: `${IMG_BASE}${product.img}`,
          alt: product.name,
        },
      ],
    },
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

  const baseUrl = STORE_CONFIG.siteUrl;
  const categoryPath =
    product.cat === "accessories" ? "/shop?cat=accessories" : `/${product.cat}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.desc,
        image: `${baseUrl}${IMG_BASE}${product.img}`,
        sku: `SF-${String(product.id).padStart(4, "0")}`,
        category: `${CATEGORY_LABELS[product.cat]} > ${product.sub}`,
        brand: {
          "@type": "Brand",
          name: STORE_CONFIG.name,
        },
        material: product.fabric,
        offers: {
          "@type": "Offer",
          url: `${baseUrl}/product/${product.id}`,
          priceCurrency: "INR",
          price: product.price,
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: STORE_CONFIG.name,
          },
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviews,
          bestRating: 5,
          worstRating: 1,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: CATEGORY_LABELS[product.cat],
            item: `${baseUrl}${categoryPath}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: `${baseUrl}/product/${product.id}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailView product={product} related={related} thumbs={thumbs} />
    </>
  );
}
