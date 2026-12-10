(function () {
  "use strict";

  // Optional: Add a WhatsApp number with country code (no '+' or spaces), e.g. "919876543210".
  // Leave empty ("") so guests can pick a recipient directly in WhatsApp.
  const CONFIG = {
    whatsappNumber: "919846035878",
    weddingDateISO: "2026-12-28T10:00:00+05:30",
    storageKey: "aneeta_jaison_blush_wishes_v1",
  };

  const body = document.body;
  const cover = document.getElementById("cover");
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-btn");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const musicLabel = document.getElementById("music-label");

  const cdD = document.getElementById("cd-d");
  const cdH = document.getElementById("cd-h");
  const cdM = document.getElementById("cd-m");
  const cdS = document.getElementById("cd-s");
  const cdLabel = document.getElementById("countdown-label");

  const wishesForm = document.getElementById("wishes-form");
  const guestNameInput = document.getElementById("guest-name");
  const guestAttendanceSelect = document.getElementById("guest-attendance");
  const guestMessageInput = document.getElementById("guest-message");
  const wishesFeedback = document.getElementById("wishes-feedback");
  const wishesList = document.getElementById("wishes-list");
  const wishesCount = document.getElementById("wishes-count");
  const whatsappRsvpBtn = document.getElementById("whatsapp-rsvp-btn");

  const saveCalBtn = document.getElementById("save-calendar-btn");
  const whatsappShareBtn = document.getElementById("whatsapp-share-btn");
  const shareBtn = document.getElementById("share-btn");
  const actionStatus = document.getElementById("action-status");
  const replayCoverBtn = document.getElementById("replay-cover-btn");

  let labelTimeout = null;
  let fadeTimer = null;

  // Generate falling petals
  (function createPetals() {
    const wrap = document.getElementById("petals");
    if (!wrap) return;
    for (let i = 0; i < 18; i += 1) {
      const p = document.createElement("div");
      p.className = "petal";
      p.style.left = `${Math.random() * 100}%`;
      p.style.top = `${-20 + Math.random() * -80}px`;
      p.style.animationDuration = `${6 + Math.random() * 8}s`;
      p.style.animationDelay = `${Math.random() * 8}s`;
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      p.style.opacity = `${0.3 + Math.random() * 0.4}`;
      wrap.appendChild(p);
    }
  })();

  // Music controls
  function setPlayingUI(isPlaying, showTrackLabel) {
    musicBtn.classList.toggle("playing", isPlaying);
    iconPlay.style.display = isPlaying ? "none" : "";
    iconPause.style.display = isPlaying ? "" : "none";

    clearTimeout(labelTimeout);
    if (isPlaying && showTrackLabel) {
      musicLabel.style.display = "block";
      labelTimeout = setTimeout(() => {
        musicLabel.style.display = "none";
      }, 3800);
    } else if (!isPlaying) {
      musicLabel.style.display = "none";
    }
  }

  function fadeInAudio(targetVol) {
    clearInterval(fadeTimer);
    audio.volume = 0.05;
    let step = 0;
    fadeTimer = setInterval(() => {
      step += 1;
      audio.volume = Math.min(targetVol, 0.05 + (targetVol - 0.05) * (step / 16));
      if (step >= 16) clearInterval(fadeTimer);
    }, 80);
  }

  function openInvitation() {
    cover.classList.add("open");
    body.classList.remove("cover-locked");
    setTimeout(() => {
      if (cover.classList.contains("open")) {
        cover.style.display = "none";
      }
    }, 850);

    triggerVisibleReveals();

    audio
      .play()
      .then(() => {
        fadeInAudio(0.45);
        setPlayingUI(true, true);
      })
      .catch(() => {
        setPlayingUI(false, false);
      });
  }

  function toggleMusic() {
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          fadeInAudio(0.45);
          setPlayingUI(true, true);
        })
        .catch(() => setPlayingUI(false, false));
    } else {
      clearInterval(fadeTimer);
      audio.pause();
      setPlayingUI(false, false);
    }
  }

  cover.addEventListener("click", openInvitation);
  cover.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openInvitation();
    }
  });

  replayCoverBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    cover.style.display = "flex";
    requestAnimationFrame(() => {
      cover.classList.remove("open");
      body.classList.add("cover-locked");
    });
  });

  musicBtn.addEventListener("click", toggleMusic);
  audio.addEventListener("play", () => setPlayingUI(true, false));
  audio.addEventListener("pause", () => setPlayingUI(false, false));

  // Wedding countdown — Monday, 28 December 2026 at 10:00 AM IST
  const weddingTarget = new Date(CONFIG.weddingDateISO).getTime();

  function updateCountdown() {
    const now = Date.now();
    const diff = weddingTarget - now;

    if (diff <= 0) {
      [cdD, cdH, cdM, cdS].forEach((el) => {
        el.textContent = "00";
      });
      const hoursPast = Math.abs(diff) / 3600000;
      cdLabel.textContent =
        hoursPast < 14
          ? "Today is the Wedding Day!"
          : "Happily Married · Thank you for your blessings";
      return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    cdD.textContent = String(d).padStart(2, "0");
    cdH.textContent = String(h).padStart(2, "0");
    cdM.textContent = String(m).padStart(2, "0");
    cdS.textContent = String(s).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Wishes & RSVP Wall
  const defaultWishes = [
    {
      name: "Aneeta & Jaison",
      attendance: "With Love",
      message:
        "Thank you for your prayers, love, and presence as we celebrate our wedding in Poovar. Feel free to leave your blessing below!",
    },
  ];

  function loadWishes() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return [...defaultWishes];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : [...defaultWishes];
    } catch (_err) {
      return [...defaultWishes];
    }
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(wishes));
    } catch (_err) {
      // Ignore storage quota errors
    }
  }

  function renderWishes() {
    const wishes = loadWishes();
    wishesList.innerHTML = "";
    wishesCount.textContent = `${wishes.length} ${wishes.length === 1 ? "Note" : "Notes"}`;

    wishes.forEach((wish) => {
      const item = document.createElement("div");
      item.className = "wish-item";

      const head = document.createElement("div");
      head.className = "wish-item-head";

      const author = document.createElement("span");
      author.className = "wish-author";
      author.textContent = wish.name;

      const tag = document.createElement("span");
      tag.className = "wish-tag";
      tag.textContent = wish.attendance;

      head.appendChild(author);
      head.appendChild(tag);

      const msg = document.createElement("p");
      msg.className = "wish-msg";
      msg.textContent = wish.message;

      item.appendChild(head);
      item.appendChild(msg);
      wishesList.appendChild(item);
    });
  }

  wishesForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = guestNameInput.value.trim();
    const attendance = guestAttendanceSelect.value;
    const message =
      guestMessageInput.value.trim() ||
      "Wishing Aneeta & Christudason a lifetime of love, faith, and happiness!";

    if (!name) {
      wishesFeedback.textContent = "Please enter your name to post a blessing.";
      guestNameInput.focus();
      return;
    }

    const wishes = loadWishes();
    wishes.unshift({ name, attendance, message });
    saveWishes(wishes);
    renderWishes();

    wishesForm.reset();
    wishesFeedback.textContent = "Thank you! Your blessing has been posted.";
  });

  whatsappRsvpBtn.addEventListener("click", () => {
    const name = guestNameInput.value.trim() || "A dear friend/family member";
    const attendance = guestAttendanceSelect.value;
    const message =
      guestMessageInput.value.trim() || "Warmest wishes and blessings for your wedding!";

    const text = [
      "Wedding RSVP & Wishes — Aneeta & Christudason (Jaison)",
      `Name: ${name}`,
      `Attending: ${attendance}`,
      `Message: ${message}`,
    ].join("\n");

    const base = CONFIG.whatsappNumber
      ? `https://wa.me/${CONFIG.whatsappNumber}`
      : "https://wa.me/";
    window.open(`${base}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });

  renderWishes();

  // Download .ics calendar file
  saveCalBtn.addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Aneeta and Christudason Wedding//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:aneeta-christudason-20261228@poovar",
      "DTSTAMP:20261210T050000Z",
      "DTSTART:20261228T043000Z",
      "DTEND:20261228T093000Z",
      "SUMMARY:Wedding of Aneeta John Morasi & Christudason C David (Jaison)",
      "LOCATION:St. Bartholomew Church, Poovar & Sruthi Royal Auditorium, Poovar",
      "DESCRIPTION:Holy Matrimony at 10:00 AM at St. Bartholomew Church, Poovar, followed by Reception at Sruthi Royal Auditorium, Poovar.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Aneeta-and-Christudason-Wedding.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    actionStatus.textContent = "Calendar invite downloaded!";
  });

  // WhatsApp direct invite share
  const inviteSummaryText =
    "You are warmly invited to the wedding of Aneeta John Morasi & Christudason C David (Jaison) on Monday, 28th December 2026 at 10:00 AM at St. Bartholomew Church, Poovar, followed by Reception at Sruthi Royal Auditorium, Poovar.";

  whatsappShareBtn.addEventListener("click", () => {
    const fullText = `${inviteSummaryText}\n\nInvitation Link: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(fullText)}`, "_blank", "noopener,noreferrer");
  });

  // Web Share / Copy Link
  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: "Aneeta John Morasi & Christudason C David (Jaison) — Wedding Invitation",
      text: inviteSummaryText,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (_err) {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${inviteSummaryText}\n${window.location.href}`);
      actionStatus.textContent = "Invitation link copied to clipboard!";
    } catch (_err) {
      actionStatus.textContent = "Copy the page URL from your browser to share.";
    }
  });

  // Scroll Reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  function triggerVisibleReveals() {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
