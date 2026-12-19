import { useEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../data/profile";
import { playPop, scrollToSection } from "../utils/sound";

interface FinaleContactProps {
  claps: number;
  onClap: (btnEl: HTMLButtonElement | null) => void;
  onCopyEmail: () => void;
  onOpenSpotlight: () => void;
}

interface MeetTopic {
  id: string;
  label: string;
  durationMin: number;
  hint: string;
}

interface MeetDay {
  iso: string;
  weekday: string;
  dateLabel: string;
  year: number;
  month: number;
  day: number;
}

interface MeetTimeSlot {
  id: string;
  label: string;
  hour24: number;
  minute: number;
}

const MEET_TOPICS: MeetTopic[] = [
  { id: "internship", label: "Internship / Hiring", durationMin: 20, hint: "Roles, resume & systems work" },
  { id: "collab", label: "Project Collab", durationMin: 25, hint: "MathBridge, AI, C++ or web builds" },
  { id: "chat", label: "Quick Tech Chat", durationMin: 15, hint: "Campus, DSA or photography" }
];

const MEET_TIME_SLOTS: MeetTimeSlot[] = [
  { id: "1100", label: "11:00 AM", hour24: 11, minute: 0 },
  { id: "1430", label: "02:30 PM", hour24: 14, minute: 30 },
  { id: "1700", label: "05:00 PM", hour24: 17, minute: 0 },
  { id: "1930", label: "07:30 PM", hour24: 19, minute: 30 },
  { id: "2100", label: "09:00 PM", hour24: 21, minute: 0 }
];

const IST_OFFSET_MS = 330 * 60 * 1000;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getUpcomingIstDays(count = 5): MeetDay[] {
  const days: MeetDay[] = [];
  let offset = 1;
  while (days.length < count && offset < 20) {
    const istDate = new Date(Date.now() + IST_OFFSET_MS + offset * 86_400_000);
    const dow = istDate.getUTCDay();
    offset += 1;
    // Offer Mon-Sat slots cleanly
    if (dow === 0) continue;
    const year = istDate.getUTCFullYear();
    const month = istDate.getUTCMonth() + 1;
    const day = istDate.getUTCDate();
    days.push({
      iso: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      weekday: WEEKDAYS[dow],
      dateLabel: `${MONTHS[month - 1]} ${day}`,
      year,
      month,
      day
    });
  }
  return days;
}

function toUtcStamp(ms: number): string {
  return new Date(ms).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
}

function getSlotUtcRange(day: MeetDay, slot: MeetTimeSlot, durationMin: number): { startUtc: string; endUtc: string } {
  const startMs = Date.UTC(day.year, day.month - 1, day.day, slot.hour24, slot.minute, 0) - IST_OFFSET_MS;
  const endMs = startMs + durationMin * 60_000;
  return {
    startUtc: toUtcStamp(startMs),
    endUtc: toUtcStamp(endMs)
  };
}

export function FinaleContact({ claps, onClap, onCopyEmail, onOpenSpotlight }: FinaleContactProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const clapBtnRef = useRef<HTMLButtonElement | null>(null);

  const upcomingDays = useMemo(() => getUpcomingIstDays(5), []);
  const [meetOpen, setMeetOpen] = useState(false);
  const [topicId, setTopicId] = useState<string>(MEET_TOPICS[0].id);
  const [dayIso, setDayIso] = useState<string>(() => upcomingDays[0]?.iso ?? "");
  const [slotId, setSlotId] = useState<string>(MEET_TIME_SLOTS[3].id);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [agenda, setAgenda] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const fin = cardRef.current;
      if (!fin) return;
      const fr = fin.getBoundingClientRect();
      const fp = Math.max(0, Math.min(1, (window.innerHeight - fr.top) / (window.innerHeight * 0.65)));
      fin.style.transform = `scale(${(0.84 + fp * 0.16).toFixed(3)}) translateY(${((1 - fp) * 40).toFixed(1)}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { socials, email } = PORTFOLIO_DATA;
  const selectedTopic = MEET_TOPICS.find((t) => t.id === topicId) ?? MEET_TOPICS[0];
  const selectedDay = upcomingDays.find((d) => d.iso === dayIso) ?? upcomingDays[0];
  const selectedSlot = MEET_TIME_SLOTS.find((s) => s.id === slotId) ?? MEET_TIME_SLOTS[0];

  const handleToggleMeet = () => {
    playPop(meetOpen ? 500 : 660);
    setMeetOpen((prev) => !prev);
    setFormError(null);
  };

  const handleConfirmSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError("Please enter your name so Jaivardhan knows who is booking.");
      return;
    }
    if (guestEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError("Please enter a valid email address or leave it blank.");
      return;
    }
    setFormError(null);
    playPop(780);
    setBooked(true);
  };

  const buildMeetLinks = () => {
    const { startUtc, endUtc } = getSlotUtcRange(selectedDay, selectedSlot, selectedTopic.durationMin);
    const cleanName = guestName.trim() || "Guest";
    const cleanAgenda = agenda.trim() || selectedTopic.hint;
    const title = `${selectedTopic.label}: ${cleanName} × Jaivardhan Singh`;
    const detailsText = [
      `1:1 Meet arranged via jaivardhan.dev`,
      `Topic: ${selectedTopic.label} (${selectedTopic.durationMin} min)`,
      `Slot: ${selectedDay.weekday}, ${selectedDay.dateLabel} • ${selectedSlot.label} IST`,
      `Guest: ${cleanName}${guestEmail.trim() ? ` (${guestEmail.trim()})` : ""}`,
      `Agenda: ${cleanAgenda}`
    ].join("\n");

    const gcalParams = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${startUtc}/${endUtc}`,
      details: detailsText,
      location: "Google Meet / Online",
      add: email
    });

    const mailSubject = encodeURIComponent(
      `Meet Request (${selectedDay.weekday}, ${selectedDay.dateLabel} • ${selectedSlot.label} IST) — ${cleanName}`
    );
    const mailBody = encodeURIComponent(
      `Hi Jaivardhan,\n\nI'd like to arrange a ${selectedTopic.durationMin}-minute ${selectedTopic.label} call.\n\nPreferred Slot: ${selectedDay.weekday}, ${selectedDay.dateLabel} at ${selectedSlot.label} IST (UTC+5:30)\nName: ${cleanName}${guestEmail.trim() ? `\nReply Email: ${guestEmail.trim()}` : ""}\nAgenda: ${cleanAgenda}\n\nLooking forward to connecting!`
    );

    return {
      startUtc,
      endUtc,
      title,
      detailsText,
      gcalUrl: `https://calendar.google.com/calendar/render?${gcalParams.toString()}`,
      mailtoUrl: `mailto:${email}?subject=${mailSubject}&body=${mailBody}`
    };
  };

  const handleDownloadIcs = () => {
    const { startUtc, endUtc, title, detailsText } = buildMeetLinks();
    const esc = (val: string) => val.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Jaivardhan Singh Portfolio//Meet Scheduler//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:meet-${selectedDay.iso}-${selectedSlot.id}@jaivardhan.dev`,
      `DTSTAMP:${toUtcStamp(Date.now())}`,
      `DTSTART:${startUtc}`,
      `DTEND:${endUtc}`,
      `SUMMARY:${esc(title)}`,
      `DESCRIPTION:${esc(detailsText)}`,
      `LOCATION:Google Meet / Online`,
      `ATTENDEE;CN=Jaivardhan Singh:mailto:${email}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jaivardhan-meet-${selectedDay.iso}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    playPop(700);
  };

  const meetLinks = booked && selectedDay ? buildMeetLinks() : null;

  return (
    <section className="section" id="contact">
      <article className="pop-surface socials-card pop-in" id="socials">
        <div>
          <span className="sec-tag" style={{ marginBottom: 8 }}>
            Socials • Explore More
          </span>
          <h3 style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.8rem)", marginBottom: 4 }}>
            To gather more about me? <span className="serif">Check this out.</span>
          </h3>
          <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
            Connect professionally on LinkedIn or catch behind-the-scenes shots &amp; updates on Instagram.
          </p>
        </div>

        <div className="socials-links">
          <a
            id="linkedinLink"
            href={socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill-card"
            aria-label="Open Jaivardhan Singh LinkedIn in a new tab"
          >
            <span className="social-ico linkedin">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </span>
            <div>
              <strong style={{ display: "block", fontSize: 14.5 }}>{socials.linkedin.label} ↗</strong>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{socials.linkedin.handle}</span>
            </div>
          </a>

          <a
            id="instagramLink"
            href={socials.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill-card"
            aria-label="Open Jaivardhan Singh Instagram in a new tab"
          >
            <span className="social-ico instagram">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </span>
            <div>
              <strong style={{ display: "block", fontSize: 14.5 }}>{socials.instagram.label} ↗</strong>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{socials.instagram.handle}</span>
            </div>
          </a>
        </div>
      </article>

      <div className="pop-surface finale-card" id="finaleCard" ref={cardRef}>
        <div className="mini-avatar-stack" onClick={() => scrollToSection("photos")}>
          <div className="thumbs">
            <img src="assets/photo-moon-star.jpg" alt="Crescent Moon and Star" />
            <img src="assets/photo-dusk-signal.jpg" alt="Red Light at Dusk" />
            <img src="assets/photo-canopy.jpg" alt="Night Canopy Walk" />
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--ink)" }}>Code + Camera ↗</span>
        </div>
        <div className="sec-tag" style={{ display: "block", width: "fit-content", margin: "0 auto 12px" }}>
          09 / Let&apos;s Connect
        </div>
        <h2 className="sec-title" style={{ marginBottom: 12 }}>
          Open to <span className="serif">internships</span> &amp; collabs.
        </h2>
        <p style={{ color: "var(--muted)", maxWidth: 530, margin: "0 auto 24px", lineHeight: 1.6 }}>
          4th semester B.Tech CSE at BIT Mesra. Send a confetti high-five, arrange a 1:1 meet slot, copy my email, or chat with my AI Twin!
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <button
            type="button"
            className="clap-btn"
            id="clapBtn"
            ref={clapBtnRef}
            onClick={() => onClap(clapBtnRef.current)}
          >
            <span>🙌 High-Five</span>
            <span id="clapCount" style={{ background: "#fff", padding: "4px 11px", borderRadius: 999, fontSize: 13 }}>
              {claps}
            </span>
          </button>
          <button type="button" className="btn-primary" onClick={onCopyEmail}>
            Copy {PORTFOLIO_DATA.email}
          </button>
          <button
            type="button"
            id="meetSlotBtn"
            className={`btn-glass meet-trigger-btn${meetOpen ? " is-open" : ""}`}
            aria-expanded={meetOpen}
            onClick={handleToggleMeet}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{meetOpen ? "Hide Meet Scheduler" : "Arrange a Meet"}</span>
          </button>
          <button type="button" className="btn-glass" onClick={onOpenSpotlight}>
            ✦ Open AI Twin (⌘K)
          </button>
        </div>

        {meetOpen && (
          <div className="meet-drawer" id="meetScheduler" role="region" aria-label="Arrange a 1:1 Meet Slot">
            <div className="meet-drawer-head">
              <div>
                <span className="meet-pill-badge">1:1 Video Meet • IST (UTC+5:30)</span>
                <h3>
                  Grab a <span className="serif">Meet Slot</span>
                </h3>
              </div>
              <button
                type="button"
                className="meet-close-btn"
                aria-label="Close Meet Scheduler"
                onClick={() => setMeetOpen(false)}
              >
                ✕
              </button>
            </div>

            {!booked ? (
              <form className="meet-form" onSubmit={handleConfirmSlot}>
                <div className="meet-block">
                  <span className="meet-label">01 / Topic &amp; Duration</span>
                  <div className="meet-topic-grid">
                    {MEET_TOPICS.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        className={`meet-choice${topic.id === topicId ? " active" : ""}`}
                        onClick={() => {
                          playPop(540);
                          setTopicId(topic.id);
                        }}
                      >
                        <strong>{topic.label}</strong>
                        <span>{topic.durationMin} min • {topic.hint}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="meet-split">
                  <div className="meet-block">
                    <span className="meet-label">02 / Select Day (IST)</span>
                    <div className="meet-day-grid">
                      {upcomingDays.map((day) => (
                        <button
                          key={day.iso}
                          type="button"
                          className={`meet-day-chip${day.iso === dayIso ? " active" : ""}`}
                          onClick={() => {
                            playPop(580);
                            setDayIso(day.iso);
                          }}
                        >
                          <span className="meet-day-wk">{day.weekday}</span>
                          <strong>{day.dateLabel}</strong>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="meet-block">
                    <span className="meet-label">03 / Pick Time Slot</span>
                    <div className="meet-time-grid">
                      {MEET_TIME_SLOTS.map((slot) => (
                        <button
                          key={slot.id}
                          type="button"
                          className={`meet-time-chip${slot.id === slotId ? " active" : ""}`}
                          onClick={() => {
                            playPop(620);
                            setSlotId(slot.id);
                          }}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="meet-block">
                  <span className="meet-label">04 / Your Details</span>
                  <div className="meet-inputs">
                    <input
                      type="text"
                      className="meet-input"
                      placeholder="Your name *"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      aria-label="Your name"
                    />
                    <input
                      type="email"
                      className="meet-input"
                      placeholder="Your email (optional)"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      aria-label="Your email"
                    />
                  </div>
                  <input
                    type="text"
                    className="meet-input"
                    placeholder="Quick note or agenda (e.g. SWE Intern chat, MathBridge collab)..."
                    value={agenda}
                    onChange={(e) => setAgenda(e.target.value)}
                    aria-label="Meeting agenda"
                    style={{ marginTop: 10 }}
                  />
                </div>

                {formError && <p className="meet-error">{formError}</p>}

                <div className="meet-footer">
                  <span className="meet-summary-preview">
                    {selectedDay?.weekday}, {selectedDay?.dateLabel} • {selectedSlot.label} IST ({selectedTopic.durationMin} min)
                  </span>
                  <button type="submit" className="btn-primary" id="confirmMeetBtn">
                    Arrange Meet Slot →
                  </button>
                </div>
              </form>
            ) : (
              <div className="meet-confirmed" id="meetConfirmed">
                <div className="meet-confirmed-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span>Meet Slot Prepared — Lock It In Below</span>
                </div>
                <h4>
                  {selectedDay?.weekday}, {selectedDay?.dateLabel} at {selectedSlot.label} IST
                </h4>
                <p className="meet-confirmed-sub">
                  {selectedTopic.label} ({selectedTopic.durationMin} min) with <strong>{guestName.trim()}</strong>. Add directly to Google Calendar (pre-adds <code>{email}</code>), download the <code>.ics</code> pass, or send the pre-filled email request.
                </p>

                {meetLinks && (
                  <div className="meet-confirm-actions">
                    <a
                      href={meetLinks.gcalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ textDecoration: "none" }}
                    >
                      Open Google Calendar Invite ↗
                    </a>
                    <a
                      href={meetLinks.mailtoUrl}
                      className="btn-glass"
                      style={{ textDecoration: "none" }}
                    >
                      Send Meet Email ↗
                    </a>
                    <button type="button" className="btn-glass" onClick={handleDownloadIcs}>
                      Download .ics
                    </button>
                    <button
                      type="button"
                      className="meet-reset-btn"
                      onClick={() => {
                        playPop(520);
                        setBooked(false);
                      }}
                    >
                      Change Slot
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
