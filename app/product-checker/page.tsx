import ProductSearch from "@/components/ProductSearch";

export default function ProductCheckerPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-lichen">Before you buy</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mist sm:text-4xl">
          Product Carbon Impact Checker
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-mist/55">
          See the hidden carbon cost of everyday products before they reach your cart.
        </p>
      </div>

      <ProductSearch />
    </div>
  );
}
