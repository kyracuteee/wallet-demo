const pages = [
    "homePage",
    "cardDetailPage",
    "cardNumbersPage",
    "transactionDetailPage",
    "transactionEditPage"
];

const colors = [
    "#6750a4",
    "#334155",
    "#287c65",
    "#3465a4",
    "#b45353",
    "#64748b",
    "#222222"
];

let cards = loadCards() || colors.map((color, i) => ({
    id: i + 1,
    name: "示例卡片 " + (i + 1),
    color: color,
    lastFour: String(1001 + i),
    image: "images/card" + (i + 1) + ".png"
}));

let selectedCard = 0;


function loadCards(){try {const a=JSON.parse(localStorage.getItem("demoCards"));return Array.isArray(a)&&a.length?a:null;}catch{return null;}}

const sampleTransactions = [
    ["示例转账", "转账", "昨天", "1173.98", "↗"],
    ["示例百货", "英格兰 London", "昨天", "9.00", "购物"],
    ["示例咖啡店", "英格兰 Wembley", "星期五", "6.20", "☕"],
    ["示例电器店", "英格兰 London", "星期五", "51.00", "购物"],
    ["示例交通", "英格兰 London", "星期五", "3.60", "🚆"],
    ["示例茶饮", "餐饮", "星期四", "6.00", "🥤"],
    ["示例外卖", "餐饮", "星期三", "14.41", "餐饮"],
    ["示例服装店", "英格兰 London", "星期一", "5.00", "购物"],
    ["示例转账", "转账", "星期一", "653.34", "↗"]
];


function saveData() {
    localStorage.setItem(
        "demoCards", JSON.stringify(cards)
    );
}

function showPage(id) {
    pages.forEach(page => {
        document.getElementById(page).hidden =
            page !== id;
    });
    window.scrollTo(0, 0);
}

function openNumbers() {
    const card = cards[selectedCard];

    card.network ??= "Visa";
    card.virtualLastFour ??= "1002";

    document.getElementById("cardNumbersPage")
        .innerHTML = `
        <header class="numbers-header">
            <button class="circle-button"
                onclick="openCard(selectedCard)">‹</button>

            <strong>卡号</strong>

            <button class="edit-button"
                onclick="editNumbers()">编辑</button>
        </header>

        <div class="numbers-content">

            <div class="number-box">
                <span>网络</span>
                <span class="number-value">
                    ${escapeDetailText(card.network)}
                </span>
            </div>

            <div class="number-box">
                <span>实体卡</span>
                <span class="number-value">
                    •••• ${escapeDetailText(card.lastFour)}
                </span>
            </div>

            <p class="number-description">
                用于识别示例实体卡的末四位数字。
            </p>

            <div class="number-box">
                <span>虚拟示例卡</span>
                <span class="number-value">
                    •••• ${escapeDetailText(card.virtualLastFour)}
                </span>
            </div>

            <p class="number-description">
                本地测试卡号，不关联真实支付账户。
            </p>

        </div>
    `;

    showPage("cardNumbersPage");
}

function editNumbers() {
    const card = cards[selectedCard];

    const network = prompt(
        "网络类型：Visa 或 Mastercard",
        card.network || "Visa"
    );

    if (network === null) return;

    if (!["Visa", "Mastercard"].includes(network)) {
        alert("请输入 Visa 或 Mastercard");
        return;
    }

    const physical = prompt(
        "实体卡示例尾号",
        card.lastFour
    );

    if (physical === null) return;

    const virtual = prompt(
        "虚拟卡示例尾号",
        card.virtualLastFour || "1002"
    );

    if (virtual === null) return;

    if (!/^\d{4}$/.test(physical) ||
        !/^\d{4}$/.test(virtual)) {
        alert("请输入四位数字");
        return;
    }

    card.network = network;
    card.lastFour = physical;
    card.virtualLastFour = virtual;

    saveData();
    openNumbers();
}

function openCard(index) {
    selectedCard = index;

    const card = cards[index];
    const page = document.getElementById(
        "cardDetailPage"
    );

    page.innerHTML = `
        <header class="detail-header">
            <button class="circle-button"
                onclick="closeCard()"><svg viewBox="0 0 24 24">
        <path d="M5 5L19 19M19 5L5 19"/>
    </svg></button>

            <div class="spacer"></div>

            <button class="circle-button"
                onclick="openNumbers()"><svg viewBox="0 0 32 32">
        <rect x="3" y="4" width="25" height="18" rx="3"/>
        <path d="M3 10H28"/>
        <path d="M8 16H12"/>
        <text x="16" y="30" font-size="10"
            stroke="none" fill="currentColor">123</text>
    </svg></button>

            <button class="circle-button"
                onclick="searchTransactions()"><svg viewBox="0 0 24 24">
        <circle cx="10" cy="10" r="7"/>
        <path d="M15 15L22 22"/>
    </svg></button>

            <button class="circle-button"
                onclick="showCardMenu()"><svg viewBox="0 0 24 24">
        <circle cx="5" cy="12" r="2"
            fill="currentColor" stroke="none"/>
        <circle cx="12" cy="12" r="2"
            fill="currentColor" stroke="none"/>
        <circle cx="19" cy="12" r="2"
            fill="currentColor" stroke="none"/>
    </svg></button>
        </header>

        <div class="detail-card"
            id="currentCard"></div>

        <h2 class="section-title">近期模拟交易</h2>

        <div class="demo-notice">
            模拟交易 · 非付款凭证
        </div>

        <div class="panel"
            id="transactionList"></div>
    `;

    document.getElementById("currentCard")
        .appendChild(createCard(card, index));

    renderTransactions();
    showPage("cardDetailPage");
    installDetailGesture();
}

function renderTransactions(keyword = "") {
    const list = document.getElementById(
        "transactionList"
    );

    list.innerHTML = sampleTransactions
        .map((t, i) => ({t, i}))
        .filter(({t}) => t[0].includes(keyword))
        .map(({t, i}) => `
            <div class="transaction-row"
                onclick="openSampleTransaction(${i})">

                <div class="transaction-icon">
                    ${t[4]}
                </div>

                <div>
                    <div class="transaction-name">
                        ${t[0]}
                    </div>
                    <div class="transaction-time">
                        ${t[1]}
                    </div>
                    <div class="transaction-time">
                        ${t[2]}
                    </div>
                </div>

                <div class="transaction-amount">
                    £${t[3]}
                </div>

                <span style="color:#c7c7cc">›</span>
            </div>
        `).join("");
}

function searchTransactions() {
    const keyword = prompt("搜索交易");
    if (keyword !== null) {
        renderTransactions(keyword);
    }
}

function showCardMenu() {
    if (confirm("是否查看卡号设置？")) {
        openNumbers();
    }
}

function editTransactionNote(index) {
    const key = "transaction-note-" + index;
    const oldNote = localStorage.getItem(key) || "";
    const note = prompt("编辑交易备注", oldNote);

    if (note === null) return;

    localStorage.setItem(key, note);
    openSampleTransaction(index);
}

function escapeDetailText(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
}

function openSampleTransaction(index) {
    const t = sampleTransactions[index];
    const note = localStorage.getItem(
        "transaction-note-" + index
    ) || "添加备注";

    const amount = Number(t[3]).toLocaleString(
        "en-GB", {
            style: "currency",
            currency: "GBP"
        }
    );

    const page = document.getElementById(
        "transactionDetailPage"
    );

    page.innerHTML = `
        <header class="detail-header">
            <button class="circle-button"
                onclick="openCard(selectedCard)">‹</button>
            <div style="flex:1"></div>
            <button class="edit-button"
                onclick="editTransactionNote(${index})">
                编辑
            </button>
        </header>

        <div class="demo-notice">
            模拟交易 · 非付款凭证
        </div>

        <div class="amount-display">
            ${amount}
        </div>

        <div class="transaction-subtitle">
            ${escapeDetailText(t[0])}
        </div>

        <div class="transaction-subtitle">
            ${escapeDetailText(t[2])}
        </div>

        <div class="panel">
            <div class="info-row">
                <strong>状态：模拟批准</strong>
            </div>

            <div class="info-row">
                <strong>累计</strong>
                <strong>${amount}</strong>
            </div>
        </div>

        <div class="panel">
            <div class="detail-location">
                <strong>商家位置</strong>
                <p>${escapeDetailText(t[0])}</p>
                <p>${escapeDetailText(t[1])}</p>
                <small>示例位置，未经验证</small>
            </div>
        </div>

        <div class="panel">
            <div class="info-row">
                <strong>备注</strong>
            </div>

            <div class="info-row"
                onclick="editTransactionNote(${index})">
                ${escapeDetailText(note)}
            </div>
        </div>
    `;

    showPage("transactionDetailPage");
    window.scrollTo(0, 0);
}
const stack=document.getElementById('cardStack');
let spread=40, gesture=null, busy=false, wheelTimer;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const duration=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:550;
function createCard(card,index){
 const el=document.createElement('div'); el.className='wallet-card'; el.dataset.id=String(card.id);
 el.style.background=`linear-gradient(135deg,${/^#[0-9a-f]{6}$/i.test(card.color)?card.color:'#64748b'},#202030)`;
 el.innerHTML=`<span class="card-demo">DEMO · 示例卡片</span><span class="card-number">•••• ${escapeDetailText(card.lastFour)}</span>`;
 el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label','示例卡片 '+card.id);
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(el.parentElement===stack) expandCard(el);}};
 return el;
}
function draw(animate=true){
 const nodes=cards.map(c=>[...stack.children].find(el=>el.dataset.id===String(c.id))).filter(Boolean);nodes.forEach((el,i)=>{el.style.transition=animate?'transform .55s cubic-bezier(.2,.85,.25,1.08)':'none';el.style.transform=`translate3d(0,${i*spread}px,0)`;el.style.zIndex=i+1;});
 stack.style.height=(Math.max(0,nodes.length-1)*spread+(nodes[0]?.offsetHeight||0)+24)+'px';
}
function renderHome(){stack.replaceChildren(...cards.map(createCard));spread=40;showPage('homePage');draw(false);}
function fly(el,from,to){
 const ghost=el.cloneNode(true);ghost.removeAttribute('tabindex');ghost.setAttribute('aria-hidden','true');Object.assign(ghost.style,{position:'fixed',left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px',margin:'0',zIndex:9999,pointerEvents:'none',transform:'none'});document.body.append(ghost);
 const a=ghost.animate([{transform:'translate(0,0)'},{transform:`translate(${to.left-from.left}px,${to.top-from.top}px) scale(${to.width/from.width},${to.height/from.height})`}],{duration:duration(),easing:'cubic-bezier(.2,.85,.25,1)',fill:'forwards'});return a.finished.catch(()=>{}).finally(()=>ghost.remove());
}
async function expandCard(el){if(busy)return;busy=true;const index=cards.findIndex(c=>String(c.id)===el.dataset.id);if(index<0){busy=false;return;}const from=el.getBoundingClientRect();const clone=el.cloneNode(true);openCard(index);const target=document.querySelector('#currentCard .wallet-card');const to=target.getBoundingClientRect();target.style.visibility='hidden';const page=document.getElementById('cardDetailPage');const others=[...page.children].filter(x=>x.id!=='currentCard');others.forEach(x=>x.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:duration()}));try{await fly(clone,from,to);}finally{target.style.visibility='';busy=false;}}
async function closeCard(){if(busy)return;busy=true;const el=document.querySelector('#currentCard .wallet-card');const from=el.getBoundingClientRect();const clone=el.cloneNode(true);const id=String(cards[selectedCard].id);renderHome();const target=[...stack.children].find(x=>x.dataset.id===id);target.style.visibility='hidden';try{await fly(clone,from,target.getBoundingClientRect());}finally{target.style.visibility='';busy=false;}}
stack.addEventListener('pointerdown',e=>{const el=e.target.closest('.wallet-card');if(!el||busy||gesture)return;clearTimeout(wheelTimer);gesture={el,id:e.pointerId,y:e.clientY,last:e.clientY,time:performance.now(),v:0,initial:spread,moved:false,sort:false,order:cards.slice(),offset:e.clientY-el.getBoundingClientRect().top};el.setPointerCapture(e.pointerId);gesture.timer=setTimeout(()=>{if(!gesture||gesture.moved)return;gesture.sort=true;el.style.zIndex=999;el.style.transform+= ' scale(1.04)';},450);});
stack.addEventListener('pointermove',e=>{const g=gesture;if(!g||g.id!==e.pointerId)return;const dy=e.clientY-g.y,now=performance.now();g.v=.65*g.v+.35*(e.clientY-g.last)/Math.max(1,now-g.time);g.last=e.clientY;g.time=now;if(Math.abs(dy)>6){g.moved=true;clearTimeout(g.timer);}if(g.sort){const y=e.clientY-stack.getBoundingClientRect().top-g.offset;const old=cards.findIndex(c=>String(c.id)===g.el.dataset.id),next=clamp(Math.round(y/spread),0,cards.length-1);if(old!==next){const [c]=cards.splice(old,1);cards.splice(next,0,c);draw(true);}g.el.style.transition='none';g.el.style.zIndex=999;g.el.style.transform=`translateY(${y}px) scale(1.04)`;}else if(g.moved){spread=clamp(g.initial+dy*.2,18,75);draw(false);}});
function finish(e){const g=gesture;if(!g||g.id!==e.pointerId)return;gesture=null;clearTimeout(g.timer);if(e.type==='pointercancel'){cards=g.order;renderHome();return;}if(g.sort){saveData();spread=40;draw();}else if(!g.moved){expandCard(g.el);}else{spread=clamp(spread+(performance.now()-g.time<100?g.v*8:0),18,75);draw(false);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!gesture){spread=40;draw();}}));}}
stack.addEventListener('pointerup',finish);stack.addEventListener('pointercancel',finish);
stack.addEventListener('wheel',e=>{if(busy||gesture)return;e.preventDefault();spread=clamp(spread-e.deltaY*.12,18,75);draw(false);clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{spread=40;draw();},160);},{passive:false});
function installDetailGesture(){const el=document.querySelector('#currentCard .wallet-card');let start=null;el.onpointerdown=e=>{if(busy)return;start=e.clientY;el.setPointerCapture(e.pointerId);};el.onpointermove=e=>{if(start!==null)el.style.transform=`translateY(${Math.max(0,e.clientY-start)*.65}px)`;};el.onpointerup=e=>{if(start===null)return;const d=e.clientY-start;start=null;el.style.transform='';if(d>65)closeCard();};el.onpointercancel=()=>{start=null;el.style.transform='';};}
document.getElementById('addButton').onclick=()=>alert('目前已预设示例卡片');
document.getElementById('searchButton').onclick=()=>{const v=prompt('搜索示例卡片尾号');const i=cards.findIndex(c=>c.lastFour===v);if(i>=0)expandCard([...stack.children].find(el=>el.dataset.id===String(cards[i].id)));else if(v!==null)alert('未找到');};
document.getElementById('moreButton').onclick=()=>{if(confirm('重置示例卡片？')){localStorage.removeItem('demoCards');location.reload();}};
window.addEventListener('resize',()=>{if(!document.getElementById('homePage').hidden)draw(false);});
renderHome();
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(console.warn);

const previousTransactionDetail = openSampleTransaction;

openSampleTransaction = function(index) {
    previousTransactionDetail(index);

    const page = document.getElementById(
        "transactionDetailPage"
    );

    page.insertAdjacentHTML("beforeend", `
        <div class="merchant-support">

            <a class="support-box"
               href="https://wise.com/help/"
               target="_blank"
               rel="noopener noreferrer">
                联系 Wise
            </a>

            <p class="support-description">
                对于无法识别或存在异议的消费，请联系 Wise 以获得帮助。
            </p>

            <button class="support-box"
                onclick="reportMerchant(${index})">
                报告不正确的商家信息
            </button>

            <p class="support-description">
                如果商家名称、类别或位置存在错误，
                可以在本地提交更正备注。
            </p>

        </div>
    `);
};

function reportMerchant(index) {
    const correction = prompt("请输入需要更正的商家信息");

    if (correction === null) return;

    localStorage.setItem(
        "merchant-correction-" + index,
        correction
    );

    alert("更正信息已保存在本地");
}


const previousTransactionDetail = openSampleTransaction;

openSampleTransaction = function(index) {
    previousTransactionDetail(index);

    const page = document.getElementById(
        "transactionDetailPage"
    );

    page.insertAdjacentHTML("beforeend", `
        <div class="merchant-support">

            <a class="support-box"
               href="https://wise.com/help/"
               target="_blank"
               rel="noopener noreferrer">
                联系 Wise
            </a>

            <p class="support-description">
                对于无法识别或存在异议的消费，请联系 Wise 以获得帮助。
            </p>

            <button class="support-box"
                onclick="reportMerchant(${index})">
                报告不正确的商家信息
            </button>

            <p class="support-description">
                如果商家名称、类别或位置存在错误，
                可以在本地提交更正备注。
            </p>

        </div>
    `);
};

function reportMerchant(index) {
    const correction = prompt("请输入需要更正的商家信息");

    if (correction === null) return;

    localStorage.setItem(
        "merchant-correction-" + index,
        correction
    );

    alert("更正信息已保存在本地");
}

