/**
 * self-assessment.ts — Compassionate evaluation of self-reflection responses.
 * 100% client-side, zero network calls.
 */

interface FeedbackTier {
  badge: string;
  headline: string;
  description: string;
  actions: string[];
}

const TIERS: Record<"mild" | "moderate" | "significant", FeedbackTier> = {
  mild: {
    badge: "Balanced / Early Awareness",
    headline: "Your system has good reserves, with occasional situational stress.",
    description:
      "While you experience everyday pressure, you still find moments to decompress. Preventive therapy can help reinforce boundary-setting and mindfulness before stress accumulates.",
    actions: [
      "Practice 4-4-4-4 box breathing when you feel an unexpected spike in tension.",
      "Protect non-negotiable downtime during busy work weeks.",
      "Explore whether a proactive check-in session could help streamline your coping habits.",
    ],
  },
  moderate: {
    badge: "Accumulated Strain / Signs of Burnout",
    headline: "Your nervous system has been running hot without adequate recovery.",
    description:
      "You are likely functioning effectively on the outside, but feeling depleted, anxious, or tense underneath. Therapy is highly effective at this stage to prevent deep burnout.",
    actions: [
      "Schedule a free 15-minute consultation to explore collaborative stress-reduction tools.",
      "Practice taking 5-minute restorative micro-breaks without screens during your day.",
      "Identify one area where you can delegate or say 'no' this week to protect your reserves.",
    ],
  },
  significant: {
    badge: "High Overwhelm / Exhaustion Alert",
    headline: "You are carrying an unsustainable cognitive and emotional load.",
    description:
      "You don't have to white-knuckle your way through this alone. Reaching out for professional, compassionate support can help take the weight off your shoulders and give your nervous system permission to rest.",
    actions: [
      "Book a free 15-minute consultation call with Sakthi Sundaram S to discuss personalized care.",
      "Use our sensory box-breathing tool right now to help slow racing thoughts.",
      "Remember: Asking for help is not a failure of willpower; it is an act of self-preservation.",
    ],
  },
};

export function initSelfAssessment(): void {
  const form = document.getElementById("assessment-form") as HTMLFormElement | null;
  const resultContainer = document.getElementById("assessment-result");
  const resetBtn = document.getElementById("assessment-reset-btn");
  const badgeEl = document.getElementById("result-tier-badge");
  const headlineEl = document.getElementById("result-headline");
  const descEl = document.getElementById("result-description");
  const listEl = document.getElementById("result-action-list");

  if (!form || !resultContainer || !badgeEl || !headlineEl || !descEl || !listEl) {
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const q1 = parseInt(formData.get("q1") as string, 10);
    const q2 = parseInt(formData.get("q2") as string, 10);
    const q3 = parseInt(formData.get("q3") as string, 10);
    const q4 = parseInt(formData.get("q4") as string, 10);

    // Validate that all questions are answered
    if (isNaN(q1) || isNaN(q2) || isNaN(q3) || isNaN(q4)) {
      alert("Please select an answer for all 4 questions.");
      return;
    }

    const totalScore = q1 + q2 + q3 + q4; // 0 to 8

    let tier: FeedbackTier;
    if (totalScore <= 2) {
      tier = TIERS.mild;
    } else if (totalScore <= 5) {
      tier = TIERS.moderate;
    } else {
      tier = TIERS.significant;
    }

    badgeEl.textContent = tier.badge;
    headlineEl.textContent = tier.headline;
    descEl.textContent = tier.description;

    listEl.innerHTML = "";
    tier.actions.forEach((act) => {
      const li = document.createElement("li");
      li.textContent = act;
      listEl.appendChild(li);
    });

    resultContainer.style.display = "block";
    resultContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      resultContainer.style.display = "none";
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const printBtn = document.getElementById("assessment-print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSelfAssessment);
  } else {
    initSelfAssessment();
  }
}
