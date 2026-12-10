import Image from "next/image"
export default function ServiceGallery({ images }) {
    if (images.length === 0) return null

  return (
    <section
      aria-label="Service photos"
      className="mt-6 grid gap-4 sm:grid-cols-2"
    >
      {images.map((image) => (
        <div
          key={image.src}
          className="relative aspect-[4/3] overflow-hidden rounded-xl"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 350px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}
    </section>
  )
}