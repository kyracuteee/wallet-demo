
(function () {

    let timer = null;
    let sorting = null;
    let startY = 0;
    let startX = 0;

    items.forEach((card, i) => {
        card.dataset.cardId = String(i);
    });

    const saved = JSON.parse(
        localStorage.getItem("demo-card-order") || "null"
    );

    if (
        Array.isArray(saved) &&
        saved.length === items.length &&
        new Set(saved).size === items.length &&
        saved.every(id =>
            items.some(c => c.dataset.cardId === id)
        )
    ) {
        const ordered = saved.map(id =>
            items.find(c => c.dataset.cardId === id)
        );

        items.splice(0, items.length, ...ordered);
        draw(false);
    }

    deck.addEventListener("pointerdown", e => {

        const card = e.target.closest(".demo-card");

        if (!card || active >= 0) return;

        startY = e.clientY;
        startX = e.clientX;

        clearTimeout(timer);

        timer = setTimeout(() => {

            sorting = card;

            card.style.zIndex = "999";
            card.style.transition = "none";
            card.style.boxShadow =
                "0 18px 35px rgba(0,0,0,.3)";

            card.style.transform =
                `translateY(${items.indexOf(card) * spread}px) scale(1.04)`;

            if (navigator.vibrate) {
                navigator.vibrate(15);
            }

        }, 450);

    }, true);

    deck.addEventListener("pointermove", e => {

        const dy = e.clientY - startY;

        if (!sorting) {

            if (
                Math.abs(dy) > 8 ||
                Math.abs(e.clientX - startX) > 8
            ) {
                clearTimeout(timer);
            }

            return;
        }

        e.stopImmediatePropagation();

        const rect = deck.getBoundingClientRect();

        const oldIndex = items.indexOf(sorting);

        const newIndex = Math.max(
            0,
            Math.min(
                items.length - 1,
                Math.round(
                    (e.clientY - rect.top) / spread
                )
            )
        );

        if (oldIndex !== newIndex) {

            items.splice(oldIndex, 1);
            items.splice(newIndex, 0, sorting);

            draw(true);
        }

        sorting.style.transition = "none";
        sorting.style.zIndex = "999";

        sorting.style.transform =
            `translateY(${e.clientY - rect.top - 20}px) scale(1.04)`;

    }, true);

    function finishSort(e) {

        clearTimeout(timer);

        if (!sorting) return;

        e.stopImmediatePropagation();

        sorting.style.boxShadow = "";

        sorting = null;
        dragging = false;
        moved = false;
        active = -1;

        localStorage.setItem(
            "demo-card-order",
            JSON.stringify(
                items.map(c => c.dataset.cardId)
            )
        );

        draw(true);
    }

    deck.addEventListener(
        "pointerup", finishSort, true
    );

    deck.addEventListener(
        "pointercancel", finishSort, true
    );

})();

