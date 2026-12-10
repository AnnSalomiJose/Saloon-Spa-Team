const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

export default function ServicePrice({ price, durationMinutes }){
  return (
    <p className="mt-6 font-semibold">
      {priceFormatter.format(price)} · {durationMinutes} minutes
    </p>
  )
}