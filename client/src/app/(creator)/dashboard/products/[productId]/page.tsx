import { HoverBorderGradientDemo } from "@/components/accertainity/sellingbutton";
import ProductEditor from "@/components/creator/dashboard/products/product-editor/product-editor";
import { apiServerGet } from "@/lib/api/server";
import { AssetsRes, ProductRes } from "@/lib/types/product";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BackgroundBeams } from "@/components/ui/background-beams";

async function ProductEditorPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  const [productResponse, assetResponse] = await Promise.all([
    apiServerGet<ProductRes>(`/api/creator/products/${productId}`),
    apiServerGet<AssetsRes>(`/api/creator/products/${productId}/assets`),
  ]);

  if (!productResponse.ok) {
    redirect("/dashboard/products");
  }

  return (
    <main className="relative flex-1 overflow-y-auto bg-neutral-950 min-h-screen">
      {/* Background Beams Layer */}
      <BackgroundBeams />

      {/* Content Layer */}
      <div className="relative z-10">
        <header className="sticky top-0 z-20 flex flex-col gap-4   p-4 md:p-8 ">
          <div className="flex items-center justify-between gap-2">
            <h1 className="line-clamp-2 hidden text-2xl font-semibold sm:block text-white">
              Product Details
            </h1>

            <div className="grid flex-1 grid-cols-2 gap-2 sm:flex sm:flex-none md:-my-2">
              <Link
                href={"/dashboard/products"}
                className="inline-flex h-9 items-center justify-center gap-2 rounded-none px-4 text-sm font-medium"
              >
                <HoverBorderGradientDemo text="Back" />
              </Link>
            </div>
          </div>
        </header>

        <section className="p-4 md:p-8">
          <div className="rounded-xl   border border-neutral-800 p-6">
            <ProductEditor
              productId={productId}
              initialProduct={productResponse.product}
              initialAssets={assetResponse.ok ? assetResponse.assets : []}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default ProductEditorPage;