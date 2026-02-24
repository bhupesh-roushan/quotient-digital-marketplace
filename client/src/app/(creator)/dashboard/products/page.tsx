import { apiServerGet } from "@/lib/api/server";
import Link from "next/link";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { HoverBorderGradientDemoSmall } from "@/components/accertainity/sellingbuttonsmall";
import { HoverBorderGradientDemo } from "@/components/accertainity/sellingbutton";

type ProductResponse = {
  ok: boolean;
  products: Array<{
    _id: string;
    title: string;
    price: number;
    visibility: string;
    stats: { assetCount: number };
  }>;
};

async function CreatorProductListPage() {
  const data = await apiServerGet<ProductResponse>("/api/creator/products");
  const products = data.products ?? [];

  return (
    <BackgroundBeamsWithCollision>
      {/* Important: relative + z-20 so content stays above beams */}
      <div className="relative z-20 w-full min-h-screen px-4 md:px-8 py-8 text-white ">
        {/* HEADER */}
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>

          <Link
            href="/dashboard/products/new"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md   px-5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <HoverBorderGradientDemo text="+ New Product" />
          </Link>
        </header>

        {/* BODY */}
        {!products.length ? (
          <div className="rounded-xl bg-white/10 p-6 backdrop-blur-md">
            <p className="text-sm text-white/70">No products yet</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p._id}
                className="rounded-xl bg-white/10 p-6 backdrop-blur-md transition duration-300 hover:bg-white/20 hover:scale-[1.02]"
              >
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/dashboard/products/${p._id}`}>
                    <h3 className="truncate text-base font-semibold">
                      {p.title}
                    </h3>
                  </Link>

                  <div className="text-sm text-white/70 whitespace-nowrap">
                    INR {p.price} · {p.stats.assetCount} assets
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm text-white/70 font-mono">
                    {p._id.slice(-6)}
                  </span>

                  <Link
                    href={`/dashboard/products/${p._id}`}
                    // className="inline-flex h-9 items-center justify-center rounded-md bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 px-4 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    <HoverBorderGradientDemoSmall text="Open" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </BackgroundBeamsWithCollision>
  );
}

export default CreatorProductListPage;
