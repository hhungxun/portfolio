(function () {
  // Notion-style Solutions dropdown with hover grace timer + click-to-toggle
  document.querySelectorAll(".nav-drop").forEach(function (drop) {
    var btn = drop.querySelector(".nav-drop-btn");
    if (!btn) return;

    var closeTimer = null;
    var pinned = false;

    function cancelClose() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
    }

    function setOpen(open) {
      cancelClose();
      drop.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) pinned = false;
    }

    function scheduleClose() {
      if (pinned) return;
      cancelClose();
      closeTimer = setTimeout(function () {
        setOpen(false);
      }, 220);
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (drop.classList.contains("open") && pinned) {
        setOpen(false);
      } else {
        pinned = true;
        setOpen(true);
      }
    });

    drop.addEventListener("mouseenter", function () {
      if (window.matchMedia("(hover: hover)").matches) {
        cancelClose();
        setOpen(true);
      }
    });

    drop.addEventListener("mouseleave", function () {
      if (window.matchMedia("(hover: hover)").matches) {
        scheduleClose();
      }
    });

    document.addEventListener("click", function (e) {
      if (!drop.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  });

  // Interactive comparison tabs
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var buttons = group.querySelectorAll("[role='tab']");
    var container = group.parentElement;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-panel");
        buttons.forEach(function (b) {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        container.querySelectorAll("[data-tab-panel]").forEach(function (panel) {
          panel.style.display = panel.getAttribute("data-tab-panel") === target ? "" : "none";
        });
      });
    });
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        var prev = btn.textContent;
        btn.textContent = "Copied ✓";
        setTimeout(function () { btn.textContent = prev; }, 1600);
      });
    });
  });
})();
