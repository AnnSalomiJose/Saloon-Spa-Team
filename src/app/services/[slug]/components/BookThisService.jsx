import Link from "next/link"
export default function BookThisService({ slug }) {
  return (
    <Link
      href={{ pathname: "/book", query: { service: slug } }}
      className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#3D1A2E] px-5 py-2.5 text-center font-semibold text-white transition-colors hover:bg-[#562747]"
    >
      Book This Service
    </Link>
  )
}