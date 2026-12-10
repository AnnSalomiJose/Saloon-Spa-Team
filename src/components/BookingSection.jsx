
"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { SPA_TIME_SLOTS } from "@/lib/spa-catalog";

const STEPS = [
  "Select Treatment",
  "Choose Branch",
  "Date & Time",
  "Your Details",
  "Confirm Booking",
];

const initialCustomer = {
  name: "",
  email: "",
  phone: "",
  notes: "",
};

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDefaultDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return formatLocalDate(date);
}

function getTodayDate() {
  return formatLocalDate(new Date());
}

function formatDuration(minutes) {
  if (!minutes) return "";

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours && remainingMinutes) {
    return `${hours} hr ${remainingMinutes} min`;
  }

  if (hours) return `${hours} hr`;

  return `${minutes} min`;
}

function getItemPrice(item) {
  return Number(item?.salePrice ?? item?.price ?? 0);
}

function getAvailableSlots() {
  return SPA_TIME_SLOTS.map((slot) => ({
    slot,
    available: true,
  }));
}

export function BookingSection({
  treatments = [],
  packages = [],
  branches = [],
  therapists = [],
  preselection,
}) {
  const safeTreatments = Array.isArray(treatments) ? treatments : [];
  const safePackages = Array.isArray(packages) ? packages : [];
  const safeBranches = Array.isArray(branches) ? branches : [];
  const safeTherapists = Array.isArray(therapists) ? therapists : [];

  const [currentStep, setCurrentStep] = useState(1);

  const [itemType, setItemType] = useState("TREATMENT");
  const [selectedItemId, setSelectedItemId] = useState("");

  const [branchId, setBranchId] = useState("");
  const [therapistId, setTherapistId] = useState("");

  const [bookingDate, setBookingDate] = useState(getDefaultDate());
  const [timeSlot, setTimeSlot] = useState("11:00 AM");

  const [customer, setCustomer] = useState(initialCustomer);

  const [slots, setSlots] = useState(getAvailableSlots());
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successBooking, setSuccessBooking] = useState(null);

  const selectedItem = useMemo(() => {
    const source =
      itemType === "PACKAGE" ? safePackages : safeTreatments;

    return source.find(
      (item) => String(item.id) === String(selectedItemId)
    );
  }, [itemType, selectedItemId, safePackages, safeTreatments]);

  const selectedBranch = useMemo(
    () =>
      safeBranches.find(
        (branch) => String(branch.id) === String(branchId)
      ),
    [safeBranches, branchId]
  );

  const selectedTherapist = useMemo(
    () =>
      safeTherapists.find(
        (therapist) => String(therapist.id) === String(therapistId)
      ),
    [safeTherapists, therapistId]
  );

  const availableTherapists = useMemo(() => {
    return safeTherapists.filter((therapist) => {
      if (!therapist.isAvailable) return false;

      if (
        therapist.branchId &&
        branchId &&
        String(therapist.branchId) !== String(branchId)
      ) {
        return false;
      }

      return true;
    });
  }, [safeTherapists, branchId]);

  const selectedSlot = slots.find(
    (slot) => slot.slot === timeSlot && slot.available
  );

  const totalPrice = getItemPrice(selectedItem);

  // Apply treatment/package/branch/therapist preselection.
  useEffect(() => {
    if (!preselection) return;

    if (preselection.itemType) {
      setItemType(preselection.itemType);
    }

    if (preselection.treatmentId) {
      setSelectedItemId(String(preselection.treatmentId));
    }

    if (preselection.packageId) {
      setSelectedItemId(String(preselection.packageId));
    }

    if (preselection.branchId) {
      setBranchId(String(preselection.branchId));
    }

    if (preselection.therapistId) {
      setTherapistId(String(preselection.therapistId));
    }

    setCurrentStep(1);
  }, [preselection]);

  // Select the first available branch when branches load.
  useEffect(() => {
    if (!branchId && safeBranches.length > 0) {
      setBranchId(String(safeBranches[0].id));
    }
  }, [safeBranches, branchId]);

  // Clear therapist selection if the selected therapist is not
  // available for the selected branch.
  useEffect(() => {
    if (!therapistId) return;

    const validTherapist = availableTherapists.some(
      (therapist) => String(therapist.id) === String(therapistId)
    );

    if (!validTherapist) {
      setTherapistId("");
    }
  }, [availableTherapists, therapistId]);

  // Fetch available time slots whenever booking details change.
  useEffect(() => {
    if (!bookingDate || !branchId) return;

    const controller = new AbortController();

    async function fetchAvailability() {
      setLoadingSlots(true);
      setError("");

      try {
        const params = new URLSearchParams({
          date: bookingDate,
          branchId: String(branchId),
        });

        if (therapistId) {
          params.set("therapistId", String(therapistId));
        }

        const response = await fetch(
          `/api/bookings/availability?${params.toString()}`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load available time slots.");
        }

        const data = await response.json();

        const receivedSlots = Array.isArray(data)
          ? data
          : data.slots || data.availability || [];

        const normalizedSlots = receivedSlots.map((slot) => {
          if (typeof slot === "string") {
            return {
              slot,
              available: true,
            };
          }

          return {
            slot: slot.slot || slot.time,
            available: Boolean(
              slot.available ?? slot.isAvailable
            ),
          };
        }).filter((slot) => slot.slot);

        setSlots(normalizedSlots);

        setTimeSlot((previousSlot) => {
          const stillAvailable = normalizedSlots.some(
            (slot) =>
              slot.slot === previousSlot && slot.available
          );

          if (stillAvailable) return previousSlot;

          return (
            normalizedSlots.find((slot) => slot.available)?.slot || ""
          );
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setSlots([]);
          setTimeSlot("");
          setError(err.message || "Unable to load availability.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingSlots(false);
        }
      }
    }

    fetchAvailability();

    return () => controller.abort();
  }, [bookingDate, branchId, therapistId]);

  function updateCustomer(field, value) {
    setCustomer((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function validateStep(step) {
    setError("");

    if (step === 1) {
      if (!selectedItemId || !selectedItem) {
        setError("Please select a treatment or package.");
        return false;
      }
    }

    if (step === 2) {
      if (!branchId) {
        setError("Please select a branch.");
        return false;
      }
    }

    if (step === 3) {
      if (!bookingDate || bookingDate < getTodayDate()) {
        setError("Please select a valid booking date.");
        return false;
      }

      if (!timeSlot) {
        setError("Please select a time slot.");
        return false;
      }

      if (loadingSlots) {
        setError("Please wait while availability is loading.");
        return false;
      }

      if (!selectedSlot) {
        setError("This time slot is no longer available. Please select another.");
        return false;
      }
    }

    if (step === 4) {
      if (!customer.name.trim()) {
        setError("Please enter your name.");
        return false;
      }

      if (!customer.email.trim()) {
        setError("Please enter your email.");
        return false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(customer.email)) {
        setError("Please enter a valid email address.");
        return false;
      }

      if (!customer.phone.trim()) {
        setError("Please enter your phone number.");
        return false;
      }

      const phonePattern = /^[0-9+\-\s]{7,15}$/;

      if (!phonePattern.test(customer.phone)) {
        setError("Please enter a valid phone number.");
        return false;
      }
    }

    return true;
  }

  function handleNext() {
    if (!validateStep(currentStep)) return;

    setCurrentStep((previous) => Math.min(previous + 1, 5));
  }

  function handlePrevious() {
    setError("");
    setCurrentStep((previous) => Math.max(previous - 1, 1));
  }

  async function handleConfirmBooking() {
    if (!validateStep(3) || !validateStep(4)) return;

    if (!selectedItem || !selectedBranch) {
      setError("Please check your selected treatment and branch.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const bookingPayload = {
        itemType,
        treatmentId:
          itemType === "TREATMENT" ? selectedItemId : null,
        packageId:
          itemType === "PACKAGE" ? selectedItemId : null,
        branchId,
        therapistId: therapistId || null,
        date: bookingDate,
        timeSlot,
        customerName: customer.name.trim(),
        customerEmail: customer.email.trim(),
        customerPhone: customer.phone.trim(),
        notes: customer.notes.trim(),
      };

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingPayload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Booking could not be completed. Please try again."
        );
      }

      setSuccessBooking(data.booking || data);
      setCurrentStep(5);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (successBooking) {
    return (
      <section
        id="booking"
        className="bg-[#FFF8F2] px-4 py-20 sm:px-6"
      >
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-xl sm:p-12">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#5F7A68]/10 text-4xl text-[#5F7A68]">
            ✓
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#B76E79]">
            Booking successful
          </p>

          <h2 className="mb-4 font-serif text-3xl text-[#3D1A2E] sm:text-4xl">
            Thank You for Choosing Aurelia
          </h2>

          <p className="mb-8 text-gray-600">
            Your booking request has been submitted successfully.
          </p>

          <div className="space-y-3 rounded-2xl bg-[#FFF8F2] p-6 text-left">
            <p className="text-sm text-gray-500">Booking reference</p>

            <p className="break-all font-semibold text-[#3D1A2E]">
              {successBooking.bookingNumber ||
                successBooking.bookingId ||
                successBooking.id ||
                "Booking confirmed"}
            </p>

            <div className="my-4 border-t border-[#E8DDD6]" />

            <p>
              <span className="font-semibold">Treatment:</span>{" "}
              {selectedItem?.name}
            </p>

            <p>
              <span className="font-semibold">Branch:</span>{" "}
              {selectedBranch?.name}
            </p>

            <p>
              <span className="font-semibold">Date:</span>{" "}
              {bookingDate}
            </p>

            <p>
              <span className="font-semibold">Time:</span>{" "}
              {timeSlot}
            </p>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            We look forward to welcoming you.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="booking"
      className="scroll-mt-20 bg-[#FFF8F2] px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#B76E79]">
            Your wellness journey
          </p>

          <h2 className="font-serif text-3xl text-[#3D1A2E] sm:text-5xl">
            Book Your Experience
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Choose your treatment, select your preferred time,
            and let us take care of the rest.
          </p>
        </div>

        {/* Step indicator */}
        <div className="mb-10 grid grid-cols-5 gap-2">
          {STEPS.map((step, index) => {
            const stepNumber = index + 1;
            const active = currentStep === stepNumber;
            const completed = currentStep > stepNumber;

            return (
              <div key={step} className="text-center">
                <div
                  className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                    active || completed
                      ? "bg-[#3D1A2E] text-white"
                      : "bg-white text-gray-500"
                  }`}
                >
                  {completed ? "✓" : stepNumber}
                </div>

                <p
                  className={`hidden text-xs sm:block ${
                    active
                      ? "font-semibold text-[#3D1A2E]"
                      : "text-gray-500"
                  }`}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div className="rounded-3xl bg-white p-5 shadow-lg sm:p-8">
            {/* Step 1 */}
            {currentStep === 1 && (
              <div>
                <h3 className="mb-6 font-serif text-2xl text-[#3D1A2E]">
                  Choose Your Experience
                </h3>

                <div className="mb-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setItemType("TREATMENT");
                      setSelectedItemId("");
                    }}
                    className={`rounded-full px-5 py-2 text-sm font-medium ${
                      itemType === "TREATMENT"
                        ? "bg-[#3D1A2E] text-white"
                        : "bg-[#FFF8F2] text-[#3D1A2E]"
                    }`}
                  >
                    Treatments
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setItemType("PACKAGE");
                      setSelectedItemId("");
                    }}
                    className={`rounded-full px-5 py-2 text-sm font-medium ${
                      itemType === "PACKAGE"
                        ? "bg-[#3D1A2E] text-white"
                        : "bg-[#FFF8F2] text-[#3D1A2E]"
                    }`}
                  >
                    Packages
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {(itemType === "TREATMENT"
                    ? safeTreatments
                    : safePackages
                  ).map((item) => {
                    const selected =
                      String(selectedItemId) === String(item.id);

                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() =>
                          setSelectedItemId(String(item.id))
                        }
                        className={`overflow-hidden rounded-2xl border text-left transition ${
                          selected
                            ? "border-[#B76E79] ring-2 ring-[#B76E79]/30"
                            : "border-[#E8DDD6] hover:border-[#B76E79]"
                        }`}
                      >
                        {item.imageUrl && (
                          <div className="relative h-40 w-full">
                            <Image
                              src={item.imageUrl}
                              alt={item.name || "Spa experience"}
                              fill
                              sizes="(max-width: 640px) 100vw, 50vw"
                              className="object-cover"
                            />
                          </div>
                        )}

                        <div className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="font-serif text-lg text-[#3D1A2E]">
                              {item.name}
                            </h4>

                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                                selected
                                  ? "border-[#3D1A2E] bg-[#3D1A2E] text-white"
                                  : "border-gray-300"
                              }`}
                            >
                              {selected ? "✓" : ""}
                            </span>
                          </div>

                          {item.shortDescription && (
                            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                              {item.shortDescription}
                            </p>
                          )}

                          {item.description && (
                            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                              {item.description}
                            </p>
                          )}

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                            {item.duration && (
                              <span className="text-gray-500">
                                {formatDuration(item.duration)}
                              </span>
                            )}

                            <span className="font-semibold text-[#3D1A2E]">
                              ₹{getItemPrice(item).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {(itemType === "TREATMENT"
                  ? safeTreatments
                  : safePackages
                ).length === 0 && (
                  <p className="rounded-xl bg-[#FFF8F2] p-6 text-center text-gray-500">
                    No {itemType.toLowerCase()}s are currently available.
                  </p>
                )}
              </div>
            )}

            {/* Step 2 */}
            {currentStep === 2 && (
              <div>
                <h3 className="mb-6 font-serif text-2xl text-[#3D1A2E]">
                  Select Branch & Therapist
                </h3>

                <div className="mb-7">
                  <label className="mb-2 block text-sm font-semibold text-[#3D1A2E]">
                    Choose a branch
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {safeBranches.map((branch) => (
                      <button
                        type="button"
                        key={branch.id}
                        onClick={() =>
                          setBranchId(String(branch.id))
                        }
                        className={`rounded-2xl border p-4 text-left ${
                          String(branchId) === String(branch.id)
                            ? "border-[#B76E79] bg-[#FFF8F2]"
                            : "border-[#E8DDD6]"
                        }`}
                      >
                        <p className="font-semibold text-[#3D1A2E]">
                          {branch.name}
                        </p>

                        {branch.address && (
                          <p className="mt-1 text-sm text-gray-500">
                            {branch.address}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#3D1A2E]">
                    Choose a therapist (optional)
                  </label>

                  <select
                    value={therapistId}
                    onChange={(event) =>
                      setTherapistId(event.target.value)
                    }
                    className="w-full rounded-xl border border-[#E8DDD6] bg-white px-4 py-3 text-sm outline-none focus:border-[#B76E79]"
                  >
                    <option value="">Any available therapist</option>

                    {availableTherapists.map((therapist) => (
                      <option
                        key={therapist.id}
                        value={therapist.id}
                      >
                        {therapist.name}
                        {therapist.title
                          ? ` - ${therapist.title}`
                          : ""}
                      </option>
                    ))}
                  </select>

                  {availableTherapists.length === 0 && (
                    <p className="mt-2 text-xs text-gray-500">
                      No therapist information is available for this branch.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3 */}
            {currentStep === 3 && (
              <div>
                <h3 className="mb-6 font-serif text-2xl text-[#3D1A2E]">
                  Choose Date & Time
                </h3>

                <div className="mb-7">
                  <label className="mb-2 block text-sm font-semibold text-[#3D1A2E]">
                    Booking date
                  </label>

                  <input
                    type="date"
                    min={getTodayDate()}
                    value={bookingDate}
                    onChange={(event) => {
                      setBookingDate(event.target.value);
                      setTimeSlot("");
                    }}
                    className="w-full rounded-xl border border-[#E8DDD6] px-4 py-3 outline-none focus:border-[#B76E79] sm:max-w-sm"
                  />
                </div>

                <div className="mb-4 flex items-center justify-between">
                  <label className="text-sm font-semibold text-[#3D1A2E]">
                    Available time slots
                  </label>

                  {loadingSlots && (
                    <span className="text-xs text-gray-500">
                      Checking availability...
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {slots.map((slot) => (
                    <button
                      type="button"
                      key={slot.slot}
                      disabled={!slot.available || loadingSlots}
                      onClick={() => setTimeSlot(slot.slot)}
                      className={`rounded-xl border px-3 py-3 text-sm transition ${
                        !slot.available
                          ? "cursor-not-allowed border-gray-100 bg-gray-100 text-gray-400"
                          : timeSlot === slot.slot
                            ? "border-[#3D1A2E] bg-[#3D1A2E] text-white"
                            : "border-[#E8DDD6] text-[#3D1A2E] hover:border-[#B76E79]"
                      }`}
                    >
                      {slot.slot}
                      {!slot.available && (
                        <span className="mt-1 block text-xs">
                          Unavailable
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {!loadingSlots && slots.length === 0 && (
                  <p className="mt-4 rounded-xl bg-[#FFF8F2] p-4 text-sm text-gray-500">
                    No time slots are available for this date.
                  </p>
                )}

                <p className="mt-4 text-xs text-gray-500">
                  Availability is checked using your selected branch,
                  date and therapist.
                </p>
              </div>
            )}

            {/* Step 4 */}
            {currentStep === 4 && (
              <div>
                <h3 className="mb-6 font-serif text-2xl text-[#3D1A2E]">
                  Your Details
                </h3>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#3D1A2E]">
                      Full name *
                    </label>

                    <input
                      type="text"
                      value={customer.name}
                      onChange={(event) =>
                        updateCustomer("name", event.target.value)
                      }
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-[#E8DDD6] px-4 py-3 outline-none focus:border-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#3D1A2E]">
                      Email address *
                    </label>

                    <input
                      type="email"
                      value={customer.email}
                      onChange={(event) =>
                        updateCustomer("email", event.target.value)
                      }
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-[#E8DDD6] px-4 py-3 outline-none focus:border-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#3D1A2E]">
                      Phone number *
                    </label>

                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(event) =>
                        updateCustomer("phone", event.target.value)
                      }
                      placeholder="Enter your phone number"
                      className="w-full rounded-xl border border-[#E8DDD6] px-4 py-3 outline-none focus:border-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#3D1A2E]">
                      Special requests (optional)
                    </label>

                    <textarea
                      rows={4}
                      value={customer.notes}
                      onChange={(event) =>
                        updateCustomer("notes", event.target.value)
                      }
                      placeholder="Any preferences or special requests?"
                      className="w-full resize-none rounded-xl border border-[#E8DDD6] px-4 py-3 outline-none focus:border-[#B76E79]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5 */}
            {currentStep === 5 && (
              <div>
                <h3 className="mb-6 font-serif text-2xl text-[#3D1A2E]">
                  Review Your Booking
                </h3>

                <div className="space-y-4 rounded-2xl bg-[#FFF8F2] p-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      Experience
                    </p>
                    <p className="mt-1 font-semibold text-[#3D1A2E]">
                      {selectedItem?.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      Branch
                    </p>
                    <p className="mt-1 font-semibold text-[#3D1A2E]">
                      {selectedBranch?.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      Therapist
                    </p>
                    <p className="mt-1 font-semibold text-[#3D1A2E]">
                      {selectedTherapist?.name || "Any available therapist"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      Date & time
                    </p>
                    <p className="mt-1 font-semibold text-[#3D1A2E]">
                      {bookingDate} at {timeSlot}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      Customer
                    </p>
                    <p className="mt-1 font-semibold text-[#3D1A2E]">
                      {customer.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {customer.email}
                    </p>
                    <p className="text-sm text-gray-600">
                      {customer.phone}
                    </p>
                  </div>

                  <div className="border-t border-[#E8DDD6] pt-4">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#3D1A2E]">
                        Total amount
                      </span>

                      <span className="text-xl font-bold text-[#3D1A2E]">
                        ₹{totalPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-gray-500">
                  Please check your details before confirming your booking.
                </p>
              </div>
            )}

            {/* Error message */}
            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Navigation buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DDD6] pt-6">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 1 || submitting}
                className="rounded-full border border-[#3D1A2E] px-6 py-3 text-sm font-semibold text-[#3D1A2E] transition hover:bg-[#FFF8F2] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Back
              </button>

              {currentStep < 4 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-full bg-[#3D1A2E] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#5A2944]"
                >
                  Continue
                </button>
              )}

              {currentStep === 4 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-full bg-[#3D1A2E] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#5A2944]"
                >
                  Review Booking
                </button>
              )}

              {currentStep === 5 && (
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  disabled={submitting || loadingSlots || !selectedSlot}
                  className="rounded-full bg-[#3D1A2E] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#5A2944] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitting ? "Confirming..." : "Confirm Booking"}
                </button>
              )}
            </div>
          </div>

          {/* Booking summary */}
          <aside className="rounded-3xl bg-[#3D1A2E] p-6 text-white shadow-lg">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9B7A9]">
              Your selection
            </p>

            <h3 className="mb-6 font-serif text-2xl">
              Booking Summary
            </h3>

            {selectedItem ? (
              <div className="space-y-4">
                {selectedItem.imageUrl && (
                  <div className="relative h-40 overflow-hidden rounded-2xl">
                    <Image
                      src={selectedItem.imageUrl}
                      alt={selectedItem.name || "Selected experience"}
                      fill
                      sizes="340px"
                      className="object-cover"
                    />
                  </div>
                )}

                <div>
                  <p className="text-xs text-[#D9B7A9]">Experience</p>
                  <p className="mt-1 font-semibold">
                    {selectedItem.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#D9B7A9]">Branch</p>
                  <p className="mt-1">
                    {selectedBranch?.name || "Not selected"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#D9B7A9]">Date</p>
                  <p className="mt-1">{bookingDate}</p>
                </div>

                <div>
                  <p className="text-xs text-[#D9B7A9]">Time</p>
                  <p className="mt-1">{timeSlot || "Not selected"}</p>
                </div>

                <div className="border-t border-white/20 pt-5">
                  <p className="text-xs text-[#D9B7A9]">Total</p>
                  <p className="mt-1 text-2xl font-bold">
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-white/70">
                Select a treatment or package to see your booking summary.
              </p>
            )}

            <div className="mt-8 border-t border-white/20 pt-5">
              <p className="text-sm leading-6 text-white/70">
                Relax, rejuvenate and restore. Your wellness experience
                begins with Aurelia.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
