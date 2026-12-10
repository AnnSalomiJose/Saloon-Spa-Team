
"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { SPA_TIME_SLOTS } from "@/lib/spa-catalog";

// Get a date using local time. Called after mounting or from user actions.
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

// Format price in Indian Rupees
function formatPrice(price) {
  return `₹${Number(price || 0).toLocaleString("en-IN")}`;
}

const STEPS = [
  { number: 1, title: "Service" },
  { number: 2, title: "Branch & Therapist" },
  { number: 3, title: "Date & Time" },
  { number: 4, title: "Your Details" },
  { number: 5, title: "Review & Confirm" },
];

const inputClass =
  "mt-1.5 w-full rounded-2xl border border-[#C9A86A]/40 bg-[#FFF8F2] px-4 py-3 text-sm text-[#231A1E] focus:border-[#B76E79] focus:outline-none";

const primaryButtonClass =
  "rounded-full bg-[#3D1A2E] px-7 py-3 text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]";

const secondaryButtonClass =
  "rounded-full border border-[#C9A86A]/50 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#3D1A2E] uppercase transition-colors hover:bg-[#FFF8F2]";

export function BookingSection({
  treatments = [],
  packages = [],
  branches = [],
  therapists = [],
  preselection,
}) {
  // Initial selected package
  const initialPackage = packages.find(
    (item) => item.id === preselection?.packageId
  );

  const [step, setStep] = useState(1);

  const [itemType, setItemType] = useState(
    preselection?.packageId || preselection?.itemType === "PACKAGE"
      ? "PACKAGE"
      : "TREATMENT"
  );

  const [treatmentId, setTreatmentId] = useState(
    preselection?.treatmentId || treatments[0]?.id || ""
  );

  const [packageId, setPackageId] = useState(
    preselection?.packageId || packages[0]?.id || ""
  );

  const [branchId, setBranchId] = useState(
    preselection?.branchId || branches[0]?.id || ""
  );

  const [anyAvailableTherapist, setAnyAvailableTherapist] = useState(
    !preselection?.therapistId
  );

  const [therapistId, setTherapistId] = useState(
    preselection?.therapistId || ""
  );

  // Date states are initially empty to avoid Date() during prerendering.
  const [todayDate, setTodayDate] = useState("");
  const [bookingDate, setBookingDate] = useState("");

  const [timeSlot, setTimeSlot] = useState("11:00 AM");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [guests, setGuests] = useState(initialPackage?.guests || 1);
  const [notes, setNotes] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  // Calculate dates only in the browser after mounting.
  useEffect(() => {
    setTodayDate(getTodayDate());
    setBookingDate(getDefaultDate());
  }, []);

  // Find selected treatment
  const selectedTreatment = useMemo(
    () => treatments.find((item) => item.id === treatmentId),
    [treatments, treatmentId]
  );

  // Find selected package
  const selectedPackage = useMemo(
    () => packages.find((item) => item.id === packageId),
    [packages, packageId]
  );

  // Find selected branch
  const selectedBranch = useMemo(
    () => branches.find((item) => item.id === branchId),
    [branches, branchId]
  );

  // Find selected therapist
  const selectedTherapist = useMemo(
    () =>
      anyAvailableTherapist
        ? null
        : therapists.find((item) => item.id === therapistId) || null,
    [anyAvailableTherapist, therapists, therapistId]
  );

  // Current selected item
  const activeItem =
    itemType === "TREATMENT" ? selectedTreatment : selectedPackage;

  const activeItemName = activeItem?.name || "Select a service";

  const activeDuration = activeItem?.duration || 60;

  const effectiveGuests =
    itemType === "PACKAGE" ? selectedPackage?.guests || 1 : guests;

  // Calculate estimated total
  const estimatedTotal =
    itemType === "TREATMENT"
      ? (selectedTreatment?.price || 0) * effectiveGuests
      : selectedPackage?.price || 0;

  // Filter therapists based on selected branch
  const availableTherapists = therapists.filter(
    (therapist) =>
      therapist.isAvailable !== false &&
      (!therapist.branchId || therapist.branchId === branchId)
  );

  // Validation
  function validateStep(targetStep) {
    setErrorMessage("");

    // Validate service
    if (targetStep >= 2) {
      if (itemType === "TREATMENT" && !selectedTreatment) {
        setErrorMessage("Please select a treatment.");
        return false;
      }

      if (itemType === "PACKAGE" && !selectedPackage) {
        setErrorMessage("Please select a package.");
        return false;
      }
    }

    // Validate branch and therapist
    if (targetStep >= 3) {
      if (!selectedBranch) {
        setErrorMessage("Please select a spa branch.");
        return false;
      }

      if (!anyAvailableTherapist && !selectedTherapist) {
        setErrorMessage(
          "Please select a therapist or choose any available therapist."
        );
        return false;
      }

      if (
        !anyAvailableTherapist &&
        selectedTherapist?.isAvailable === false
      ) {
        setErrorMessage("This therapist is currently unavailable.");
        return false;
      }

      if (
        !anyAvailableTherapist &&
        selectedTherapist?.branchId &&
        selectedTherapist.branchId !== branchId
      ) {
        setErrorMessage("Please select a therapist from your chosen branch.");
        return false;
      }
    }

    // Validate date and time
    if (targetStep >= 4) {
      if (!bookingDate || !timeSlot) {
        setErrorMessage("Please select your preferred date and time.");
        return false;
      }

      if (todayDate && bookingDate < todayDate) {
        setErrorMessage("Please select today or a future date.");
        return false;
      }
    }

    // Validate customer details
    if (targetStep >= 5) {
      if (
        !customerName.trim() ||
        !customerEmail.trim() ||
        !customerPhone.trim()
      ) {
        setErrorMessage(
          "Please enter your name, email address, and phone number."
        );
        return false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
        setErrorMessage("Please enter a valid email address.");
        return false;
      }

      const phoneDigits = customerPhone.replace(/\D/g, "");

      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        setErrorMessage("Please enter a valid phone number.");
        return false;
      }
    }

    return true;
  }

  // Move to next step
  function goToStep(nextStep) {
    if (nextStep <= step || validateStep(nextStep)) {
      setStep(nextStep);
    }
  }

  // Create local demo confirmation
  function handleConfirmBooking() {
    if (!validateStep(5)) return;

    const demoConfirmation = {
      bookingCode: `DEMO-${Date.now().toString().slice(-6)}`,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),

      itemName: activeItemName,
      duration: activeDuration,
      guests: effectiveGuests,

      branchName: selectedBranch?.name || "Not selected",
      branchAddress: selectedBranch?.address || "",

      therapistName: anyAvailableTherapist
        ? "Any Available Therapist"
        : selectedTherapist?.name || "Not selected",

      bookingDate,
      timeSlot,
      totalPrice: estimatedTotal,
      notes: notes.trim(),
    };

    setConfirmation(demoConfirmation);
  }

  // Reset booking form
  function resetBooking() {
    setConfirmation(null);
    setStep(1);
    setErrorMessage("");

    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
    setNotes("");

    setTodayDate(getTodayDate());
    setBookingDate(getDefaultDate());
    setTimeSlot("11:00 AM");
  }

  return (
    <section
      id="booking"
      className="border-t border-[#C9A86A]/40 bg-[#FFF8F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#B76E79] uppercase">
            Online Reservations
          </p>

          <h2 className="font-serif text-4xl font-medium tracking-tight text-[#3D1A2E] sm:text-5xl">
            Book Your Sanctuary Ritual
          </h2>

          <p className="text-base leading-relaxed text-[#231A1E]/75">
            Select your treatment or package, preferred branch, therapist,
            date, and time.
          </p>
        </div>

        {/* DEMO CONFIRMATION */}
        {confirmation ? (
          <div className="mt-12 rounded-3xl border border-[#C9A86A]/50 bg-white p-8 shadow-xl sm:p-10">
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Demo confirmation:</strong> This is a frontend preview
              only. Your reservation has not been sent to a server or saved.
            </div>

            <div className="mt-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#C9A86A]/25 pb-6">
              <div>
                <span className="inline-flex rounded-full bg-[#E8F0E9] px-3.5 py-1 text-xs font-semibold text-[#365C40]">
                  Demo Booking Preview
                </span>

                <h3 className="mt-3 font-serif text-3xl font-semibold text-[#3D1A2E]">
                  Thank you, {confirmation.customerName}!
                </h3>

                <p className="mt-1 text-sm text-[#231A1E]/70">
                  Preview prepared for {confirmation.customerEmail}
                </p>
              </div>

              <div className="rounded-2xl bg-[#3D1A2E] px-5 py-3 text-right text-[#FFF8F2]">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C9A86A] uppercase">
                  Demo Reference
                </p>

                <p className="mt-0.5 font-mono text-xl font-bold tracking-wider">
                  {confirmation.bookingCode}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#B76E79] uppercase">
                  Selected Experience
                </p>

                <p className="mt-1 font-serif text-xl font-semibold text-[#3D1A2E]">
                  {confirmation.itemName}
                </p>

                <p className="text-xs text-[#231A1E]/70">
                  {confirmation.duration} minutes · {confirmation.guests}{" "}
                  {confirmation.guests === 1 ? "Guest" : "Guests"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wider text-[#B76E79] uppercase">
                  Branch
                </p>

                <p className="mt-1 text-sm font-semibold text-[#231A1E]">
                  {confirmation.branchName}
                </p>

                <p className="text-xs text-[#231A1E]/70">
                  {confirmation.branchAddress}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wider text-[#B76E79] uppercase">
                  Therapist & Schedule
                </p>

                <p className="mt-1 text-sm font-semibold text-[#231A1E]">
                  {confirmation.therapistName}
                </p>

                <p className="text-xs text-[#231A1E]/70">
                  {confirmation.bookingDate} at {confirmation.timeSlot}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FFF8F2] px-6 py-4">
              <div>
                <p className="text-xs text-[#231A1E]/65">
                  Estimated Total
                </p>

                <p className="font-serif text-3xl font-semibold text-[#3D1A2E]">
                  {formatPrice(confirmation.totalPrice)}
                </p>
              </div>

              <button
                type="button"
                onClick={resetBooking}
                className={primaryButtonClass}
              >
                Book Another Ritual
              </button>
            </div>
          </div>
        ) : (
          /* BOOKING FORM */
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* LEFT SIDE */}
            <div className="rounded-3xl border border-[#C9A86A]/35 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
              {/* STEP INDICATOR */}
              <ol className="mb-8 grid grid-cols-5 gap-2 border-b border-[#C9A86A]/25 pb-6">
                {STEPS.map((item) => {
                  const active = step === item.number;
                  const completed = step > item.number;

                  return (
                    <li key={item.number}>
                      <button
                        type="button"
                        onClick={() => goToStep(item.number)}
                        className="flex w-full flex-col items-start gap-1.5 text-left"
                      >
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                            active
                              ? "bg-[#3D1A2E] text-[#FFF8F2]"
                              : completed
                                ? "bg-[#5F7A68] text-white"
                                : "bg-[#F7EDE7] text-[#231A1E]/60"
                          }`}
                        >
                          {completed ? "✓" : item.number}
                        </span>

                        <span
                          className={`hidden text-[11px] font-semibold tracking-wider uppercase sm:block ${
                            active
                              ? "text-[#3D1A2E]"
                              : "text-[#231A1E]/50"
                          }`}
                        >
                          {item.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* ERROR MESSAGE */}
              {errorMessage && (
                <div
                  role="alert"
                  className="mb-6 rounded-2xl border border-[#B76E79]/40 bg-[#F7EDE7] px-4 py-3 text-sm text-[#3D1A2E]"
                >
                  {errorMessage}
                </div>
              )}

              {/* STEP 1: SERVICE */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                      1. Select a Treatment or Package
                    </h3>

                    <div className="inline-flex rounded-full border border-[#C9A86A]/40 bg-[#FFF8F2] p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setItemType("TREATMENT");
                          setGuests(1);
                          setErrorMessage("");
                        }}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase ${
                          itemType === "TREATMENT"
                            ? "bg-[#3D1A2E] text-[#FFF8F2]"
                            : "text-[#231A1E]/70"
                        }`}
                      >
                        Treatments
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setItemType("PACKAGE");

                          const selected =
                            packages.find((item) => item.id === packageId) ||
                            packages[0];

                          if (selected) {
                            setGuests(selected.guests || 1);
                          }

                          setErrorMessage("");
                        }}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase ${
                          itemType === "PACKAGE"
                            ? "bg-[#3D1A2E] text-[#FFF8F2]"
                            : "text-[#231A1E]/70"
                        }`}
                      >
                        Packages
                      </button>
                    </div>
                  </div>

                  {/* TREATMENTS */}
                  {itemType === "TREATMENT" ? (
                    treatments.length > 0 ? (
                      <div className="grid max-h-[420px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                        {treatments.map((item) => {
                          const selected = item.id === treatmentId;

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setTreatmentId(item.id);
                                setErrorMessage("");
                              }}
                              className={`flex items-start gap-3.5 rounded-2xl border p-3.5 text-left ${
                                selected
                                  ? "border-[#B76E79] bg-[#FFF8F2] ring-1 ring-[#B76E79]"
                                  : "border-[#C9A86A]/25 bg-white hover:border-[#C9A86A]"
                              }`}
                            >
                              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F7EDE7]">
                                {item.imageUrl && (
                                  <Image
                                    src={item.imageUrl}
                                    alt={item.name || "Spa treatment"}
                                    fill
                                    sizes="64px"
                                    className="object-cover"
                                  />
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-semibold tracking-wider text-[#B76E79] uppercase">
                                  {item.category?.name || "Spa Treatment"}
                                </p>

                                <p className="truncate font-serif text-lg font-semibold text-[#3D1A2E]">
                                  {item.name}
                                </p>

                                <p className="mt-1 text-xs font-medium text-[#231A1E]/70">
                                  {item.duration} min ·{" "}
                                  <span className="font-semibold text-[#3D1A2E]">
                                    {formatPrice(item.price)}
                                  </span>
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="rounded-xl bg-[#FFF8F2] p-5 text-sm text-[#231A1E]/70">
                        No treatments are available in the static catalog.
                      </p>
                    )
                  ) : packages.length > 0 ? (
                    /* PACKAGES */
                    <div className="grid max-h-[420px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                      {packages.map((item) => {
                        const selected = item.id === packageId;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setPackageId(item.id);
                              setGuests(item.guests || 1);
                              setErrorMessage("");
                            }}
                            className={`flex items-start gap-3.5 rounded-2xl border p-3.5 text-left ${
                              selected
                                ? "border-[#B76E79] bg-[#FFF8F2] ring-1 ring-[#B76E79]"
                                : "border-[#C9A86A]/25 bg-white hover:border-[#C9A86A]"
                            }`}
                          >
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F7EDE7]">
                              {item.imageUrl && (
                                <Image
                                  src={item.imageUrl}
                                  alt={item.name || "Spa package"}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-semibold tracking-wider text-[#B76E79] uppercase">
                                {item.packageType === "COUPLE"
                                  ? "Couple Spa Package"
                                  : "Spa Day Package"}
                              </p>

                              <p className="truncate font-serif text-lg font-semibold text-[#3D1A2E]">
                                {item.name}
                              </p>

                              <p className="mt-1 text-xs font-medium text-[#231A1E]/70">
                                {item.duration} min · {item.guests || 1}{" "}
                                {(item.guests || 1) === 1
                                  ? "Guest"
                                  : "Guests"}{" "}
                                ·{" "}
                                <span className="font-semibold text-[#3D1A2E]">
                                  {formatPrice(item.price)}
                                </span>
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="rounded-xl bg-[#FFF8F2] p-5 text-sm text-[#231A1E]/70">
                      No packages are available in the static catalog.
                    </p>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className={primaryButtonClass}
                    >
                      Continue to Branch &amp; Therapist →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: BRANCH AND THERAPIST */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                      2. Choose Spa Branch &amp; Therapist
                    </h3>

                    <p className="mt-1 text-sm text-[#231A1E]/70">
                      Choose your preferred location and therapist.
                    </p>
                  </div>

                  {/* BRANCH SELECTION */}
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                      Select Branch
                    </p>

                    {branches.length > 0 ? (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {branches.map((branch) => {
                          const selected = branch.id === branchId;

                          return (
                            <button
                              key={branch.id}
                              type="button"
                              onClick={() => {
                                setBranchId(branch.id);
                                setErrorMessage("");

                                const currentTherapist = therapists.find(
                                  (therapist) =>
                                    therapist.id === therapistId &&
                                    therapist.isAvailable !== false &&
                                    (!therapist.branchId ||
                                      therapist.branchId === branch.id)
                                );

                                if (
                                  !anyAvailableTherapist &&
                                  !currentTherapist
                                ) {
                                  setTherapistId("");
                                  setAnyAvailableTherapist(true);
                                }
                              }}
                              className={`rounded-2xl border p-4 text-left ${
                                selected
                                  ? "border-[#B76E79] bg-[#FFF8F2] ring-1 ring-[#B76E79]"
                                  : "border-[#C9A86A]/25 bg-white hover:border-[#C9A86A]"
                              }`}
                            >
                              <p className="font-serif text-lg font-semibold text-[#3D1A2E]">
                                {(branch.name || "").split("—")[0].trim()}
                              </p>

                              <p className="mt-1 text-xs text-[#231A1E]/70">
                                {branch.address}
                              </p>

                              <p className="mt-2 text-[11px] font-medium text-[#B76E79]">
                                {branch.hours}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="rounded-xl bg-[#FFF8F2] p-5 text-sm text-[#231A1E]/70">
                        No branches are available.
                      </p>
                    )}
                  </div>

                  {/* THERAPIST SELECTION */}
                  <div className="space-y-3">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                      Select Therapist
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setAnyAvailableTherapist(true);
                        setTherapistId("");
                        setErrorMessage("");
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left ${
                        anyAvailableTherapist
                          ? "border-[#5F7A68] bg-[#EDF3EE] ring-1 ring-[#5F7A68]"
                          : "border-[#C9A86A]/25 bg-white hover:border-[#C9A86A]"
                      }`}
                    >
                      <div>
                        <p className="font-serif text-lg font-semibold text-[#3D1A2E]">
                          Any Available Therapist
                        </p>

                        <p className="text-xs text-[#231A1E]/70">
                          Leave therapist selection open.
                        </p>
                      </div>

                      <span className="rounded-full bg-[#5F7A68] px-3 py-1 text-[10px] font-semibold text-white uppercase">
                        Recommended
                      </span>
                    </button>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {availableTherapists.map((therapist) => {
                        const selected =
                          !anyAvailableTherapist &&
                          therapistId === therapist.id;

                        return (
                          <button
                            key={therapist.id}
                            type="button"
                            onClick={() => {
                              setAnyAvailableTherapist(false);
                              setTherapistId(therapist.id);
                              setErrorMessage("");
                            }}
                            className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left ${
                              selected
                                ? "border-[#B76E79] bg-[#FFF8F2] ring-1 ring-[#B76E79]"
                                : "border-[#C9A86A]/25 bg-white hover:border-[#C9A86A]"
                            }`}
                          >
                            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#F7EDE7]">
                              {therapist.photoUrl && (
                                <Image
                                  src={therapist.photoUrl}
                                  alt={therapist.name || "Therapist"}
                                  fill
                                  sizes="56px"
                                  unoptimized={therapist.photoUrl.endsWith(".svg")}
                                  className="object-cover object-top"
                                />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="truncate font-serif text-lg font-semibold text-[#3D1A2E]">
                                {therapist.name}
                              </p>

                              <p className="truncate text-xs text-[#231A1E]/70">
                                {therapist.specialisation}
                              </p>

                              <p className="mt-0.5 text-[11px] text-[#B76E79]">
                                {therapist.experienceYears} years experience
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {availableTherapists.length === 0 && (
                      <p className="text-sm text-[#231A1E]/70">
                        No individual therapists are listed for this branch.
                        You can still choose Any Available Therapist.
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage("");
                        setStep(1);
                      }}
                      className={secondaryButtonClass}
                    >
                      ← Back
                    </button>

                    <button
                      type="button"
                      onClick={() => goToStep(3)}
                      className={primaryButtonClass}
                    >
                      Continue to Date &amp; Time →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: DATE AND TIME */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                      3. Select Date &amp; Time
                    </h3>

                    <p className="mt-1 text-sm text-[#231A1E]/70">
                      Select a date and a sample time slot.
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#B76E79] uppercase"
                      >
                        Preferred Date
                      </label>

                      <input
                        id="booking-date"
                        type="date"
                        min={todayDate || undefined}
                        value={bookingDate}
                        onChange={(event) =>
                          setBookingDate(event.target.value)
                        }
                        className={inputClass}
                      />
                    </div>

                    {itemType === "TREATMENT" && (
                      <div>
                        <label
                          htmlFor="booking-guests"
                          className="block text-xs font-semibold tracking-[0.16em] text-[#B76E79] uppercase"
                        >
                          Number of Guests
                        </label>

                        <select
                          id="booking-guests"
                          value={guests}
                          onChange={(event) =>
                            setGuests(Number(event.target.value))
                          }
                          className={inputClass}
                        >
                          <option value={1}>1 Guest</option>
                          <option value={2}>2 Guests</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* STATIC TIME SLOTS */}
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#B76E79] uppercase">
                      Sample Time Slots
                    </p>

                    <p className="mt-1 text-xs text-[#231A1E]/60">
                      These are static demo slots, not live availability.
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {SPA_TIME_SLOTS.map((slot) => {
                        const selected = slot === timeSlot;

                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`rounded-2xl border px-3 py-3 text-sm font-semibold ${
                              selected
                                ? "border-[#3D1A2E] bg-[#3D1A2E] text-[#FFF8F2]"
                                : "border-[#C9A86A]/40 bg-white text-[#231A1E] hover:border-[#B76E79]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage("");
                        setStep(2);
                      }}
                      className={secondaryButtonClass}
                    >
                      ← Back
                    </button>

                    <button
                      type="button"
                      onClick={() => goToStep(4)}
                      className={primaryButtonClass}
                    >
                      Continue to Guest Details →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: CUSTOMER DETAILS */}
              {step === 4 && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                      4. Enter Your Guest Details
                    </h3>

                    <p className="mt-1 text-sm text-[#231A1E]/70">
                      Enter your contact information and any special requests.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold tracking-[0.14em] text-[#B76E79] uppercase"
                      >
                        Full Name *
                      </label>

                      <input
                        id="customer-name"
                        type="text"
                        value={customerName}
                        onChange={(event) =>
                          setCustomerName(event.target.value)
                        }
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold tracking-[0.14em] text-[#B76E79] uppercase"
                      >
                        Email Address *
                      </label>

                      <input
                        id="customer-email"
                        type="email"
                        value={customerEmail}
                        onChange={(event) =>
                          setCustomerEmail(event.target.value)
                        }
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-xs font-semibold tracking-[0.14em] text-[#B76E79] uppercase"
                      >
                        Phone Number *
                      </label>

                      <input
                        id="customer-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(event) =>
                          setCustomerPhone(event.target.value)
                        }
                        placeholder="+91 98765 43210"
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="customer-notes"
                        className="block text-xs font-semibold tracking-[0.14em] text-[#B76E79] uppercase"
                      >
                        Special Requests (Optional)
                      </label>

                      <textarea
                        id="customer-notes"
                        rows={3}
                        value={notes}
                        onChange={(event) =>
                          setNotes(event.target.value)
                        }
                        placeholder="Any preferences or special requests..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage("");
                        setStep(3);
                      }}
                      className={secondaryButtonClass}
                    >
                      ← Back
                    </button>

                    <button
                      type="button"
                      onClick={() => goToStep(5)}
                      className={primaryButtonClass}
                    >
                      Review Booking Details →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 5: REVIEW AND CONFIRM */}
              {step === 5 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                      5. Review &amp; Confirm
                    </h3>

                    <p className="mt-1 text-sm text-[#231A1E]/70">
                      Check your details before creating the demo preview.
                    </p>
                  </div>

                  <div className="divide-y divide-[#C9A86A]/25 rounded-2xl border border-[#C9A86A]/35 bg-[#FFF8F2] px-5">
                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                      <span className="text-[#231A1E]/65">
                        {itemType === "TREATMENT" ? "Treatment" : "Package"}
                      </span>

                      <span className="text-right font-semibold text-[#3D1A2E]">
                        {activeItemName} ({activeDuration} min)
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                      <span className="text-[#231A1E]/65">Spa Branch</span>

                      <span className="text-right font-semibold text-[#3D1A2E]">
                        {selectedBranch?.name || "—"}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                      <span className="text-[#231A1E]/65">Therapist</span>

                      <span className="text-right font-semibold text-[#3D1A2E]">
                        {anyAvailableTherapist
                          ? "Any Available Therapist"
                          : selectedTherapist?.name || "—"}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                      <span className="text-[#231A1E]/65">
                        Date &amp; Time
                      </span>

                      <span className="text-right font-semibold text-[#3D1A2E]">
                        {bookingDate} at {timeSlot}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                      <span className="text-[#231A1E]/65">Guest Details</span>

                      <span className="text-right font-semibold text-[#3D1A2E]">
                        {customerName} · {effectiveGuests}{" "}
                        {effectiveGuests === 1 ? "Guest" : "Guests"}

                        <span className="block text-xs font-normal text-[#231A1E]/65">
                          {customerEmail} · {customerPhone}
                        </span>
                      </span>
                    </div>

                    {notes.trim() && (
                      <div className="flex justify-between gap-4 py-3.5 text-sm">
                        <span className="text-[#231A1E]/65">Notes</span>

                        <span className="max-w-xs text-right text-xs text-[#231A1E]">
                          {notes}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between py-4">
                      <span className="text-sm font-semibold text-[#B76E79] uppercase">
                        Total Estimate
                      </span>

                      <span className="font-serif text-3xl font-semibold text-[#3D1A2E]">
                        {formatPrice(estimatedTotal)}
                      </span>
                    </div>
                  </div>

                  {/* DEMO NOTICE */}
                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
                    <strong>Demo only:</strong> Confirming will display a
                    preview. It will not reserve a real appointment or save
                    your information.
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage("");
                        setStep(4);
                      }}
                      className={secondaryButtonClass}
                    >
                      ← Edit Details
                    </button>

                    <button
                      type="button"
                      onClick={handleConfirmBooking}
                      className="rounded-full bg-[#5F7A68] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-md transition-colors hover:bg-[#3D1A2E]"
                    >
                      Show Demo Confirmation
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDE: SUMMARY */}
            <aside className="lg:col-span-4">
              <div className="rounded-3xl border border-[#C9A86A]/40 bg-[#3D1A2E] p-6 text-[#FFF8F2] shadow-lg lg:sticky lg:top-28">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9A86A] uppercase">
                  Reservation Summary
                </p>

                <h3 className="mt-2 font-serif text-2xl font-semibold">
                  {activeItemName}
                </h3>

                <p className="mt-1 text-xs text-[#FFF8F2]/70">
                  {itemType === "TREATMENT"
                    ? selectedTreatment?.category?.name
                    : selectedPackage?.subtitle}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#FFF8F2]/15 pt-5 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#FFF8F2]/55">Duration</dt>

                    <dd className="font-medium">{activeDuration} min</dd>
                  </div>

                  <div className="flex justify-between gap-3">
                    <dt className="text-[#FFF8F2]/55">Branch</dt>

                    <dd className="text-right font-medium">
                      {(selectedBranch?.name || "—").split("—")[0].trim()}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-3">
                    <dt className="text-[#FFF8F2]/55">Therapist</dt>

                    <dd className="text-right font-medium">
                      {anyAvailableTherapist
                        ? "Any Available"
                        : selectedTherapist?.name || "—"}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-3">
                    <dt className="text-[#FFF8F2]/55">Schedule</dt>

                    <dd className="text-right font-medium">
                      {bookingDate || "Select date"} · {timeSlot}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-3">
                    <dt className="text-[#FFF8F2]/55">Guests</dt>

                    <dd className="font-medium">
                      {effectiveGuests}{" "}
                      {effectiveGuests === 1 ? "Guest" : "Guests"}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-baseline justify-between border-t border-[#FFF8F2]/15 pt-5">
                  <span className="text-xs font-semibold tracking-wider text-[#C9A86A] uppercase">
                    Estimated Total
                  </span>

                  <span className="font-serif text-3xl font-semibold text-[#FFF8F2]">
                    {formatPrice(estimatedTotal)}
                  </span>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-[#FFF8F2]/60">
                  Sample booking flow for frontend demonstration only.
                  Time slots and availability are not checked against a
                  live system.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
