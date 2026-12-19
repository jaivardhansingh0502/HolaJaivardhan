import { useMemo, useRef, useState } from "react";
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
  const clapBtnRef = useRef<HTMLButtonElement | null>(null);

  // Left-panel interactive copy hint
  const [copiedInline, setCopiedInline] = useState(false);

  // Right-panel tab ("message" | "meet")
  const [tab, setTab] = useState<"message" | "meet">("message");

  // Direct message form state
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderOrg, setSenderOrg] = useState("");
  const [messageText, setMessageText] = useState("");
  const [msgError, setMsgError] = useState<string | null>(null);
  const [msgSent, setMsgSent] = useState(false);

  // Meet scheduler state
  const upcomingDays = useMemo(() => getUpcomingIstDays(5), []);
  const [topicId, setTopicId] = useState<string>(MEET_TOPICS[0].id);
  const [dayIso, setDayIso] = useState<string>(() => upcomingDays[0]?.iso ?? "");
  const [slotId, setSlotId] = useState<string>(MEET_TIME_SLOTS[3].id);
  const [guestName, setGuestName] = useState("");
  const [agenda, setAgenda] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  const { socials, email, college } = PORTFOLIO_DATA;
  const selectedTopic = MEET_TOPICS.find((t) => t.id === topicId) ?? MEET_TOPICS[0];
  const selectedDay = upcomingDays.find((d) => d.iso === dayIso) ?? upcomingDays[0];
  const selectedSlot = MEET_TIME_SLOTS.find((s) => s.id === slotId) ?? MEET_TIME_SLOTS[0];

  const handleCopyClick = () => {
    onCopyEmail();
    setCopiedInline(true);
    setTimeout(() => setCopiedInline(false), 2600);
  };

  const buildDirectMailto = () => {
    const cleanName = senderName.trim() || "Visitor";
    const orgPart = senderOrg.trim() ? ` (${senderOrg.trim()})` : "";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}${orgPart}`);
    const body = encodeURIComponent(
      `Hi Jaivardhan,\n\n${messageText.trim()}\n\n—\nFrom: ${cleanName}${orgPart}${senderEmail.trim() ? `\nReply-to: ${senderEmail.trim()}` : ""}`
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim()) {
      setMsgError("Please enter your name.");
      return;
    }
    if (senderEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setMsgError("Please enter a valid email or leave it blank.");
      return;
    }
    if (!messageText.trim()) {
      setMsgError("Write a quick note about what you're building or hiring for.");
      return;
    }
    setMsgError(null);
    playPop(780);
    setMsgSent(true);
  };

  const handleConfirmSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError("Please enter your name so Jaivardhan knows who is booking.");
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
      `Guest: ${cleanName}`,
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
      `Hi Jaivardhan,\n\nI'd like to arrange a ${selectedTopic.durationMin}-minute ${selectedTopic.label} call.\n\nPreferred Slot: ${selectedDay.weekday}, ${selectedDay.dateLabel} at ${selectedSlot.label} IST (UTC+5:30)\nName: ${cleanName}\nAgenda: ${cleanAgenda}\n\nLooking forward to connecting!`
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

      <div className="contact-editorial-grid" id="finaleCard">
        <div className="contact-left">
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
            <div className="sec-tag" style={{ marginBottom: 0 }}>
              10 / Let&apos;s Connect
            </div>
            <div className="mini-avatar-stack" style={{ marginBottom: 0 }} onClick={() => scrollToSection("photos")}>
              <div className="thumbs">
                <img src="assets/photo-moon-star.jpg" alt="Crescent Moon and Star" />
                <img src="assets/photo-dusk-signal.jpg" alt="Red Light at Dusk" />
                <img src="assets/photo-canopy.jpg" alt="Night Canopy Walk" />
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink)" }}>Code + Camera ↗</span>
            </div>
          </div>

          <h2 className="contact-heading">
            Open to <span className="serif">internships</span> &amp; collabs.
          </h2>

          <button type="button" className="contact-email-btn" onClick={handleCopyClick} aria-label="Copy email address">
            <span>{email}</span>
          </button>
          <span className={`contact-copy-hint${copiedInline ? " is-copied" : ""}`}>
            {copiedInline ? "✓ copied to clipboard" : "click to copy"}
          </span>

          <div className="contact-meta-list">
            <p>{college.fullName}</p>
            <p>Ranchi, Jharkhand, India</p>
            <p>4th Sem B.Tech CSE • IST (UTC+5:30)</p>
          </div>

          <div className="contact-left-pills">
            <button
              type="button"
              className="clap-btn contact-clap"
              id="clapBtn"
              ref={clapBtnRef}
              onClick={() => onClap(clapBtnRef.current)}
            >
              <span>🙌 High-Five</span>
              <span id="clapCount" className="contact-clap-count">
                {claps}
              </span>
            </button>
            <button type="button" className="btn-glass" onClick={onOpenSpotlight}>
              ✦ AI Twin (⌘K)
            </button>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-mode-bar">
            <button
              type="button"
              className={`contact-mode-tab${tab === "message" ? " active" : ""}`}
              onClick={() => {
                playPop(560);
                setTab("message");
              }}
            >
              Send a message
            </button>
            <button
              type="button"
              id="meetSlotBtn"
              className={`contact-mode-tab${tab === "meet" ? " active" : ""}`}
              onClick={() => {
                playPop(640);
                setTab("meet");
              }}
            >
              Arrange a meet
            </button>
          </div>

          {tab === "message" ? (
            !msgSent ? (
              <form className="editorial-form" onSubmit={handleSendMessage}>
                <div className="editorial-row-2">
                  <label className="editorial-field">
                    <span>your name</span>
                    <input
                      type="text"
                      placeholder="Full name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                    />
                  </label>
                  <label className="editorial-field">
                    <span>email</span>
                    <input
                      type="email"
                      placeholder="you@company.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                    />
                  </label>
                </div>

                <label className="editorial-field">
                  <span>company / org</span>
                  <input
                    type="text"
                    placeholder="Where are you from?"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                  />
                </label>

                <label className="editorial-field">
                  <span>message</span>
                  <textarea
                    rows={3}
                    placeholder="What are you building?"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                  />
                </label>

                {msgError && <p className="meet-error">{msgError}</p>}

                <button type="submit" className="editorial-submit-btn">
                  <span>Send message</span>
                  <span>→</span>
                </button>
              </form>
            ) : (
              <div className="meet-confirmed">
                <div className="meet-confirmed-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span>Message Draft Ready</span>
                </div>
                <h4>Thanks, {senderName.trim()}!</h4>
                <p className="meet-confirmed-sub">
                  Open your mail app with this pre-filled note or switch to <strong>Arrange a meet</strong> to grab an IST slot directly.
                </p>
                <div className="meet-confirm-actions">
                  <a href={buildDirectMailto()} className="btn-primary" style={{ textDecoration: "none" }}>
                    Open Email Client ↗
                  </a>
                  <button
                    type="button"
                    className="btn-glass"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `From: ${senderName} (${senderEmail || "no email"}) — ${senderOrg || "n/a"}\n\n${messageText}`
                      );
                      playPop(700);
                    }}
                  >
                    Copy Note
                  </button>
                  <button
                    type="button"
                    className="meet-reset-btn"
                    onClick={() => {
                      playPop(520);
                      setMsgSent(false);
                    }}
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            )
          ) : !booked ? (
            <form className="meet-form" id="meetScheduler" onSubmit={handleConfirmSlot}>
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

              <div className="meet-block">
                <span className="meet-label">02 / Day (IST)</span>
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
                <span className="meet-label">03 / Slot (IST UTC+5:30)</span>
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

              <div className="editorial-row-2">
                <label className="editorial-field">
                  <span>your name *</span>
                  <input
                    type="text"
                    placeholder="Full name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                </label>
                <label className="editorial-field">
                  <span>agenda</span>
                  <input
                    type="text"
                    placeholder="Intern role, collab..."
                    value={agenda}
                    onChange={(e) => setAgenda(e.target.value)}
                  />
                </label>
              </div>

              {formError && <p className="meet-error">{formError}</p>}

              <button type="submit" className="editorial-submit-btn" id="confirmMeetBtn">
                <span>
                  Arrange Meet • {selectedDay?.weekday}, {selectedDay?.dateLabel} ({selectedSlot.label})
                </span>
                <span>→</span>
              </button>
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
                {selectedTopic.label} ({selectedTopic.durationMin} min) with <strong>{guestName.trim()}</strong>. Add to Google Calendar (pre-invites <code>{email}</code>) or download the <code>.ics</code> pass.
              </p>

              {meetLinks && (
                <div className="meet-confirm-actions">
                  <a href={meetLinks.gcalUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: "none" }}>
                    Google Calendar Invite ↗
                  </a>
                  <a href={meetLinks.mailtoUrl} className="btn-glass" style={{ textDecoration: "none" }}>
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
      </div>
    </section>
  );
}
