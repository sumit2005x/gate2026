import Link from "next/link";
import { DigitalProduct } from "@/lib/types";

interface ProductCardProps {
  product: DigitalProduct;
  index?: number;
  featured?: boolean;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const indexStr = index !== undefined ? String(index + 1).padStart(2, "0") : null;
  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null;

  return (
    <Link href={`/p/${product.slug}`} className="group block text-left">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-rule bg-paper-2">
        <img
          src={product.coverUrl || "/covers/nat-master.svg"}
          alt={`Cover of ${product.title}`}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />

        {/* Index badge */}
        {indexStr && (
          <div className="absolute top-2.5 left-2.5 bg-paper/90 backdrop-blur-sm border border-rule px-2 py-0.5 rounded text-[10px] font-mono font-medium text-ink">
            {indexStr}
          </div>
        )}

        {/* Format badge */}
        <div className="absolute bottom-2.5 right-2.5 bg-paper/90 backdrop-blur-sm border border-rule text-ink px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider">
          {product.format?.toLowerCase().includes("bundle") || product.format?.toLowerCase().includes("zip") ? "BUNDLE" : "PDF"}
        </div>
      </div>

      {/* Meta and typography */}
      <div className="mt-3 space-y-1">
        <div className="flex items-center gap-1.5 text-xs text-muted font-mono">
          <span>{product.creatorName}</span>
          <span>·</span>
          <span>{product.category}</span>
        </div>

        <h3 className="line-clamp-2 text-sm sm:text-base font-semibold leading-snug text-ink group-hover:underline underline-offset-2">
          {product.title}
        </h3>

        <div className="pt-0.5 flex items-baseline gap-2 tabular-nums">
          <span className="font-serif text-xl sm:text-2xl font-bold leading-none text-ink">
            ₹{product.price}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <s className="font-sans text-xs text-muted line-through">
              ₹{product.compareAtPrice}
            </s>
          )}
          {discountPercent && (
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-medium ml-1">
              {discountPercent}% off
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
