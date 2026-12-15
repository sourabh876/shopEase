
import { useEffect, useMemo, useState } from 'react'
import { getOptimizedImageUrl } from '../utils/imageUrl'

function ProductImageCarousel({
  productImages = [],
  fallbackImage = '',
  productName = 'Product'
}) {
  // Support both new gallery products and older single-image products.
  const images = useMemo(() => {
    if (productImages.length > 0) {
      return productImages.filter((image) => image?.url)
    }

    return fallbackImage ? [{ url: fallbackImage }] : []
  }, [productImages, fallbackImage])

  const [activeIndex, setActiveIndex] = useState(0)

  // Reset the selected image when a different product is displayed.
  useEffect(() => {
    setActiveIndex(0)
  }, [images])

  if (images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        No product image available
      </div>
    )
  }

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    )
  }

  const showNext = () => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    )
  }

  const activeImage = images[activeIndex]

  return (
    <div className="w-full space-y-4">

      {/* Main image */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white">

        <img
          key={activeImage.url}
          src={getOptimizedImageUrl(activeImage.url, 1000)}
          alt={`${productName} - Image ${activeIndex + 1}`}
          className="aspect-square w-full object-contain p-4 sm:p-8"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />

        {/* Image counter */}
        <span className="absolute bottom-4 right-4 rounded-full bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-white">
          {activeIndex + 1} / {images.length}
        </span>

        {/* Previous and next buttons */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-slate-800 shadow-md transition hover:bg-violet-600 hover:text-white"
            >
              &#8592;
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-slate-800 shadow-md transition hover:bg-violet-600 hover:text-white"
            >
              &#8594;
            </button>
          </>
        )}
      </div>

      {/* Thumbnail gallery */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={image.publicId || image.url}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={activeIndex === index}
              className={`shrink-0 overflow-hidden rounded-xl border-2 transition ${
                activeIndex === index
                  ? 'border-violet-600 ring-2 ring-violet-100'
                  : 'border-slate-200 hover:border-slate-400'
              }`}
            >
              <img
                src={getOptimizedImageUrl(image.url, 180)}
                alt={`${productName} thumbnail ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 object-cover sm:h-24 sm:w-24"
              />
            </button>
          ))}
        </div>
      )}

    </div>
  )
}

export default ProductImageCarousel
