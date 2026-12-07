import { useState } from 'react';
import {
  AVAILABLE_DAYS,
  BOOKING_FORMATS,
  MODALITIES,
  PRACTICE_INFO,
  getAvailableSlotsForDay,
  getNextAvailableSlot,
  getSlotStatus,
} from '../data/practiceData';

const STEPS = [
  { id: 1, label: 'Modalities' },
  { id: 2, label: 'Format' },
  { id: 3, label: 'Date & Time' },
  { id: 4, label: 'Details' },
];

export default function BookingScreen({
  initialModalityIds = ['soul-2-soul'],
  initialDayId = 'tomorrow',
  initialSlot = '10:30 AM',
  initialStep = 1,
  bookedSlots = [],
  onReserveSlot,
  onReturnHome,
}) {
  const [step, setStep] = useState(initialStep);
  const [selectedModalities, setSelectedModalities] = useState(
    initialModalityIds.length > 0 ? initialModalityIds.slice(0, 3) : ['soul-2-soul']
  );
  const [limitNotice, setLimitNotice] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('in-person');
  const [selectedDayId, setSelectedDayId] = useState(initialDayId);
  const [selectedSlot, setSelectedSlot] = useState(() => {
    if (initialSlot && getSlotStatus(initialDayId, initialSlot, bookedSlots) === 'available') {
      return initialSlot;
    }
    const day = AVAILABLE_DAYS.find((d) => d.id === initialDayId) || AVAILABLE_DAYS[0];
    const open = getAvailableSlotsForDay(day, bookedSlots);
    return open[0]?.time ?? null;
  });
  const [slotConflict, setSlotConflict] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedRef, setConfirmedRef] = useState(null);

  const toggleModality = (id) => {
    setLimitNotice(false);
    setSelectedModalities((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        setLimitNotice(true);
        return prev;
      }
      return [...prev, id];
    });
  };

  const activeDay =
    AVAILABLE_DAYS.find((d) => d.id === selectedDayId) || AVAILABLE_DAYS[0];
  const activeFormat =
    BOOKING_FORMATS.find((f) => f.id === selectedFormat) || BOOKING_FORMATS[0];
  const chosenModalityObjects = MODALITIES.filter((m) =>
    selectedModalities.includes(m.id)
  );
  const availableSlotsForActiveDay = getAvailableSlotsForDay(activeDay, bookedSlots);
  const selectedSlotStatus = selectedSlot
    ? getSlotStatus(activeDay.id, selectedSlot, bookedSlots)
    : null;
  const isSelectedSlotAvailable = selectedSlotStatus === 'available';

  const hasMediumship = selectedModalities.includes('spirit-mediumship');
  const sessionPrice = hasMediumship ? '$165' : '$150';

  const handleConfirm = (e) => {
    e.preventDefault();
    const currentStatus = selectedSlot
      ? getSlotStatus(activeDay.id, selectedSlot, bookedSlots)
      : 'unavailable';
    if (currentStatus !== 'available') {
      setSlotConflict(
        currentStatus === 'booked'
          ? 'This time slot has already been booked. Please choose another open time.'
          : 'Susanna Joy is unavailable at this time. Please choose another open time.'
      );
      return;
    }

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a phone number.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSlotConflict(null);
    onReserveSlot?.(activeDay.id, selectedSlot);
    const code = `DAW-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(code);
  };

  if (confirmedRef) {
    return (
      <div className="flex flex-col gap-gutter-lg animate-fade-in">
        <div className="rounded-lg bg-light-surface-container-lowest p-gutter-lg shadow-[0_8px_24px_-6px_rgba(51,26,86,0.1)] flex flex-col items-center text-center gap-gutter-md">
          <div className="w-14 h-14 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-[30px] filled" aria-hidden="true">
              check_circle
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
              Request Confirmed • {confirmedRef}
            </span>
            <h1 className="font-display text-display-lg-mobile text-light-on-surface">
              Your Session Is Reserved
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Susanna Joy will send your {activeFormat.label.toLowerCase()} details to{' '}
              <span className="font-bold text-light-on-surface">{form.email}</span>.
            </p>
          </div>

          <div className="w-full rounded-md bg-light-surface-container-low p-gutter-md text-left flex flex-col gap-3">
            <div className="flex justify-between items-center border-b border-light-outline-variant/50 pb-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Date &amp; Time
              </span>
              <span className="font-label text-label-lg text-light-primary tabular-nums">
                {activeDay.dayName}, {activeDay.dateLabel} • {selectedSlot}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-light-outline-variant/50 pb-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Format
              </span>
              <span className="font-label text-label-md text-light-on-surface">
                {activeFormat.label}
              </span>
            </div>
            <div className="flex flex-col gap-1 border-b border-light-outline-variant/50 pb-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Selected Modalities (60 min • {sessionPrice})
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {chosenModalityObjects.map((m) => (
                  <span
                    key={m.id}
                    className="inline-flex items-center rounded-full bg-light-surface-variant text-light-primary px-2.5 py-0.5 font-label text-label-sm font-bold"
                  >
                    {m.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Client
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                {form.name} • {form.phone}
              </span>
            </div>
          </div>

          <div className="w-full flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              onClick={onReturnHome}
              className="w-full rounded-full bg-light-primary text-light-on-primary py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Return to Home
            </button>
            <button
              type="button"
              onClick={() => {
                const nextOpen = getNextAvailableSlot(bookedSlots);
                setConfirmedRef(null);
                setSlotConflict(null);
                setStep(1);
                setSelectedDayId(nextOpen?.day.id ?? AVAILABLE_DAYS[0].id);
                setSelectedSlot(nextOpen?.slot ?? null);
                setForm({ name: '', email: '', phone: '', message: '' });
              }}
              className="w-full rounded-full bg-light-surface-container text-light-primary py-2.5 font-label text-label-md hover:bg-light-surface-container-high transition-colors"
            >
              Book Another Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-display text-display-lg-mobile text-light-on-surface">
          Book a 1-on-1 Session
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          60-minute private guidance with {PRACTICE_INFO.practitioner}, {PRACTICE_INFO.credentials}.
        </p>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-4 gap-1.5" aria-label="Booking progress">
        {STEPS.map((s) => {
          const isCurrent = step === s.id;
          const isCompleted = step > s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (s.id <= step) setStep(s.id);
              }}
              className={`flex flex-col items-start gap-1 text-left ${s.id <= step ? 'cursor-pointer' : 'cursor-default opacity-60'
                }`}
            >
              <div
                className={`h-1.5 w-full rounded-full transition-colors ${isCurrent || isCompleted
                  ? 'bg-light-primary'
                  : 'bg-light-outline-variant'
                  }`}
              />
              <span
                className={`font-label text-[11px] ${isCurrent
                  ? 'text-light-primary font-bold'
                  : 'text-light-on-surface-variant'
                  }`}
              >
                {s.id}. {s.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Step 1: Choose Modalities (1-3) */}
      {step === 1 && (
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Choose 1–3 Modalities
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Combine up to 3 focuses within your 60-minute session.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-light-secondary-container text-light-on-secondary-container px-2.5 py-1 font-label text-label-md tabular-nums">
              {selectedModalities.length} / 3
            </span>
          </div>

          {limitNotice && (
            <div
              role="status"
              className="rounded-sm bg-light-secondary-container/60 text-light-on-secondary-container px-3 py-2 font-body text-body-md flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                info
              </span>
              <span>You can combine up to 3 modalities per 60-minute session.</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-2.5">
            {MODALITIES.map((mod) => {
              const isSelected = selectedModalities.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModality(mod.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-md p-3.5 border transition-all duration-state-change flex items-center justify-between gap-3 ${isSelected
                    ? 'bg-light-surface-container-lowest border-light-primary ring-1 ring-light-primary shadow-sm'
                    : 'bg-light-surface-container-low border-transparent hover:bg-light-surface-container'
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-variant text-light-primary'
                        }`}
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {mod.icon}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-title text-[18px] leading-tight text-light-on-surface truncate">
                        {mod.name}
                      </p>
                      <p className="font-body text-[13px] text-light-on-surface-variant">
                        {mod.price}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[22px] shrink-0 ${isSelected ? 'text-light-primary filled' : 'text-light-outline'
                      }`}
                    aria-hidden="true"
                  >
                    {isSelected ? 'check_circle' : 'add_circle'}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={selectedModalities.length === 0}
            onClick={() => setStep(2)}
            className={`w-full rounded-full py-3.5 font-label text-label-lg transition-colors ${
              selectedModalities.length === 0
                ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            }`}
          >
            {selectedModalities.length === 0
              ? 'Select at least 1 modality'
              : `Continue to Format (${sessionPrice})`}
          </button>
        </section>
      )}

      {/* Step 2: Select Format */}
      {step === 2 && (
        <section className="flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Select Session Format
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Choose how you would like to connect with Susanna Joy.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {BOOKING_FORMATS.map((fmt) => {
              const isSelected = selectedFormat === fmt.id;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setSelectedFormat(fmt.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-md p-gutter-md border transition-all flex items-center gap-3.5 ${isSelected
                    ? 'bg-light-surface-container-lowest border-light-primary ring-1 ring-light-primary shadow-sm'
                    : 'bg-light-surface-container-low border-transparent hover:bg-light-surface-container'
                    }`}
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-variant text-light-primary'
                      }`}
                  >
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {fmt.icon}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-title text-title-lg text-light-on-surface">
                      {fmt.label}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {fmt.detail}
                    </p>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[22px] ${isSelected ? 'text-light-primary filled' : 'text-light-outline'
                      }`}
                    aria-hidden="true"
                  >
                    {isSelected ? 'radio_button_checked' : 'radio_button_unchecked'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 rounded-full bg-light-surface-container text-light-primary py-3 font-label text-label-lg hover:bg-light-surface-container-high transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="flex-[2] rounded-full bg-light-primary text-light-on-primary py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Choose Date &amp; Time
            </button>
          </div>
        </section>
      )}

      {/* Step 3: Date & Time */}
      {step === 3 && (
        <section className="flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Select Date &amp; Time
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Central Time (Arlington, TX) • 60-minute private session.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {AVAILABLE_DAYS.map((day) => {
              const isSelected = selectedDayId === day.id;
              const openSlots = getAvailableSlotsForDay(day, bookedSlots);
              const openCount = openSlots.length;
              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => {
                    setSelectedDayId(day.id);
                    setSlotConflict(null);
                    const currentStillOpen =
                      selectedSlot &&
                      getSlotStatus(day.id, selectedSlot, bookedSlots) === 'available';
                    if (!currentStillOpen) {
                      setSelectedSlot(openSlots[0]?.time ?? null);
                    }
                  }}
                  className={`rounded-md p-3 text-left border transition-all ${isSelected
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-low text-light-on-surface border-transparent hover:bg-light-surface-container'
                    }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <p className="font-label text-label-md">{day.dayName}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 font-label text-[10px] tabular-nums ${isSelected
                        ? 'bg-light-on-primary/15 text-light-on-primary'
                        : openCount > 0
                          ? 'bg-light-secondary-container/70 text-light-on-secondary-container'
                          : 'bg-light-surface-container-high text-light-on-surface-variant'
                        }`}
                    >
                      {openCount > 0 ? `${openCount} open` : 'Full'}
                    </span>
                  </div>
                  <p
                    className={`font-body text-body-md ${isSelected ? 'text-light-on-primary/90' : 'text-light-on-surface-variant'
                      }`}
                  >
                    {day.dateLabel}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-label-lg text-light-on-surface">
              Time Slots for {activeDay.dayName} ({activeDay.dateLabel})
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {activeDay.slots.map((slot) => {
                const status = getSlotStatus(activeDay.id, slot, bookedSlots);
                const isAvailable = status === 'available';
                const isSelected = isAvailable && selectedSlot === slot.time;
                return (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => {
                      setSelectedSlot(slot.time);
                      setSlotConflict(null);
                    }}
                    aria-label={
                      isAvailable
                        ? `${slot.time}, available`
                        : `${slot.time}, ${status === 'booked' ? 'already booked' : 'Susanna unavailable'}`
                    }
                    className={`rounded-2xl py-2 px-2 flex flex-col items-center justify-center gap-0.5 transition-colors ${isSelected
                      ? 'bg-light-secondary-container text-light-on-secondary-container ring-1 ring-light-secondary'
                      : isAvailable
                        ? 'bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container'
                        : 'bg-light-surface-container text-light-outline border border-light-outline-variant/30 opacity-65 cursor-not-allowed'
                      }`}
                  >
                    <span
                      className={`font-label text-label-md tabular-nums ${!isAvailable ? 'line-through' : ''
                        }`}
                    >
                      {slot.time}
                    </span>
                    <span className="font-label text-[10px] leading-none">
                      {status === 'available'
                        ? 'Open'
                        : status === 'booked'
                          ? 'Booked'
                          : 'Unavailable'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] font-body text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                Open
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-light-outline/60" aria-hidden="true" />
                Already Booked
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-light-outline-variant" aria-hidden="true" />
                Susanna Unavailable
              </span>
            </div>

            {availableSlotsForActiveDay.length === 0 && (
              <div
                role="status"
                className="rounded-sm bg-light-surface-container-low border border-light-outline-variant/50 px-3 py-2.5 font-body text-body-md text-light-on-surface-variant"
              >
                No open slots remain on {activeDay.dayName}. Please select another day or call{' '}
                <a href={PRACTICE_INFO.phoneHref} className="font-bold text-light-primary underline">
                  {PRACTICE_INFO.phoneDisplay}
                </a>
                .
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 rounded-full bg-light-surface-container text-light-primary py-3 font-label text-label-lg hover:bg-light-surface-container-high transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!isSelectedSlotAvailable}
              onClick={() => {
                setSlotConflict(null);
                setStep(4);
              }}
              className={`flex-[2] rounded-full py-3 font-label text-label-lg transition-colors ${isSelectedSlotAvailable
                ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                : 'bg-light-surface-container-high text-light-outline cursor-not-allowed'
                }`}
            >
              Enter Your Details
            </button>
          </div>
        </section>
      )}

      {/* Step 4: Client Details */}
      {step === 4 && (
        <form onSubmit={handleConfirm} className="flex flex-col gap-gutter-md" noValidate>
          {slotConflict && (
            <div
              role="alert"
              className="rounded-md bg-light-error-container text-light-on-error-container p-3.5 flex flex-col gap-2"
            >
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                  event_busy
                </span>
                <p className="font-body text-body-md">{slotConflict}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSlotConflict(null);
                  setStep(3);
                }}
                className="self-start rounded-full bg-light-on-error-container text-light-on-error px-3.5 py-1.5 font-label text-label-md"
              >
                Choose Another Time
              </button>
            </div>
          )}

          <div className="rounded-md bg-light-surface-container-low p-3.5 flex flex-col gap-1">
            <p className="font-label text-label-md text-light-primary">
              {activeDay.dayName}, {activeDay.dateLabel} at {selectedSlot} • {activeFormat.label}
            </p>
            <p className="font-body text-[13px] text-light-on-surface-variant">
              {chosenModalityObjects.map((m) => m.name).join(' + ')} ({sessionPrice})
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label
                htmlFor="client-name"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Full Name *
              </label>
              <input
                id="client-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
              {errors.name && (
                <p className="text-light-error font-body text-[12px] mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="client-email"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Email Address *
              </label>
              <input
                id="client-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
              {errors.email && (
                <p className="text-light-error font-body text-[12px] mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="client-phone"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Phone Number *
              </label>
              <input
                id="client-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="(817) 555-0199"
                className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
              {errors.phone && (
                <p className="text-light-error font-body text-[12px] mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="client-message"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Intentions or Questions (Optional)
              </label>
              <textarea
                id="client-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share any loved ones you hope to connect with or topics on your heart..."
                className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="flex-1 rounded-full bg-light-surface-container text-light-primary py-3 font-label text-label-lg hover:bg-light-surface-container-high transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-[2] rounded-full bg-light-primary text-light-on-primary py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors shadow-sm"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
