"use client"

import { useState } from "react"

export default function AvailabilityCheck({ serviceId }) {
  const [date, setDate] = useState("2026-12-16")
  const [time, setTime] = useState("11:00")
  const [message, setMessage] = useState("")
  const [checking, setChecking] = useState(false)

  async function checkAvailability(event) {
    event.preventDefault()
    setChecking(true)
    setMessage("Checking availability…")

    try {
      const response = await fetch("/api/v1/booking/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId,
          branchId: "demo-branch",
          startsAt: `${date}T${time}:00+05:30`,
        }),
      })

      if (!response.ok) {
        const error = await response.json().catch(() => null)
        setMessage(
          error?.message || `Availability check failed (${response.status}).`,
        )
        return
      }

      const result = await response.json()
      setMessage(
        result.available
          ? "This demo slot is available."
          : "This demo slot is unavailable. Try another date or time.",
      )
    } catch {
      setMessage("Could not connect to the availability API. Try again.")
    } finally {
      setChecking(false)
    }
  }

  return (
    <form
      onSubmit={checkAvailability}
      className="mt-6 space-y-4 rounded-xl border p-5"
    >
      <p className="text-sm text-muted-foreground">
        Demo branch · India time (IST)
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Date
          <input
            type="date"
            required
            disabled={checking}
            value={date}
            onChange={(event) => {
              setDate(event.target.value)
              setMessage("")
            }}
            className="rounded-lg border bg-background px-3 py-2"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Time
          <input
            type="time"
            required
            disabled={checking}
            value={time}
            onChange={(event) => {
              setTime(event.target.value)
              setMessage("")
            }}
            className="rounded-lg border bg-background px-3 py-2"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={checking}
        className="rounded-lg bg-purple-950 px-5 py-2.5 font-semibold text-white hover:bg-purple-800 disabled:opacity-50"
      >
        {checking ? "Checking…" : "Check Availability"}
      </button>

      <p role="status" className="text-sm">{message}</p>
    </form>
  )
}