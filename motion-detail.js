
const detail = document.createElement("div");

detail.id = "motionDetail";

detail.innerHTML = `
    <div class="motion-heading">
        <h2>卡片详情</h2>
        <button id="closeMotion">×</button>
    </div>

    <div class="motion-panel">
        <strong id="motionCardName"></strong>
        <p>DEMO · 示例卡片</p>
    </div>

    <div class="motion-panel">
        <strong>卡片信息</strong>
        <p>仅用于交互动画测试</p>
    </div>
`;

deck.appendChild(detail);

const motionStyle = document.createElement("style");

motionStyle.textContent = `
    #motionDetail {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        opacity: 0;
        transform: translateY(45px);
        pointer-events: none;
        transition:
            opacity .35s ease,
            transform .55s cubic-bezier(.2,.85,.25,1);
    }

    #motionDetail.visible {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
    }

    .motion-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
    }

    .motion-heading h2 {
        font-size: 24px;
        margin: 0;
    }

    #closeMotion {
        width: 44px;
        height: 44px;
        border: none;
        border-radius: 50%;
        background: white;
        color: #171717;
        font-size: 28px;
        cursor: pointer;
    }

    .motion-panel {
        background: white;
        border-radius: 22px;
        padding: 20px;
        margin-bottom: 14px;
    }

    .motion-panel p {
        color: #8e8e93;
        font-size: 14px;
        margin-bottom: 0;
    }
`;

document.head.appendChild(motionStyle);

const originalDraw = draw;

draw = function(animate) {

    originalDraw(animate);

    if (active >= 0) {

        const height = items[active].offsetHeight;

        detail.style.top = (height + 24) + "px";

        document.getElementById(
            "motionCardName"
        ).textContent = "示例卡片 " + (active + 1);

        detail.classList.add("visible");

    } else {

        detail.classList.remove("visible");
    }
};

document.getElementById("closeMotion")
    .addEventListener("click", () => {

        active = -1;
        spread = 40;

        draw(true);
    });

draw(false);

