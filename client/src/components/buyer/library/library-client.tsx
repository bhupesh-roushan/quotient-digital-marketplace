"use client";

import { LibraryItem } from "@/app/(buyer)/library/page";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { apiClient } from "@/lib/api/client";
import Link from "next/link";
import { useState } from "react";
import { HoverBorderGradientDemoSmall } from "@/components/accertainity/sellingbuttonsmall";

type Asset = {
  _id: string;
  secureUrl: string;
  width: number;
  height: number;
  orderIndex: number;
};

type AssetRes = { ok: boolean; assets?: Asset[]; error?: string };

/* ✅ Hydration-safe fix (UI unchanged) */
function formatDate(input: string | null) {
  if (!input) return "-";

  return new Date(input).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;

function LibraryClient({ items }: { items: LibraryItem[] }) {
  const [open, setOpen] = useState(false);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState<LibraryItem | null>(null);

  async function openItem(item: LibraryItem) {
    setActive(item);
    setAssets([]);
    setOpen(true);

    try {
      setLoading(true);
      const { data } = await apiClient.get<AssetRes>(
        `/api/library/${item.productId}/assets`,
      );

      if (!data.ok) throw new Error("Failed to load assets");

      const sorted = (data.assets ?? []).sort(
        (a, b) => a.orderIndex - b.orderIndex,
      );

      setAssets(sorted);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {!items.length ? (
        <div className="mx-auto flex min-h-[60vh] max-w-lg items-center px-4 py-16">
          <Card className="p-8 w-full border bg-card shadow-sm">
            <h1 className="text-2xl font-semibold tracking-tight">
              You haven't bought any product yet
            </h1>
            <div className="mt-6">
              <Button asChild className="w-full rounded-lg h-12">
                <Link href="/discover">Back to Discover</Link>
              </Button>
            </div>
          </Card>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border">
          <div className="grid grid-cols-12 border-b px-4 py-3 text-xs font-medium text-muted-foreground">
            <div className="col-span-6">Title</div>
            <div className="col-span-3">Purchased</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-1" />
          </div>

          {items.map((libraryItem) => (
            <button
              key={libraryItem.productId}
              type="button"
              onClick={() => openItem(libraryItem)}
              className="grid w-full grid-cols-12 px-4 py-3 border-b text-left transition hover:bg-muted/40"
            >
              <div className="col-span-6 min-w-0">
                <div className="truncate font-medium">{libraryItem.title}</div>
              </div>

              <div className="col-span-3 text-sm text-white">
                {formatDate(libraryItem.paidAt)}
              </div>

              <div className="col-span-2 text-right font-semibold">
                INR {libraryItem.price}
              </div>

              <div className="col-span-1 flex justify-end">
                <span className="text-sm underline underline-offset-4 cursor-pointer">
                  View
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-none w-[46vw] md:w-[92vw] lg:w-[90vw] p-0 bg-black overflow-visible">
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="text-white">
                {active?.title ?? "List of Assets"}
              </DialogTitle>
            </DialogHeader>
          </div>

          <div className="px-6 pb-6 max-h-[72vh] overflow-y-auto">
            {loading ? (
              <div className="text-center text-white py-10">
                Loading assets...
              </div>
            ) : assets.length === 0 ? (
              <div className="text-center text-white py-10">
                No assets available
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {assets.map((asset) => (
                  <CardContainer key={asset._id} className="w-full group">
                    <CardBody className="relative h-20 mb-6 w-full bg-neutral-900 border border-white/10 rounded-lg p-3 transition duration-300 group-hover:scale-[1.03] group-hover:shadow-2xl group-hover:shadow-emerald-500/20 shadow-md shadow-violet-500">
                      <CardItem translateZ="150" className="w-full">
                        <img
                          src={asset.secureUrl}
                          className="w-full aspect-[16/10] object-cover rounded-md"
                          loading="lazy"
                          alt="asset"
                        />
                      </CardItem>

                      <div className="mt-2">
                        <CardItem
                          translateZ={120}
                          as="a"
                          href={`${API_BASE}/api/library/assets/${asset._id}/download`}
                          className="block w-full"
                        >
                          <HoverBorderGradientDemoSmall text="Download" />
                        </CardItem>
                      </div>
                    </CardBody>
                  </CardContainer>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default LibraryClient;
