(() => {
  // Live Razorpay Payment Page URL
  const PAYMENT_URL = "https://rzp.io/rzp/mb1wW6n";

  // 1. Synced Countdown Timer
  const STORAGE_KEY = "vardhate_offer_deadline";
  const DEFAULT_DURATION_MS = (2 * 3600 + 47 * 60 + 19) * 1000;

  let deadline = Number(sessionStorage.getItem(STORAGE_KEY));
  if (!deadline || deadline < Date.now()) {
    deadline = Date.now() + DEFAULT_DURATION_MS;
    sessionStorage.setItem(STORAGE_KEY, String(deadline));
  }

  const timerEls = [
    document.getElementById("top-countdown"),
    document.getElementById("card-countdown"),
    document.getElementById("sticky-countdown"),
  ].filter(Boolean);

  function formatTime(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  }

  function tickTimer() {
    let remaining = deadline - Date.now();
    if (remaining <= 0) {
      deadline = Date.now() + DEFAULT_DURATION_MS;
      sessionStorage.setItem(STORAGE_KEY, String(deadline));
      remaining = DEFAULT_DURATION_MS;
    }
    const text = formatTime(remaining);
    timerEls.forEach((el) => {
      el.textContent = text;
    });
  }

  tickTimer();
  setInterval(tickTimer, 1000);

  // 2. Smooth Scroll-Reveal Animations
  const revealEls = document.querySelectorAll(".reveal");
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
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 3. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-q");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 4. Checkout Modal
  const modal = document.getElementById("checkout-modal");
  const form = document.getElementById("checkout-form");
  const successBox = document.getElementById("checkout-success");
  const successMsg = document.getElementById("checkout-success-msg");
  const openBtns = document.querySelectorAll(".open-checkout");
  const closeEls = document.querySelectorAll("[data-close-modal]");

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = form.querySelector("input");
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    form.hidden = false;
    successBox.hidden = true;
  }

  openBtns.forEach((btn) => btn.addEventListener("click", openModal));
  closeEls.forEach((el) => el.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();

    if (PAYMENT_URL) {
      const url = new URL(PAYMENT_URL);
      url.searchParams.set("full_name", name);
      url.searchParams.set("name", name);
      url.searchParams.set("email", email);
      url.searchParams.set("phone", phone);
      window.location.href = url.toString();
      return;
    }

    form.hidden = true;
    successBox.hidden = false;
    successMsg.textContent = `Thanks ${name}! Your seat at ₹499 is reserved for ${email} (${phone}).`;
  });
})();
