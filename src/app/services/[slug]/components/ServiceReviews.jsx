
export default function ServiceReviews({ reviews }) {
  if (!reviews?.length) return null

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">Customer Reviews</h2>

      <ul className="mt-4 space-y-3">
        {reviews.map((review) => (
          <li key={review.id} className="rounded-lg border p-4">
            <p className="font-semibold">{review.author}</p>
            <p className="text-sm">{review.rating} out of 5</p>
            <p className="mt-2">{review.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}