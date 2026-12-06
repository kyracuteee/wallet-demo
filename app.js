const card = document.querySelector('.wallet-card');
const addButton = document.getElementById('addButton');
const transaction = document.querySelector('.transaction');

card.style.cursor = 'pointer';
transaction.style.cursor = 'pointer';

card.addEventListener('click', () => {
    alert('Demo Card\n示例卡号：1234\n此卡仅供演示，不支持真实支付。');
});

addButton.addEventListener('click', () => {
    alert('当前为钱包演示版本。');
});

transaction.addEventListener('click', () => {
    alert('模拟交易详情\n示例商家：Demo Store\n示例金额：£10.00\n非真实交易凭证');
});

if ('serviceWorker' in navigator &&
    location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js');
}
