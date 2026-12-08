const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// نمایش نرم بخش‌ها هنگام اسکرول
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}


// ساخت پیام سفارش و انتخاب پیام‌رسان
const orderForm = document.querySelector('#orderForm');
const formHint = document.querySelector('#formHint');

orderForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!orderForm.reportValidity()) return;

  const submitter = event.submitter;
  const destination = submitter?.value || 'instagram';
  const data = new FormData(orderForm);

  const message = [
    'سلام coode_art! برای طراحی سایت درخواست دارم.',
    '',
    `نام: ${data.get('name')}`,
    `نوع سایت: ${data.get('siteType')}`,
    `بودجه تقریبی: ${data.get('budget') || 'مشخص نشده'}`,
    `توضیحات: ${data.get('details') || 'ندارم'}`,
    '',
    'ممنون می‌شم راهنمایی‌ام کنید.'
  ].join('\\n');

  try {
    await navigator.clipboard.writeText(message);
    formHint.textContent = 'متن درخواست کپی شد. در گفت‌وگوی coode_art آن را جای‌گذاری و ارسال کن.';
  } catch (error) {
    formHint.textContent = 'گفت‌وگو باز می‌شود. متن درخواست را از اطلاعات فرم بردار و در پیام‌رسان ارسال کن.';
  }

  const destinationUrl = destination === 'telegram'
    ? 'https://t.me/coode_art'
    : 'https://www.instagram.com/coode_art/';

  window.open(destinationUrl, '_blank', 'noopener,noreferrer');
});
