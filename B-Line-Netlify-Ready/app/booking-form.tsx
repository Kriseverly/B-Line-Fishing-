"use client";

import { useEffect, useRef, useState } from "react";

const BOOKING_EMAIL = "blinecharters.com@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${BOOKING_EMAIL}`;
const PHONE_DISPLAY = "714-620-5933";
const PHONE_LINK = "tel:+17146205933";

type Status = "idle" | "sending" | "sent" | "error";

const legacyTrips = new Map([
  ["Beginner & Family Dive Day — custom quote", "Beginner & Family spearfishing day — custom quote"],
  ["Kelp & Reef spearfishing — custom quote", "Catalina Kelp & Reef spearfishing — custom quote"],
  ["Bluewater spearfishing — custom quote", "Bluewater spearfishing expedition — custom quote"],
  ["Custom Support spearfishing — custom quote", "Spearfishing expedition — custom quote"],
]);

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [trip, setTrip] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const selectTrip = (value: string) => setTrip(legacyTrips.get(value) ?? value);
    const chooseTrip = (event: Event) => selectTrip((event as CustomEvent<string>).detail);
    window.addEventListener("bas:choose-trip", chooseTrip);
    const requestedTrip = new URLSearchParams(window.location.search).get("trip");
    if (requestedTrip) selectTrip(requestedTrip);
    return () => window.removeEventListener("bas:choose-trip", chooseTrip);
  }, []);

  useEffect(() => {
    if (status === "sent") panelRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    const payload: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => {
      payload[key] = typeof value === "string" ? value : "";
    });

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      const accepted =
        response.ok && result && String(result.success).toLowerCase() === "true";
      setStatus(accepted ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  function startOver() {
    setTrip("");
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div
        className="booking-confirm"
        role="status"
        aria-live="polite"
        tabIndex={-1}
        ref={panelRef}
      >
        <span className="booking-confirm-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
            <path d="M4 12.5 9.5 18 20 6.5" />
          </svg>
        </span>
        <h3>REQUEST RECEIVED</h3>
        <p className="booking-confirm-lead">Thanks, you&rsquo;re on our radar.</p>
        <p>
          B-Line will contact you shortly to confirm availability and send your trip details.
        </p>
        <p className="booking-confirm-hold">
          Your requested date is not reserved until you receive confirmation directly from us.
        </p>
        <div className="booking-confirm-contact">
          <small>QUESTIONS IN THE MEANTIME?</small>
          <a href={PHONE_LINK}>Call or text {PHONE_DISPLAY}</a>
        </div>
        <button className="booking-restart" type="button" onClick={startOver}>
          Send Another Request<span aria-hidden="true">→</span>
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate={false}>
      <input type="hidden" name="_subject" value="New B-Line Charter Booking Request" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_url" value="https://blinecharters.com/" />
      <input className="honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" />

      <div className="field wide">
        <label htmlFor="name">Your name</label>
        <input id="name" name="Name" type="text" placeholder="First and last name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@email.com" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="Phone" type="tel" placeholder="(555) 555-5555" required />
      </div>
      <div className="field">
        <label htmlFor="date">Preferred date</label>
        <input id="date" name="Preferred date" type="date" required />
      </div>
      <div className="field">
        <label htmlFor="alt-date">Alternate date</label>
        <input id="alt-date" name="Alternate date" type="date" />
      </div>
      <div className="field">
        <label htmlFor="contact">Preferred contact</label>
        <select id="contact" name="Preferred contact" required defaultValue="">
          <option value="" disabled>How should we reach you?</option>
          <option>Text</option>
          <option>Phone call</option>
          <option>Email</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="guests">Group size</label>
        <select id="guests" name="Group size" required defaultValue="">
          <option value="" disabled>Select guests</option>
          {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} guest{n > 1 ? "s" : ""}</option>)}
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="trip">Trip</label>
        <select id="trip" name="Trip" required value={trip} onChange={(event) => setTrip(event.target.value)}>
          <option value="" disabled>Choose a trip</option>
          <option value="Kelp & Reef Fishing">Kelp &amp; Reef Fishing · 4–6 hours · from $2,000</option>
          <option value="Catalina Island — 3/4 Day">Catalina Island — 3/4 Day · from $3,250</option>
          <option value="Catalina Island — Full Day">Catalina Island — Full Day · from $3,750</option>
          <option value="San Clemente Island">San Clemente Island · from $5,500</option>
          <option value="Offshore Banks">Offshore Banks · from $5,000</option>
          <option value="Beginner & Family spearfishing day — custom quote">Beginner &amp; Family Spearfishing · from $2,750</option>
          <option value="Catalina Kelp & Reef spearfishing — custom quote">Catalina Kelp &amp; Reef Spearfishing · from $3,750</option>
          <option value="Bluewater spearfishing expedition — custom quote">Bluewater Spearfishing · from $5,000</option>
          <option value="Spearfishing expedition — custom quote">Spearfishing — help me choose a dive</option>
          <option value="Avalon Private Round Trip">Avalon Private Round Trip · from $3,750</option>
          <option value="Avalon Drop-Off">Avalon Drop-Off · from $2,250</option>
          <option value="Avalon Pickup">Avalon Pickup · from $2,250</option>
          <option value="Private Island Cruise">Private Island Cruise · from $3,750</option>
          <option value="Private Island Bar Hop">Private Island Bar Hop · from $3,750</option>
          <option value="Newport Dinner Cruise">Newport Dinner Cruise · from $2,000</option>
          <option value="Laguna Coves Cruise">Laguna Coves Cruise · from $1,750</option>
          <option value="Custom Coastal Cruise">Custom Coastal Cruise · from $1,750</option>
          <option>Not sure — help me choose</option>
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="notes">Tell us about your trip</label>
        <textarea id="notes" name="Notes" rows={4} placeholder="Target species, island plans, preferred timing, experience level, or questions" />
      </div>
      <label className="field wide agree">
        <input type="checkbox" name="Agreed to charter policies" value="Yes" required />
        <span>I understand this is a request, not a confirmed booking, and agree to the <a href="/info#policies">charter policies</a>.</span>
      </label>

      {status === "error" && (
        <p className="booking-error" role="alert">
          We couldn&rsquo;t send your request. Please try again, call or text{" "}
          <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>, or{" "}
          <a href={`mailto:${BOOKING_EMAIL}?subject=B-Line%20Charter%20Request`}>email B-Line directly</a>.
        </p>
      )}

      <button className="booking-submit" type="submit" disabled={sending} aria-busy={sending}>
        {sending ? "Sending Request…" : "Send Booking Request"}
        <span aria-hidden="true">{sending ? "" : "→"}</span>
      </button>
      <p className="form-note">No payment is taken. Your date is only booked after B-Line confirms availability with you.</p>
    </form>
  );
}
