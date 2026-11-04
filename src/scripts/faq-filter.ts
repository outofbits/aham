/**
 * faq-filter.ts — Client-side instant filter for FAQ items.
 * Progressively enhances the FAQ page with accessible live search.
 */

export function initFAQFilter(): void {
  const input = document.getElementById("faq-search-input") as HTMLInputElement | null;
  const counter = document.getElementById("faq-search-count") as HTMLParagraphElement | null;
  const clearBtn = document.getElementById("faq-search-clear") as HTMLButtonElement | null;
  const items = Array.from(document.querySelectorAll<HTMLDetailsElement>(".faq-item"));

  if (!input || !counter || items.length === 0) return;

  const total = items.length;

  const performFilter = () => {
    const query = input.value.trim().toLowerCase();

    if (clearBtn) {
      clearBtn.style.display = query.length > 0 ? "inline-flex" : "none";
    }

    if (!query) {
      items.forEach((item) => {
        item.style.display = "";
        // Don't modify open state if query was just cleared
      });
      counter.textContent = `Showing all ${total} questions.`;
      return;
    }

    let matchCount = 0;

    items.forEach((item) => {
      const questionText = item.querySelector(".faq-question")?.textContent?.toLowerCase() || "";
      const answerText = item.querySelector(".faq-answer")?.textContent?.toLowerCase() || "";
      const isMatch = questionText.includes(query) || answerText.includes(query);

      if (isMatch) {
        item.style.display = "";
        item.open = true; // Auto-open matching items so user can see the relevant answer
        matchCount++;
      } else {
        item.style.display = "none";
        item.open = false;
      }
    });

    if (matchCount === 0) {
      counter.textContent = `No questions found matching "${query}". Feel free to reach out directly below!`;
    } else if (matchCount === total) {
      counter.textContent = `Showing all ${total} questions.`;
    } else {
      counter.textContent = `Showing ${matchCount} of ${total} questions.`;
    }
  };

  input.addEventListener("input", performFilter);

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      input.focus();
      performFilter();
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFAQFilter);
  } else {
    initFAQFilter();
  }
}
