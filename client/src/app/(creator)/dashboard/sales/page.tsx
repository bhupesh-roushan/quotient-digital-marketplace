import { apiServerGet } from "@/lib/api/server";
import { BackgroundBeams } from "@/components/ui/background-beams";

type Sale = {
  productTitle: string;
  buyerEmail?: string;
  buyerName?: string;
  amount: number;
  currency: "INR";
  paidAt: string | null;
};

function formatDate(input: string | null) {
  if (!input) return "-";
  return new Date(input).toLocaleDateString();
}

type SalesRes = { ok: boolean; sales: Sale[]; error?: string };

export default async function CreatorSalesPage() {
  const data = await apiServerGet<SalesRes>("/api/creator/sales");
  const sales = data.sales ?? [];

  return (
    <main className="relative min-h-screen bg-neutral-950 flex-1 overflow-y-auto">
      {/* Background */}
      <BackgroundBeams />

      {/* Content Layer */}
      <div className="relative z-10">
        <header className="sticky top-0 z-20 bg-transparent p-4 md:p-8 ">
          <h1 className="text-2xl font-semibold text-white">Sales</h1>
        </header>

        <section className="p-4 md:p-8">
          {sales.length === 0 ? (
            <div className="rounded-xl border border-neutral-800 bg-black/60 backdrop-blur-lg p-6">
              <p className="text-sm text-neutral-400">No Sales yet</p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-neutral-800 bg-black/60 backdrop-blur-lg">
              {/* Table Header */}
              <div className="grid grid-cols-12 border-b border-neutral-800 px-4 py-3 text-xs font-medium text-neutral-400">
                <div className="col-span-5">Product</div>
                <div className="col-span-3">Buyer</div>
                <div className="col-span-2 text-right">Amount</div>
                <div className="col-span-2 text-right">Paid at</div>
              </div>

              {/* Table Rows */}
              {sales.map((saleItem, idx) => (
                <div
                  key={`${saleItem.productTitle}-${idx}`}
                  className="grid grid-cols-12 items-center border-b border-neutral-800 px-4 py-3 hover:bg-white/5 transition"
                >
                  <div className="col-span-5 text-sm font-medium text-white">
                    {saleItem.productTitle}
                  </div>

                  <div className="col-span-3 text-sm text-neutral-300">
                    {saleItem.buyerName ?? "-"}
                  </div>

                  <div className="col-span-2 text-right text-sm font-medium text-emerald-400">
                    ₹ {saleItem.amount}
                  </div>

                  <div className="col-span-2 text-right text-sm text-neutral-300">
                    {formatDate(saleItem.paidAt)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
