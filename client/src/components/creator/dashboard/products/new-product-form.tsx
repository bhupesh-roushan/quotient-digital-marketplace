"use client";

import { Input } from "@/components/ui/input";
import { apiClient } from "@/lib/api/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { HoverBorderGradientDemo } from "@/components/accertainity/sellingbutton";

function NewProductForm({ formId }: { formId: string }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(100);
  const [loading, setLoading] = useState(false);

  async function onNewProductFormSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await apiClient.post("/api/creator/products", {
        title,
        price,
      });

      if (res?.data?.ok) {
        router.push("/dashboard/products");
        router.refresh();
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-screen w-full  bg-neutral-950 relative flex flex-col items-center justify-center antialiased">
      <form
        id={formId}
        onSubmit={onNewProductFormSubmit}
        className="max-w-2xl w-full mx-auto p-6 relative z-10"
      >
        <h1 className="text-2xl md:text-3xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 text-center font-bold mb-8">
          Create New Product
        </h1>

        <div className="space-y-6 ">
          <fieldset className="space-y-2">
            <legend className="text-neutral-300">Product Name</legend>
            <Input
              placeholder="Name of your digital product"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              className="h-10 rounded-lg border border-neutral-800 bg-neutral-950 text-white placeholder:text-neutral-600 focus:ring-2 focus:ring-teal-500"
            />
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-neutral-300">Price</legend>
            <Input
              placeholder="Price of your digital product"
              value={price}
              type="number"
              min={1}
              onChange={(e) => setPrice(Number(e.target.value))}
              disabled={loading}
              className="h-10 rounded-lg border border-neutral-800 bg-neutral-950 text-white placeholder:text-neutral-600 focus:ring-2 focus:ring-teal-500"
            />
          </fieldset>

          <HoverBorderGradientDemo
  text={loading ? "Creating..." : "Create Product"}
  type="submit"
  disabled={loading}
  className="w-full"
/>

          
        </div>
        
      </form>

      

      <BackgroundBeams />
    </div>
  );
}

export default NewProductForm;