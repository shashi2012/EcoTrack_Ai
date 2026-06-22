"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Car as CarIcon } from "lucide-react";

interface Product {
  _id: string;
  name: string;
  category: string;
  carbonFootprint: number;
  impact: string[];
  equivalentKm: number;
}

export default function ProductSearch() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setProducts(data.products ?? []);
      } catch (err) {
        if ((err as Error).name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <div className="relative mb-8">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-mist/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a product — iPhone, Jeans, Refrigerator..."
          className="w-full rounded-full border border-mist/10 bg-bark py-3.5 pl-12 pr-4 text-sm text-mist outline-none focus:border-lichen/40"
        />
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass h-44 animate-pulse rounded-3xl" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center">
          <p className="text-mist/60">No products match "{query}". Try a different search.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="glass rounded-3xl p-6 transition hover:border-lichen/30"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-mist/45">{product.category}</p>
                  <h3 className="mt-1 font-display text-lg font-medium text-mist">{product.name}</h3>
                </div>
                <span className="rounded-full bg-clay/15 px-3 py-1 font-mono text-sm font-semibold text-clay-light">
                  {product.carbonFootprint} kg
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-mist/5 px-3 py-2 text-xs text-mist/60">
                <CarIcon size={14} className="text-moss-light" />
                Equivalent to {product.equivalentKm} km of car travel
              </div>

              <div className="mt-4">
                <p className="mb-1.5 text-xs uppercase tracking-wide text-mist/40">Impact</p>
                <div className="flex flex-wrap gap-1.5">
                  {product.impact.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-mist/10 px-2.5 py-1 text-xs text-mist/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
