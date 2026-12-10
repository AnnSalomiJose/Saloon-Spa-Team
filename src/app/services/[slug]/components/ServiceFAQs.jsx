export default function ServiceFAQs({ faqs }) {
    if (!faqs?.length) return null

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>

      <div className="mt-4 space-y-3">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="rounded-lg border p-4">
            <summary className="cursor-pointer font-medium">
              {question}
            </summary>
            <p className="mt-2">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
