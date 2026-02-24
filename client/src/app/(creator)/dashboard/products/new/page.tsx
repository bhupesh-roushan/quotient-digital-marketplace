import { HoverBorderGradientDemo } from "@/components/accertainity/sellingbutton";
import NewProductForm from "@/components/creator/dashboard/products/new-product-form";
import Link from "next/link";

function CreatorAddNewProductPage() {
  const formId = "new-product-form";

  return (
    <main className="flex-1 overflow-y-auto ">
      <header className="fixed w-full top-0 z-20 flex flex-col gap-4  border-border  p-4 md:p-8 bg-none mb-5 ">
        <div className="flex items-center justify-between gap-2">
          <h1 className="line-clamp-2 hidden text-2xl font-semibold sm:block">
            Publish your product
          </h1>
          <div className="grid flex-1 grid-cols-2 gap-4 sm:flex sm:flex-none ">
            <Link href={"/dashboard/products"}>
              <HoverBorderGradientDemo text="Cancel" />
            </Link>

            <HoverBorderGradientDemo
  text="Save Draft"
  type="submit"
  form="new-product-form"
/>
          </div>
        </div>
      </header>
      <div>
        <NewProductForm formId={formId} />
      </div>
    </main>
  );
}

export default CreatorAddNewProductPage;
