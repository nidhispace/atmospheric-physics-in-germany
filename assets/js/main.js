document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Generic filter buttons for programmes or research topics
  const filterBars = document.querySelectorAll("[data-filter-group]");
  filterBars.forEach((bar) => {
    const targetSelector = bar.getAttribute("data-filter-group");
    const items = document.querySelectorAll(targetSelector);
    const buttons = bar.querySelectorAll(".filter-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");

        items.forEach((item) => {
          const cats = (item.getAttribute("data-category") || "").split(" ");
          if (filter === "all" || cats.includes(filter)) {
            item.style.display = "";
          } else {
            item.style.display = "none";
          }
        });
      });
    });
  });

  // Persistent application readiness checklist
  const checklistItems = document.querySelectorAll(".check-item input[data-check-id]");
  const storageKey = "atmos_germany_checklist_v1";
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    saved = {};
  }

  const updateProgress = () => {
    const progressEl = document.getElementById("checklist-progress");
    if (!progressEl || checklistItems.length === 0) return;
    const doneCount = Array.from(checklistItems).filter((el) => el.checked).length;
    progressEl.textContent = `${doneCount} of ${checklistItems.length} steps completed`;
  };

  checklistItems.forEach((input) => {
    const id = input.getAttribute("data-check-id");
    if (saved[id]) {
      input.checked = true;
      input.closest(".check-item")?.classList.add("done");
    }
    input.addEventListener("change", () => {
      saved[id] = input.checked;
      input.closest(".check-item")?.classList.toggle("done", input.checked);
      try {
        localStorage.setItem(storageKey, JSON.stringify(saved));
      } catch {
        // Ignore storage errors in restricted contexts
      }
      updateProgress();
    });
  });

  updateProgress();
});
