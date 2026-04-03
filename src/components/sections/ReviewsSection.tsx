import { useTranslations } from "next-intl";
import { REVIEWS } from "@/lib/constants";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < rating ? "#f59e0b" : "#e2e8f0"}
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const t = useTranslations();

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-text mb-4">
            {t("reviews.title")}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {t("reviews.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-bg rounded-2xl p-6 border border-border hover:shadow-sm transition-shadow"
            >
              {/* Quote icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-primary/20 mb-3" aria-hidden="true">
                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
              </svg>

              <p className="text-text text-sm leading-relaxed mb-4 line-clamp-4">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="mt-auto pt-4 border-t border-border">
                <StarRating rating={review.rating} />
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-semibold text-text text-sm">{review.name}</span>
                  <span className="text-xs text-text-muted">{review.route}</span>
                </div>
                <div className="text-xs text-text-muted mt-0.5">{review.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
