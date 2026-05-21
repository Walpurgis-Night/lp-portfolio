// FAQ アコーディオン
document.querySelectorAll('.faq__question').forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // 全て閉じる
    document.querySelectorAll('.faq__question').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.style.maxHeight = null;
    });

    // 開いていなかったものを開く
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.style.maxHeight =
        btn.nextElementSibling.scrollHeight + 'px';
    }
  });
});

// ハンバーガーメニュー
const hamburger = document.getElementById('hamburger');
const mobileNav  = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const opening = hamburger.classList.toggle('is-open');
  mobileNav.classList.toggle('is-open', opening);
  mobileNav.setAttribute('aria-hidden', String(!opening));
  hamburger.setAttribute('aria-label', opening ? 'メニューを閉じる' : 'メニューを開く');
});

// モバイルナビのリンク選択時に閉じる
document.querySelectorAll('.mobile-nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('is-open');
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-label', 'メニューを開く');
  });
});

// スクロール量でヘッダーの影を強調
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 40
    ? '0 4px 24px rgba(0,0,0,.14)'
    : '0 2px 12px rgba(0,0,0,.07)';
}, { passive: true });
