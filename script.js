const tombolMenu = document.querySelector('.tombol-menu');
const menuNavigasi = document.querySelector('.menu-navigasi');
const tombolTema = document.querySelector('.tombol-tema');
const tombolAtas = document.querySelector('.tombol-atas');

const terjemahan = {
  id: {
    pageTitle: 'Portofolio Laut | PPLG',
    description: 'Portofolio UI/UX bertema laut milik seorang siswa PPLG.',
    navLabel: 'Navigasi utama', logoLabel: 'Beranda Portofolio Laut', menuLabel: 'Buka menu navigasi',
    navAbout: 'Tentang', navProjects: 'Proyek', navCertificates: 'Sertifikat', navContact: 'Kontak', languageLabel: 'Pilih bahasa', themeLabel: 'Ganti tema warna',
    heroEyebrow: 'HALO, SELAMAT DATANG DI DUNIA SAYA', heroTitleOne: 'Menjelajah ide,', heroTitleTwo: 'menciptakan makna.',
    heroDescription: 'Saya <strong>Gladisa Arumi Rosyidah</strong>, siswa PPLG yang senang merancang pengalaman digital sederhana, bersih, dan sedalam lautan.',
    heroProjects: 'Lihat proyek', heroAbout: 'Tentang saya', oceanIllustration: 'Ilustrasi penyelam di bawah laut',
    profilePhoto: 'Foto profil Gladisa Arumi Rosyidah', aboutEyebrow: 'TENTANG SAYA', aboutTitleOne: 'Sedikit tentang', aboutTitleTwo: 'saya.',
    aboutParagraphOne: 'Saya adalah pelajar kelas X RPL 3 di SMK Krian 1 Sidoarjo. Bagi saya, desain web adalah lautan ide yang terlihat tenang, tetapi penuh eksplorasi.',
    aboutParagraphTwo: 'Saya menyelami baris-baris HTML, CSS, dan JavaScript untuk menciptakan karya digital yang nyaman dilihat dan bermakna.',
    aboutParagraphThree: 'Saat ini saya sedang mempelajari HTML, CSS, dan JavaScript untuk mengubah ide menjadi karya digital yang bermanfaat.',
    projectsEyebrow: 'KARYA PILIHAN', projectsTitleOne: 'Menemukan keindahan', projectsTitleTwo: 'dalam setiap proyek.',
    projectOneTitle: 'Desain Bara Api', projectOneDescription: 'Saya membuat desain bertema bara api menggunakan aplikasi Illustrator.',
    projectTwoTitle: 'Kalkulator Sederhana', projectTwoDescription: 'Saya membuat kalkulator sederhana menggunakan Flowgorithm.',
    projectThreeTitle: 'Presentasi Canva', projectThreeDescription: 'Saya membuat presentasi menggunakan Canva.', projectDetails: 'Lihat detail',
    certificatesEyebrow: 'PENCAPAIAN', certificatesTitle: 'Sertifikat', certificateDescription: 'Sertifikat HTML',
    contactEyebrow: 'MARI TERHUBUNG', contactTitleOne: 'Punya ide menarik?', contactTitleTwo: 'Mari ngobrol.',
    location: 'Sidoarjo, Jawa Timur', copyright: '© 2026 Gladisa Arumi Rosyidah · Dibuat dengan rasa ingin tahu.', backToTop: 'Kembali ke atas'
  },
  en: {
    pageTitle: 'Ocean Portfolio | PPLG',
    description: 'An ocean-themed UI/UX portfolio by a PPLG student.',
    navLabel: 'Main navigation', logoLabel: 'Ocean Portfolio home', menuLabel: 'Open navigation menu',
    navAbout: 'About', navProjects: 'Projects', navCertificates: 'Certificates', navContact: 'Contact', languageLabel: 'Choose language', themeLabel: 'Toggle color theme',
    heroEyebrow: 'HELLO, WELCOME TO MY WORLD', heroTitleOne: 'Exploring ideas,', heroTitleTwo: 'creating meaning.',
    heroDescription: 'I am <strong>Gladisa Arumi Rosyidah</strong>, a PPLG student who enjoys designing simple, clean digital experiences as deep as the ocean.',
    heroProjects: 'View projects', heroAbout: 'About me', oceanIllustration: 'Illustration of a diver underwater',
    profilePhoto: 'Profile photo of Gladisa Arumi Rosyidah', aboutEyebrow: 'ABOUT ME', aboutTitleOne: 'A little about', aboutTitleTwo: 'me.',
    aboutParagraphOne: 'I am a Grade 10 student in class X RPL 3 at SMK Krian 1 Sidoarjo. To me, web design is an ocean of ideas that looks calm but is full of exploration.',
    aboutParagraphTwo: 'I dive into lines of HTML, CSS, and JavaScript to create digital work that is pleasant to view and meaningful.',
    aboutParagraphThree: 'I am currently learning HTML, CSS, and JavaScript to turn ideas into useful digital work.',
    projectsEyebrow: 'FEATURED WORK', projectsTitleOne: 'Finding beauty', projectsTitleTwo: 'in every project.',
    projectOneTitle: 'Ember-Inspired Design', projectOneDescription: 'I created an ember-themed design using the Illustrator app.',
    projectTwoTitle: 'Simple Calculator', projectTwoDescription: 'I built a simple calculator using Flowgorithm.',
    projectThreeTitle: 'Canva Presentation', projectThreeDescription: 'I created a presentation using Canva.', projectDetails: 'View details',
    certificatesEyebrow: 'ACHIEVEMENTS', certificatesTitle: 'Certificates', certificateDescription: 'HTML Certificate',
    contactEyebrow: "LET'S CONNECT", contactTitleOne: 'Have an interesting idea?', contactTitleTwo: "Let's talk.",
    location: 'Sidoarjo, East Java', copyright: '© 2026 Gladisa Arumi Rosyidah · Made with curiosity.', backToTop: 'Back to top'
  }
};

function setLanguage(language) {
  const text = terjemahan[language] || terjemahan.id;
  document.documentElement.lang = language;
  document.title = text.pageTitle;
  document.querySelector('meta[name="description"]').setAttribute('content', text.description);

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (text[key]) element.innerHTML = text[key];
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const key = element.dataset.i18nAria;
    if (text[key]) element.setAttribute('aria-label', text[key]);
  });

  document.querySelectorAll('[data-language]').forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle('aktif', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

tombolMenu.addEventListener('click', () => {
  const sedangTerbuka = menuNavigasi.classList.toggle('terbuka');
  tombolMenu.setAttribute('aria-expanded', sedangTerbuka);
});

document.querySelectorAll('.menu-navigasi a').forEach((tautan) => {
  tautan.addEventListener('click', () => {
    menuNavigasi.classList.remove('terbuka');
    tombolMenu.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

tombolTema.addEventListener('click', () => {
  document.body.classList.toggle('mode-gelap');
  tombolTema.textContent = document.body.classList.contains('mode-gelap') ? '🌙' : '☀️';
});

window.addEventListener('scroll', () => {
  tombolAtas.classList.toggle('tampil', window.scrollY > 400);
});

tombolAtas.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
