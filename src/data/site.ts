import type { Text } from './i18n';

export const site = {
  name: 'Furkan Demirci',
  email: 'furkandemirci888@gmail.com',
  cv: { en: 'Furkan_Demirci_CV.pdf', tr: 'Furkan_Demirci_CV_TR.pdf' },
  links: {
    github: 'https://github.com/Furkan0907',
    linkedin: 'https://www.linkedin.com/in/furkandemirci0907/',
    leetcode: 'https://leetcode.com/u/Furkan0709/',
    instagram: 'https://www.instagram.com/furkandmrci09/',
  },
};

export const ui = {
  role: { en: 'Backend & Cloud Engineer', tr: 'Backend & Cloud Engineer' },
  description: {
    en: 'Furkan Demirci is a final-year Computer Engineering student who builds backend systems and runs them in the cloud.',
    tr: 'Furkan Demirci, backend sistemler geliştiren ve onları bulutta çalıştıran bir son sınıf Bilgisayar Mühendisliği öğrencisi.',
  },
  intro: {
    en: 'I build backend systems and run them in the cloud. I’m a final-year Computer Engineering student at Akdeniz University.',
    tr: 'Backend sistemler geliştiriyor ve onları bulutta çalıştırıyorum. Akdeniz Üniversitesi’nde Bilgisayar Mühendisliği son sınıf öğrencisiyim.',
  },
  skip: { en: 'Skip to content', tr: 'İçeriğe geç' },
  menu: { en: 'Main menu', tr: 'Ana menü' },
  about: { en: 'About', tr: 'Hakkımda' },
  projects: { en: 'Projects', tr: 'Projeler' },
  experience: { en: 'Experience', tr: 'Deneyim' },
  education: { en: 'Education', tr: 'Eğitim' },
  skills: { en: 'Skills', tr: 'Yetenekler' },
  contact: { en: 'Contact', tr: 'İletişim' },
  downloadCv: { en: 'Download CV (PDF)', tr: 'CV’yi indir (PDF)' },
  otherCv: { en: 'CV in Turkish', tr: 'İngilizce CV' },
  sendEmail: { en: 'Send an email', tr: 'E-posta gönder' },
  copyEmail: { en: 'Copy address', tr: 'Adresi kopyala' },
  copied: { en: 'Address copied', tr: 'Adres kopyalandı' },
  copyFailed: { en: 'Could not copy. Select the address instead.', tr: 'Kopyalanamadı. Adresi seçerek kopyalayabilirsin.' },
  theme: { en: 'Theme: switch between light and dark', tr: 'Tema: açık ve koyu arasında geç' },
  themeShort: { en: 'Theme', tr: 'Tema' },
  readMore: { en: 'How it works', tr: 'Nasıl çalışıyor?' },
  code: { en: 'Code on GitHub', tr: 'GitHub’daki kodu' },
  demo: { en: 'Demo video', tr: 'Demo videosu' },
  live: { en: 'Open the site', tr: 'Siteyi aç' },
  privateRepo: { en: 'Private repository', tr: 'Repo herkese açık değil' },
  back: { en: 'All projects', tr: 'Tüm projeler' },
  problem: { en: 'The problem', tr: 'Problem' },
  work: { en: 'What I did', tr: 'Ne yaptım?' },
  architecture: { en: 'Architecture', tr: 'Mimari' },
  decisions: { en: 'Decisions', tr: 'Kararlar' },
  parts: { en: 'The product', tr: 'Ürünün parçaları' },
  stack: { en: 'Built with', tr: 'Kullanılan teknolojiler' },
  contactText: {
    en: 'I’m looking for backend, cloud, DevOps or MLOps work, part-time remote or on-site in Antalya. If you have a role or a question about one of my projects, email is the fastest way to reach me.',
    tr: 'Backend, cloud, DevOps veya MLOps alanında yarı zamanlı uzaktan ya da Antalya’da iş yerinde çalışabileceğim bir iş arıyorum. Bir pozisyon ya da projelerimle ilgili bir soru için bana en hızlı e-postayla ulaşabilirsin.',
  },
  notFound: { en: 'This page does not exist.', tr: 'Böyle bir sayfa yok.' },
  notFoundLink: { en: 'Go to the home page', tr: 'Ana sayfaya git' },
} satisfies Record<string, Text>;

/** Short facts next to the introduction: what a recruiter looks for first. */
export const facts: { name: Text; value: Text }[] = [
  {
    name: { en: 'Looking for', tr: 'Aradığım iş' },
    value: {
      en: 'Backend with Spring Boot first, also FastAPI, cloud, DevOps and MLOps',
      tr: 'Öncelikle Spring Boot ile backend; ayrıca FastAPI, cloud, DevOps ve MLOps',
    },
  },
  {
    name: { en: 'Where', tr: 'Nerede' },
    value: {
      en: 'Part-time remote, or on-site in Antalya',
      tr: 'Yarı zamanlı uzaktan ya da Antalya’da iş yerinde',
    },
  },
  {
    name: { en: 'Graduation', tr: 'Mezuniyet' },
    value: { en: 'June 2027 (expected)', tr: 'Haziran 2027 (beklenen)' },
  },
];

export const about: Text[] = [
  {
    en: 'Most of my time goes into Vendora. It started as a two-person course project, and I kept building it after the course ended. I now develop all of it on my own. Today it is a full product: a backend with more than 600 automated tests, a web app, a mobile app, an AI assistant and its own infrastructure on AWS.',
    tr: 'En çok zaman verdiğim proje Vendora. İki kişilik bir ders projesi olarak başladı, ders bittikten sonra geliştirmeye devam ettim. Şu an tamamını tek başıma geliştiriyorum. Bugün 600’den fazla otomatik testi olan backend’i, web ve mobil uygulaması, yapay zekâ asistanı ve AWS üzerindeki altyapısıyla bütün bir ürün.',
  },
  {
    en: 'The hardest part was the order system. It depended on too many other parts, so every change could break something else. I had to split a working system into modules, choose which design patterns really fit, and keep everything running for three kinds of users: buyers, sellers and admins.',
    tr: 'Beni en çok zorlayan kısım sipariş altyapısıydı. Çok fazla bileşene bağlıydı, her değişiklik başka bir yeri bozabiliyordu. Çalışan bir sistemi modüllere ayırmam, hangi tasarım desenlerinin gerçekten uyduğuna karar vermem ve bunu yaparken alıcı, satıcı ve yönetici olmak üzere üç kullanıcı tipini de çalışır tutmam gerekti.',
  },
  {
    en: 'I’m curious about distributed systems and microservice architecture. Lately I also work on MLOps: in our capstone project, which we submitted to the TÜBİTAK 2209-A research program, I’m responsible for training the model in the cloud and for CI/CD.',
    tr: 'Dağıtık sistemlere ve mikroservis mimarisine meraklıyım. Son dönemde MLOps tarafında da çalışıyorum: TÜBİTAK 2209-A programına başvurduğumuz bitirme projemizde modelin bulutta eğitilmesinden ve CI/CD süreçlerinden sorumluyum.',
  },
];

export const jobs: { title: Text; company: string; place: Text; date: Text; points: Text[] }[] = [
  {
    title: { en: 'Software Development Intern', tr: 'Yazılım Geliştirme Stajyeri' },
    company: 'Revlo AI',
    place: { en: 'Antalya, hybrid', tr: 'Antalya, hibrit' },
    date: { en: 'June to August 2026', tr: 'Haziran – Ağustos 2026' },
    points: [
      {
        en: 'Built Python web scrapers for 15 websites in a team of 5-6 interns and exposed them as FastAPI endpoints.',
        tr: '5-6 kişilik stajyer ekibinde 15 web sitesi için Python scraper’ları yazdım ve bunları FastAPI endpoint’leri olarak sundum.',
      },
      {
        en: 'Validated the data with Pydantic and wrote shared modules for cleaning, retries and logging.',
        tr: 'Veriyi Pydantic ile doğruladım; temizleme, tekrar deneme ve loglama için ortak modüller yazdım.',
      },
      {
        en: 'Moved high-volume scrapers to asynchronous requests with asyncio and httpx.',
        tr: 'Yoğun çalışan scraper’ları asyncio ve httpx ile asenkron hâle getirdim.',
      },
    ],
  },
];

export const school = {
  name: { en: 'Akdeniz University', tr: 'Akdeniz Üniversitesi' },
  degree: { en: 'B.Sc. in Computer Engineering, taught in English', tr: 'Bilgisayar Mühendisliği Lisans (İngilizce)' },
  date: { en: '2022 to June 2027 (expected)', tr: '2022 – Haziran 2027 (beklenen)' },
} satisfies Record<string, Text>;

export const skills: { name: Text; items: Text }[] = [
  {
    name: { en: 'Languages', tr: 'Programlama dilleri' },
    items: { en: 'Java, Python, SQL, TypeScript, C, Bash, C# (basic)', tr: 'Java, Python, SQL, TypeScript, C, Bash, C# (temel)' },
  },
  {
    name: { en: 'Backend', tr: 'Backend' },
    items: {
      en: 'Spring Boot, Spring Security, Spring Data JPA, REST APIs, JWT, OAuth2, FastAPI, Pydantic',
      tr: 'Spring Boot, Spring Security, Spring Data JPA, REST API, JWT, OAuth2, FastAPI, Pydantic',
    },
  },
  {
    name: { en: 'Cloud and DevOps', tr: 'Cloud ve DevOps' },
    items: {
      en: 'AWS, Azure, Terraform, Docker, Kubernetes (basic), GitHub Actions, Nginx, Linux, Git',
      tr: 'AWS, Azure, Terraform, Docker, Kubernetes (temel), GitHub Actions, Nginx, Linux, Git',
    },
  },
  {
    name: { en: 'Databases and testing', tr: 'Veritabanı ve test' },
    items: { en: 'PostgreSQL, Redis, Flyway, JUnit, Testcontainers, pytest', tr: 'PostgreSQL, Redis, Flyway, JUnit, Testcontainers, pytest' },
  },
  {
    name: { en: 'Data and machine learning', tr: 'Veri ve makine öğrenmesi' },
    items: {
      en: 'pandas, NumPy, LLM fine-tuning (QLoRA), model evaluation, Ollama',
      tr: 'pandas, NumPy, QLoRA ile LLM fine-tuning, model değerlendirme, Ollama',
    },
  },
  {
    name: { en: 'Spoken languages', tr: 'Yabancı dil' },
    items: { en: 'Turkish (native), English (B2)', tr: 'Türkçe (ana dil), İngilizce (B2)' },
  },
];
