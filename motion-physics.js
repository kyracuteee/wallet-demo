
(function () {

    let gesture = null;
    let wheelTimer = null;

    deck.addEventListener("pointerdown", e => {

        if (!e.target.closest(".demo-card")) return;

        gesture = {
            startY: e.clientY,
            lastY: e.clientY,
            lastTime: performance.now(),
            velocity: 0,
            selected: active,
            moved: false
        };

    }, true);

    deck.addEventListener("pointermove", e => {

        if (!gesture) return;

        const now = performance.now();
        const dt = Math.max(1, now - gesture.lastTime);
        const dy = e.clientY - gesture.lastY;

        gesture.velocity =
            gesture.velocity * 0.65 +
            (dy / dt) * 0.35;

        gesture.lastY = e.clientY;
        gesture.lastTime = now;

        if (Math.abs(e.clientY - gesture.startY) > 8) {
            gesture.moved = true;
        }

    }, true);

    deck.addEventListener("pointerup", e => {

        if (!gesture) return;

        const g = gesture;
        gesture = null;

        if (!g.moved) return;

        const distance = e.clientY - g.startY;

        const velocity =
            performance.now() - g.lastTime > 100
                ? 0 : g.velocity;

        requestAnimationFrame(() => {

            if (g.selected >= 0 && distance > 50) {
                active = -1;
            }

            spread = Math.max(
                22,
                Math.min(65, 40 + velocity * 12)
            );

            draw(false);

            requestAnimationFrame(() => {
                spread = 40;
                draw(true);
            });

        });

    }, true);

    deck.addEventListener("pointercancel", () => {
        gesture = null;
    });

    deck.addEventListener("wheel", e => {

        if (active >= 0) return;

        e.preventDefault();

        spread = Math.max(
            20,
            Math.min(75, spread - e.deltaY * 0.12)
        );

        draw(false);

        clearTimeout(wheelTimer);

        wheelTimer = setTimeout(() => {
            spread = 40;
            draw(true);
        }, 150);

    }, { passive: false });

})();

