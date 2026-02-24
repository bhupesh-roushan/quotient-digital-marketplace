import { HoverBorderGradientDemoSmall } from "@/components/accertainity/sellingbuttonsmall";
import BuyerSell from "@/components/buyer/common/buyer-shell";
import { apiServerGet } from "@/lib/api/server";
import Link from "next/link";

type Product = {
  _id: string;
  title: string;
  price: number;
  slug: string;
  coverUrl: string | null;
};

type ProductRes = { ok: boolean; products: Product[] };

async function BuyerDiscoverPage() {
  const data = await apiServerGet<ProductRes>("/api/products");
  const products = data?.products ?? [];

  return (
    <BuyerSell>
      <main className="px-4 py-10 lg:px-[8vw]">
        <div className="mb-8 space-y-2  ">
          <h1 className="text-4xl leading-none tracking-tight md:text-5xl">
            Discover
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Browse digital products from different creators.
          </p>
        </div>

        {!products.length ? (
          <div className="rounded-none border border-border bg-card p-8">
            <p>No published products yet.</p>
          </div>
        ) : (
          <div className="@container ">
            <div className="grid grid-cols-2 gap-5 @xl:grid-cols-3 @3xl:grid-cols-4">
              {products.map((p) => (
                <div
                  key={p._id}
                  className="rounded-md border border-border overflow-hidden transition hover:-translate-y-0.5 p-5 shadow-md shadow-blue-500 bg-black"
                >
                  <Link href={`/discover/${p.slug}`} className="block">
                    <div className="relative aspect-square bg-muted rounded-t-lg">
                      {p.coverUrl ? (
                        <img
                          src={p.coverUrl}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover rounded-t-lg"
                        />
                      ) : null}
                      <div className="absolute left-3 top-3">
                        <span>
                          <HoverBorderGradientDemoSmall text="Preview"/>
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="p-4">
                    <Link href={`/discover/${p.slug}`} className="block">
                      <div className="line-clamp-2 text-base font-medium leading-snug">
                        {p.title}
                      </div>
                    </Link>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span >
                        <HoverBorderGradientDemoSmall text={`₹${p.price}`} />
                      </span>

                      <Link href={`/discover/${p.slug}`}>
                        <HoverBorderGradientDemoSmall text="View" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </BuyerSell>
  );
}

export default BuyerDiscoverPage;
