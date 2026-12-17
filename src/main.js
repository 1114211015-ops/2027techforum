import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';

// 表單送出互動提示
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('感謝您的訊息！我們將於 24 小時內與您聯繫。');
  e.target.reset();
});
