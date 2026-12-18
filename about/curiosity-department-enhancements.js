(() => {
  const baseAngle = 5 * Math.PI / 180;
  const maxAngle = 0.8;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function enhancePass(pass) {
    if (pass.dataset.passEnhanced === "true") return;
    pass.dataset.passEnhanced = "true";
    pass.classList.remove("hide-sm");
    pass.removeAttribute("aria-hidden");
    pass.setAttribute("role", "button");
    pass.setAttribute("tabindex", "0");
    pass.setAttribute("aria-label", "Backstage Crew ID badge. Use the arrow keys to move it; press Enter or Space to flip.");
    pass.setAttribute("aria-pressed", "false");
    pass.setAttribute("aria-grabbed", "false");

    const anchor = document.createElement("span");
    anchor.className = "pass-anchor";
    anchor.setAttribute("aria-hidden", "true");

    const strap = document.createElement("span");
    strap.className = "pass-strap";
    strap.setAttribute("aria-hidden", "true");

    const rig = document.createElement("span");
    rig.className = "pass-rig";
    rig.setAttribute("aria-hidden", "true");

    const body = document.createElement("span");
    body.className = "pass-body";
    const card = document.createElement("span");
    card.className = "pass-card";

    const front = document.createElement("span");
    front.className = "pass-face pass-front";
    front.setAttribute("aria-hidden", "true");
    while (pass.firstChild) front.appendChild(pass.firstChild);

    const back = document.createElement("span");
    back.className = "pass-face pass-back";
    back.setAttribute("aria-hidden", "true");
    back.innerHTML = "<b>CREW<br>ACCESS</b><small>FILE 002</small>";

    card.append(front, back);
    body.appendChild(card);
    rig.appendChild(body);
    pass.append(anchor, strap, rig);

    const section = pass.closest(".theatre");
    let x = 0;
    let y = reducedMotion.matches ? 0 : -220;
    let entranceInProgress = y < 0;
    let angle = baseAngle;
    let targetAngle = baseAngle;
    let velocityX = 0;
    let velocityY = 0;
    let angularVelocity = 0;
    let frame = 0;
    let activePointer = null;
    let grabLocalX = 0;
    let grabLocalY = 0;
    let startPointerX = 0;
    let startPointerY = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastPointerTime = 0;
    let lastFrameTime = 0;
    let dragged = false;
    let skipClick = false;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    function scale() {
      return parseFloat(getComputedStyle(pass).getPropertyValue("--pass-scale")) || 1;
    }

    function pivot() {
      const rect = pass.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top };
    }

    function constrainPosition(nextX, nextY, nextAngle = angle) {
      const point = pivot();
      const bounds = section ? section.getBoundingClientRect() : {
        left: 0,
        right: innerWidth,
        top: 0,
        bottom: innerHeight,
      };
      const edge = 16;
      const badgeScale = scale();
      const cos = Math.cos(nextAngle);
      const sin = Math.sin(nextAngle);
      const corners = [[-58, 0], [58, 0], [58, 108], [-58, 108]];
      const offsets = corners.map(([localX, localY]) => ({
        x: badgeScale * (localX * cos - localY * sin),
        y: badgeScale * (localX * sin + localY * cos),
      }));
      const minOffsetX = Math.min(...offsets.map(offset => offset.x));
      const maxOffsetX = Math.max(...offsets.map(offset => offset.x));
      const minOffsetY = Math.min(...offsets.map(offset => offset.y));
      const maxOffsetY = Math.max(...offsets.map(offset => offset.y));
      const minX = bounds.left + edge - point.x - minOffsetX;
      const maxX = bounds.right - edge - point.x - maxOffsetX;
      const minY = bounds.top + edge - point.y - minOffsetY;
      const maxY = bounds.bottom - edge - point.y - maxOffsetY;
      return {
        x: clamp(nextX, minX, Math.max(minX, maxX)),
        y: clamp(nextY, minY, Math.max(minY, maxY)),
      };
    }

    function render() {
      const badgeScale = scale();
      rig.style.setProperty("--pass-x", `${x}px`);
      rig.style.setProperty("--pass-y", `${y}px`);
      rig.style.setProperty("--pass-angle", `${angle}rad`);
      strap.style.setProperty("--strap-length", `${Math.max(1, Math.hypot(x, y + 44))}px`);
      strap.style.setProperty("--strap-angle", `${Math.atan2(-x, y + 44)}rad`);
    }

    function finishMotion() {
      if (section) section.classList.remove("pass-motion");
    }

    function animate() {
      frame = 0;
      if (reducedMotion.matches && activePointer === null) {
        x = 0;
        y = 0;
        angle = baseAngle;
        targetAngle = baseAngle;
        velocityX = 0;
        velocityY = 0;
        angularVelocity = 0;
        entranceInProgress = false;
        render();
        finishMotion();
        return;
      }

      const now = performance.now();
      const dt = Math.min(0.032, Math.max(0.001, (now - (lastFrameTime || now - 16)) / 1000));
      lastFrameTime = now;

      velocityX += (-24 * x - 7.5 * velocityX) * dt;
      velocityY += (-24 * y - 7.5 * velocityY) * dt;
      x += velocityX * dt;
      y += velocityY * dt;
      angularVelocity += (-18 * (angle - targetAngle) - 5.3 * angularVelocity) * dt;
      angle += angularVelocity * dt;

      if (!entranceInProgress) {
        const bounded = constrainPosition(x, y);
        if (bounded.x !== x) {
          x = bounded.x;
          velocityX = 0;
        }
        if (bounded.y !== y) {
          y = bounded.y;
          velocityY = 0;
        }
      }

      if (Math.abs(x) < 0.35 && Math.abs(y) < 0.35 &&
          Math.abs(velocityX) < 4 && Math.abs(velocityY) < 4 &&
          Math.abs(angle - targetAngle) < 0.0015 && Math.abs(angularVelocity) < 0.01) {
        x = 0;
        y = 0;
        angle = targetAngle;
        velocityX = 0;
        velocityY = 0;
        angularVelocity = 0;
        entranceInProgress = false;
        render();
        finishMotion();
        return;
      }

      render();
      frame = requestAnimationFrame(animate);
    }

    function requestAnimation() {
      if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(animate);
    }

    function flip() {
      const flipped = pass.classList.toggle("is-flipped");
      pass.setAttribute("aria-pressed", String(flipped));
    }

    pass.addEventListener("pointerenter", event => {
      if (event.pointerType === "touch" || activePointer !== null) return;
      targetAngle = baseAngle + clamp((event.clientX - pivot().x) / 58, -1, 1) * 0.035;
      requestAnimation();
    });

    pass.addEventListener("pointermove", event => {
      if (activePointer !== null) {
        if (event.pointerId !== activePointer) return;
        event.preventDefault();

        const now = performance.now();
        const elapsed = clamp((now - lastPointerTime) / 1000, 0.008, 0.06);
        velocityX = clamp(0.55 * velocityX + 0.45 * ((event.clientX - lastPointerX) / elapsed), -2200, 2200);
        velocityY = clamp(0.55 * velocityY + 0.45 * ((event.clientY - lastPointerY) / elapsed), -2200, 2200);
        dragged ||= Math.hypot(event.clientX - startPointerX, event.clientY - startPointerY) > 4;

        targetAngle = baseAngle;
        const tilt = clamp(velocityX * 0.00028 + x * 0.00032 - velocityY * 0.0001, -maxAngle, maxAngle);
        const nextAngle = reducedMotion.matches ? baseAngle : baseAngle + tilt;
        const point = pivot();
        const badgeScale = scale();
        const cos = Math.cos(nextAngle);
        const sin = Math.sin(nextAngle);
        const next = constrainPosition(
          event.clientX - badgeScale * (grabLocalX * cos - grabLocalY * sin) - point.x,
          event.clientY - badgeScale * (grabLocalX * sin + grabLocalY * cos) - point.y - 44,
          nextAngle,
        );
        angularVelocity = clamp((nextAngle - angle) / elapsed, -5, 5);
        x = next.x;
        y = next.y;
        angle = nextAngle;
        lastPointerX = event.clientX;
        lastPointerY = event.clientY;
        lastPointerTime = now;
        render();
        return;
      }

      if (event.pointerType !== "touch") {
        targetAngle = baseAngle + clamp((event.clientX - pivot().x) / 58, -1, 1) * 0.035;
        requestAnimation();
      }
    });

    pass.addEventListener("touchmove", event => {
      if (activePointer !== null) event.preventDefault();
    }, { passive: false });

    pass.addEventListener("pointerleave", () => {
      if (activePointer !== null) return;
      targetAngle = baseAngle;
      requestAnimation();
    });

    pass.addEventListener("pointerdown", event => {
      if ((event.button !== undefined && event.button !== 0) || event.isPrimary === false) return;
      event.preventDefault();
      activePointer = event.pointerId;
      dragged = false;
      entranceInProgress = false;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      const point = pivot();
      const badgeScale = scale();
      const dx = event.clientX - point.x - x;
      const dy = event.clientY - point.y - 44 - y;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      grabLocalX = (dx * cos + dy * sin) / badgeScale;
      grabLocalY = (-dx * sin + dy * cos) / badgeScale;
      startPointerX = event.clientX;
      startPointerY = event.clientY;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      lastPointerTime = performance.now();
      targetAngle = baseAngle;
      pass.style.touchAction = "none";
      pass.classList.add("is-dragging");
      pass.setAttribute("aria-grabbed", "true");
      document.documentElement.classList.add("pass-dragging");
      if (section) section.classList.add("pass-motion");
      velocityX = 0;
      velocityY = 0;
      angularVelocity = 0;
      pass.focus({ preventScroll: true });
      pass.setPointerCapture(event.pointerId);
    });

    function endDrag(event) {
      if (activePointer === null || (event && event.pointerId !== activePointer)) return;
      activePointer = null;
      pass.style.touchAction = "";
      pass.classList.remove("is-dragging");
      pass.setAttribute("aria-grabbed", "false");
      document.documentElement.classList.remove("pass-dragging");
      targetAngle = baseAngle;

      if (reducedMotion.matches) {
        x = 0;
        y = 0;
        angle = baseAngle;
        velocityX = 0;
        velocityY = 0;
        angularVelocity = 0;
        render();
        finishMotion();
      } else {
        velocityX *= 0.78;
        velocityY *= 0.78;
        angularVelocity *= 0.75;
        requestAnimation();
      }
    }

    pass.addEventListener("pointerup", endDrag);
    pass.addEventListener("pointercancel", endDrag);
    pass.addEventListener("lostpointercapture", endDrag);

    pass.addEventListener("click", event => {
      if (dragged) {
        event.preventDefault();
        dragged = false;
        return;
      }
      if (skipClick) {
        skipClick = false;
        event.preventDefault();
        return;
      }
      flip();
    });

    pass.addEventListener("keydown", event => {
      const impulses = {
        ArrowLeft: [-560, 0],
        ArrowRight: [560, 0],
        ArrowUp: [0, -560],
        ArrowDown: [0, 560],
      };
      const impulse = impulses[event.key];
      if (impulse) {
        event.preventDefault();
        if (reducedMotion.matches) {
          const next = constrainPosition(x + impulse[0] * 0.04, y + impulse[1] * 0.04);
          x = next.x;
          y = next.y;
          render();
        } else {
          if (section) section.classList.add("pass-motion");
          velocityX += impulse[0];
          velocityY += impulse[1];
          requestAnimation();
        }
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        skipClick = true;
        flip();
        setTimeout(() => { skipClick = false; }, 0);
      }
    });

    pass.addEventListener("keyup", event => {
      if (reducedMotion.matches && event.key.startsWith("Arrow")) {
        x = 0;
        y = 0;
        render();
      }
    });

    render();

    if (y < 0 && section && "IntersectionObserver" in window) {
      const entranceObserver = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        entranceObserver.disconnect();
        section.classList.add("pass-motion");
        lastFrameTime = performance.now();
        requestAnimation();
      }, { threshold: 0.05 });
      entranceObserver.observe(section);
    } else if (y < 0) {
      if (section) section.classList.add("pass-motion");
      requestAnimation();
    }
  }

  function addBackButton() {
    if (document.querySelector(".dept-back")) return;
    const button = document.createElement("button");
    button.className = "dept-back";
    button.type = "button";
    button.textContent = "← Back";
    button.setAttribute("aria-label", "Go back to the previous page");
    button.addEventListener("click", () => window.history.back());
    document.body.appendChild(button);
  }

  function addToTopButton() {
    if (document.querySelector(".dept-to-top")) return;
    const button = document.createElement("button");
    button.className = "dept-to-top";
    button.type = "button";
    button.textContent = "UP";
    button.setAttribute("aria-label", "Go to top");
    button.addEventListener("click", () => window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    }));
    document.body.appendChild(button);

  }

  function addMarginNotes() {
    const notes = [
      [".dept .case", "case-margin-note", "FILE NO. 002 / SUBJECT: RAKSHIT"],
      [".dept .trail", "trail-margin-note", "THINKING IN PROGRESS"],
    ];

    notes.forEach(([selector, className, text]) => {
      const section = document.querySelector(selector);
      if (!section || section.querySelector(`.${className}`)) return;
      const note = document.createElement("span");
      note.className = `margin-note ${className}`;
      note.setAttribute("aria-hidden", "true");
      note.textContent = text;
      section.appendChild(note);
    });
  }

  function scan() {
    document.querySelectorAll(".theatre .pass").forEach(enhancePass);
    addBackButton();
    addToTopButton();
    addMarginNotes();
  }

  scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
