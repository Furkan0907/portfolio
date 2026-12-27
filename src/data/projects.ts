import type { Text } from './i18n';

/** One row of an architecture diagram. `link` describes the arrow to the next row. */
export interface Layer {
  name: Text;
  nodes: { title: string | Text; note: Text }[];
  link?: Text;
}

export interface Part {
  name: Text;
  tech: string;
  text: Text;
  repo: string;
}

export interface Project {
  slug: string;
  name: Text;
  summary: Text;
  date: Text;
  /** Left out while the tools are not decided yet. */
  stack?: string;
  repo?: string;
  /** Shown as a button when set. */
  live?: string;
  video?: string;
  /** One measured result, shown on the home page. */
  result?: Text;
  /** The parts of the product, each in its own repository. */
  parts?: Part[];
  /** Projects with details get their own page. */
  details?: {
    problem: Text;
    work: Text[];
    layers: Layer[];
    decisions: { title: Text; text: Text }[];
    note?: Text;
  };
}

export const projects: Project[] = [
  {
    slug: 'vendora',
    name: { en: 'Vendora', tr: 'Vendora' },
    summary: {
      en: 'A complete e-commerce product where many stores sell in one place. I develop every part of it: the backend, the web and mobile apps, the AI assistant and the cloud infrastructure.',
      tr: 'Birçok mağazanın tek yerde satış yaptığı, uçtan uca bir e-ticaret ürünü. Her parçasını ben geliştiriyorum: backend, web ve mobil uygulamalar, yapay zekâ asistanı ve bulut altyapısı.',
    },
    date: { en: 'February 2026 to present', tr: 'Şubat 2026’dan beri' },
    stack: 'Java 21, Spring Boot, PostgreSQL, Redis, Angular, Flutter, Python, Docker, Terraform, AWS, Azure',
    repo: 'https://github.com/Vendora-live',
    live: 'https://vendora.live',
    parts: [
      {
        name: { en: 'Backend', tr: 'Backend' },
        tech: 'Java 21, Spring Boot, PostgreSQL, Redis',
        repo: 'https://github.com/Vendora-live/vendora-backend',
        text: {
          en: 'One API for every client: stores, orders, refunds, coupons and shipping. Stripe and iyzico payments, and more than 600 automated tests.',
          tr: 'Bütün istemcilerin kullandığı tek API: mağazalar, siparişler, iadeler, kuponlar ve kargo. Stripe ve iyzico ile ödeme, 600’den fazla otomatik test.',
        },
      },
      {
        name: { en: 'Web', tr: 'Web' },
        tech: 'Angular, TypeScript',
        repo: 'https://github.com/Vendora-live/vendora-frontend',
        text: {
          en: 'Separate areas for buyers, sellers and admins, with sales charts. In English and Turkish.',
          tr: 'Alıcı, satıcı ve yönetici için ayrı paneller ve satış grafikleri. Türkçe ve İngilizce.',
        },
      },
      {
        name: { en: 'Mobile', tr: 'Mobil' },
        tech: 'Flutter, Riverpod',
        repo: 'https://github.com/Vendora-live/vendora-mobile',
        text: {
          en: 'One Android and iOS app for buyers and sellers, with push notifications and more than 800 automated tests.',
          tr: 'Alıcılar ve satıcılar için tek bir Android ve iOS uygulaması. Anlık bildirimler ve 800’den fazla otomatik test.',
        },
      },
      {
        name: { en: 'AI assistant', tr: 'Yapay zekâ asistanı' },
        tech: 'Python, FastAPI, LangGraph',
        repo: 'https://github.com/Vendora-live/vendora-ai',
        text: {
          en: 'Turns a question about sales or orders into an SQL query, explains the result and draws a chart.',
          tr: 'Satış ya da siparişle ilgili bir soruyu SQL sorgusuna çeviriyor, sonucu açıklıyor ve grafiğini çiziyor.',
        },
      },
      {
        name: { en: 'Cloud', tr: 'Cloud' },
        tech: 'Terraform, AWS, Azure',
        repo: 'https://github.com/Vendora-live/vendora-infra',
        text: {
          en: 'Production on AWS and a separate staging environment on Azure, both written as code.',
          tr: 'AWS’de üretim ortamı, Azure’da ayrı bir staging ortamı. İkisi de kod olarak yazılı.',
        },
      },
    ],
    details: {
      problem: {
        en: 'Buyers, sellers and admins use the same system in different ways, and one order touches the cart, coupons, stock, payments, shipping and email. In the first version these parts knew too much about each other. Orders and payments even depended on each other in a circle, so a small change could break something far away.',
        tr: 'Alıcı, satıcı ve yönetici aynı sistemi farklı şekillerde kullanıyor; tek bir sipariş sepete, kupona, stoğa, ödemeye, kargoya ve e-postaya dokunuyor. İlk sürümde bu parçalar birbirini fazla tanıyordu. Sipariş ve ödeme karşılıklı olarak birbirine bağlıydı, bu yüzden küçük bir değişiklik çok uzaktaki bir yeri bozabiliyordu.',
      },
      work: [
        {
          en: 'Split the backend into business modules with Spring Modulith. A test fails if a module reaches into another one’s internals or if two modules depend on each other in a circle.',
          tr: 'Backend’i Spring Modulith ile iş modüllerine ayırdım. Bir modül diğerinin iç koduna erişirse ya da iki modül birbirine döngüyle bağlanırsa test hata veriyor.',
        },
        {
          en: 'Integrated Stripe and iyzico, including refunds and automatic refunds of payments that no order is waiting for.',
          tr: 'Stripe ve iyzico’yu bağladım. İadeler ve karşılığında bekleyen sipariş olmayan ödemelerin otomatik iadesi de buna dahil.',
        },
        {
          en: 'Wrote more than 600 automated tests. They cover what is hard to check by hand with three kinds of users, and GitHub Actions runs them on every branch.',
          tr: '600’den fazla otomatik test yazdım. Üç kullanıcı tipiyle elle denemesi zor olan durumları bunlar kontrol ediyor; GitHub Actions hepsini her branch’te çalıştırıyor.',
        },
        {
          en: 'Wrote the AWS production environment and a separate Azure staging environment in Terraform.',
          tr: 'AWS üretim ortamını ve ayrı bir Azure staging ortamını Terraform ile yazdım.',
        },
      ],
      layers: [
        {
          name: { en: 'Clients', tr: 'İstemciler' },
          nodes: [
            { title: { en: 'Web', tr: 'Web' }, note: { en: 'Angular, served from S3 and CloudFront', tr: 'Angular, S3 ve CloudFront üzerinden' } },
            { title: { en: 'Mobile', tr: 'Mobil' }, note: { en: 'Flutter', tr: 'Flutter' } },
          ],
          link: { en: 'HTTPS through Cloudflare', tr: 'Cloudflare üzerinden HTTPS' },
        },
        {
          name: { en: 'API server (EC2)', tr: 'API sunucusu (EC2)' },
          nodes: [
            { title: 'Nginx', note: { en: 'accepts traffic from Cloudflare', tr: 'Cloudflare’den gelen trafiği alır' } },
            { title: 'Spring Boot', note: { en: 'all business modules', tr: 'tüm iş modülleri' } },
            { title: 'Redis', note: { en: 'cache', tr: 'önbellek' } },
          ],
          link: { en: 'private network', tr: 'özel ağ' },
        },
        {
          name: { en: 'Behind the API', tr: 'API’nin arkasında' },
          nodes: [
            { title: 'PostgreSQL', note: { en: 'Amazon RDS', tr: 'Amazon RDS' } },
            { title: { en: 'AI assistant', tr: 'Yapay zekâ asistanı' }, note: { en: 'Python, on a separate server', tr: 'Python, ayrı sunucuda' } },
            { title: 'Stripe, iyzico', note: { en: 'payments', tr: 'ödeme' } },
          ],
        },
      ],
      decisions: [
        {
          title: { en: 'Modules instead of microservices', tr: 'Mikroservis yerine modüller' },
          text: {
            en: 'I develop this alone, so running many services would cost more than it gives. Clear module boundaries keep the parts separate while the application stays one deployment.',
            tr: 'Projeyi tek başıma geliştiriyorum; çok sayıda servisi çalıştırmanın yükü faydasından fazla olurdu. Net modül sınırları parçaları ayrı tutuyor, uygulama ise tek parça olarak yayınlanıyor.',
          },
        },
        {
          title: { en: 'Order steps live in one place', tr: 'Sipariş adımları tek yerde' },
          text: {
            en: 'The State pattern decides which status can follow which, so an order that was not shipped can never become delivered. A Facade runs the whole checkout, and the controllers only call it.',
            tr: 'Hangi durumdan hangisine geçilebileceğine State deseni karar veriyor; kargoya verilmemiş bir sipariş teslim edilmiş olamıyor. Sipariş verme sürecinin tamamını bir Facade yönetiyor, controller’lar yalnızca onu çağırıyor.',
          },
        },
        {
          title: { en: 'Payment providers behind one interface', tr: 'Ödeme sağlayıcıları tek arayüzün arkasında' },
          text: {
            en: 'Stripe and iyzico are Adapters with the same interface. The rest of the system does not know which one took the payment.',
            tr: 'Stripe ve iyzico aynı arayüzü kullanan birer Adapter. Sistemin geri kalanı ödemeyi hangisinin aldığını bilmiyor.',
          },
        },
        {
          title: { en: 'Emails that are not lost', tr: 'Kaybolmayan e-postalar' },
          text: {
            en: 'When an order is paid, the event is saved in the same database transaction (transactional outbox). If sending the email fails, it is tried again later.',
            tr: 'Sipariş ödendiğinde olay aynı veritabanı transaction’ı içinde kaydediliyor (transactional outbox). E-posta gönderilemezse daha sonra tekrar deneniyor.',
          },
        },
      ],
    },
  },
  {
    slug: 'applytrack',
    name: { en: 'ApplyTrack', tr: 'ApplyTrack' },
    summary: {
      en: 'Tracks job applications and checks the CV uploaded for each one. Serverless, and split across Azure and AWS.',
      tr: 'İş başvurularını takip ediyor ve her başvuruya yüklenen CV’yi kontrol ediyor. Sunucusuz, Azure ve AWS arasında bölünmüş.',
    },
    date: { en: 'December 2026', tr: 'Aralık 2026' },
    stack: 'Python, Azure Functions, Entra ID, AWS Lambda, S3, DynamoDB, Terraform',
    repo: 'https://github.com/Furkan0907/internship-and-job-application-tracker',
    video: 'https://youtu.be/EngsrgSrRRc',
    details: {
      problem: {
        en: 'This was the term project of my cloud computing course: one application that really uses two clouds. I chose something I needed myself, a place to keep my applications and see whether a CV can be read by applicant tracking systems.',
        tr: 'Bulut bilişim dersimin dönem projesiydi: iki bulutu gerçekten birlikte kullanan tek bir uygulama. Kendi ihtiyacım olan bir şeyi seçtim: başvurularımı tutabileceğim ve bir CV’nin aday takip sistemlerince okunup okunamadığını görebileceğim bir yer.',
      },
      work: [
        {
          en: 'Built the API on Azure Functions. Users sign in with Microsoft Entra ID and can only reach their own records.',
          tr: 'API’yi Azure Functions üzerinde yazdım. Kullanıcılar Microsoft Entra ID ile giriş yapıyor ve yalnızca kendi kayıtlarına ulaşabiliyor.',
        },
        {
          en: 'Wrote the CV check as an AWS Lambda function that starts when a file arrives in S3.',
          tr: 'CV kontrolünü, S3’e dosya geldiğinde çalışan bir AWS Lambda fonksiyonu olarak yazdım.',
        },
        {
          en: 'Described both clouds in Terraform and deployed them with GitHub Actions.',
          tr: 'İki bulutu da Terraform ile tanımladım ve GitHub Actions ile yayınladım.',
        },
      ],
      layers: [
        {
          name: { en: 'Browser', tr: 'Tarayıcı' },
          nodes: [{ title: { en: 'Single-page app', tr: 'Tek sayfalı uygulama' }, note: { en: 'Azure Static Web Apps', tr: 'Azure Static Web Apps' } }],
          link: { en: 'API call with an access token', tr: 'erişim belirteciyle API isteği' },
        },
        {
          name: { en: 'Azure', tr: 'Azure' },
          nodes: [
            { title: 'Entra ID', note: { en: 'sign-in', tr: 'giriş' } },
            { title: 'Functions', note: { en: 'Python API', tr: 'Python API' } },
            { title: 'Key Vault', note: { en: 'AWS credentials of the API', tr: 'API’nin AWS kimlik bilgileri' } },
          ],
          link: { en: 'stores the record and the PDF', tr: 'kaydı ve PDF’i saklar' },
        },
        {
          name: { en: 'AWS', tr: 'AWS' },
          nodes: [
            { title: 'S3', note: { en: 'private CV files', tr: 'gizli CV dosyaları' } },
            { title: 'Lambda', note: { en: 'started by the upload', tr: 'yükleme olayıyla başlar' } },
            { title: 'DynamoDB', note: { en: 'applications and scores', tr: 'başvurular ve puanlar' } },
          ],
        },
      ],
      decisions: [
        {
          title: { en: 'An event instead of a call', tr: 'Çağrı yerine olay' },
          text: {
            en: 'The API does not wait for the CV check. S3 starts it when the file arrives, and the page shows the score when it is ready.',
            tr: 'API, CV kontrolünü beklemiyor. Dosya geldiğinde kontrolü S3 başlatıyor, puan hazır olunca sayfada görünüyor.',
          },
        },
        {
          title: { en: 'No cloud keys in GitHub', tr: 'GitHub’da bulut anahtarı yok' },
          text: {
            en: 'GitHub Actions gets short-lived access to both clouds through OIDC. Pull requests can only plan; only the main branch can deploy.',
            tr: 'GitHub Actions iki buluta da OIDC ile kısa süreli erişim alıyor. Pull request’ler yalnızca plan çıkarabiliyor, yayınlamayı sadece main branch yapabiliyor.',
          },
        },
      ],
      note: {
        en: 'I shut the live environment down after the course to avoid costs. The demo video shows it running.',
        tr: 'Maliyet çıkmasın diye canlı ortamı dersten sonra kapattım. Demo videosunda çalışırken görebilirsin.',
      },
    },
  },
  {
    slug: 'bist-agent',
    name: { en: 'BIST 100 analysis agent', tr: 'BIST 100 analiz agent’ı' },
    summary: {
      en: 'Answers questions about 30 stocks with a language model I fine-tuned and run locally. The code does the maths, the model explains it.',
      tr: '30 hisse hakkındaki soruları, fine-tune ettiğim ve yerelde çalıştırdığım bir dil modeliyle yanıtlıyor. Hesabı kod yapıyor, model açıklıyor.',
    },
    date: { en: 'October to November 2026', tr: 'Ekim – Kasım 2026' },
    stack: 'Python, Qwen3-4B, QLoRA, Ollama, MCP, pandas',
    result: {
      en: 'Answers with a made-up number fell from 4.4% to 0% on 45 test questions.',
      tr: 'Uydurma sayı içeren cevapların oranı 45 test sorusunda %4,4’ten %0’a indi.',
    },
    details: {
      problem: {
        en: 'A language model asked about stocks will happily make up numbers. In a financial analysis that makes the answer useless, however good it sounds.',
        tr: 'Hisseler hakkında soru sorulan bir dil modeli rahatlıkla sayı uydurabiliyor. Finansal analizde bu, kulağa ne kadar iyi gelirse gelsin cevabı işe yaramaz hâle getiriyor.',
      },
      work: [
        {
          en: 'Wrote Python tools for prices, indicators, financial statements and backtests. None of them can see data published after the analysis date.',
          tr: 'Fiyat, gösterge, bilanço ve backtest için Python araçları yazdım. Hiçbiri analiz tarihinden sonra yayımlanan veriyi göremiyor.',
        },
        {
          en: 'Fine-tuned Qwen3-4B with QLoRA on 1,500 examples generated from those tools.',
          tr: 'Qwen3-4B modelini, bu araçlardan ürettiğim 1.500 örnekle QLoRA kullanarak fine-tune ettim.',
        },
        {
          en: 'Compared five versions of the system on the same 45 questions. With tools alone, 4.4% of the answers contained a made-up number. With evidence checks it was 0%.',
          tr: 'Sistemin beş sürümünü aynı 45 soruyla karşılaştırdım. Yalnızca araçlarla cevapların %4,4’ünde uydurma sayı vardı. Kanıt kontrolüyle bu oran %0 oldu.',
        },
      ],
      layers: [
        {
          name: { en: 'Question', tr: 'Soru' },
          nodes: [{ title: { en: 'Local model', tr: 'Yerel model' }, note: { en: 'understands the question and picks a tool', tr: 'soruyu anlar ve araç seçer' } }],
          link: { en: 'tool call with a date limit', tr: 'tarih sınırlı araç çağrısı' },
        },
        {
          name: { en: 'Calculation', tr: 'Hesaplama' },
          nodes: [
            { title: { en: 'Python tools', tr: 'Python araçları' }, note: { en: 'calculate every number', tr: 'bütün sayıları hesaplar' } },
            { title: { en: 'Rules in code', tr: 'Koddaki kurallar' }, note: { en: 'decide on thresholds', tr: 'eşik kararlarını verir' } },
          ],
          link: { en: 'draft answer', tr: 'taslak cevap' },
        },
        {
          name: { en: 'Check', tr: 'Kontrol' },
          nodes: [
            { title: { en: 'Evidence check', tr: 'Kanıt kontrolü' }, note: { en: 'compares the answer with the tool output', tr: 'cevabı araç çıktısıyla karşılaştırır' } },
            { title: { en: 'Fallback', tr: 'Yedek cevap' }, note: { en: 'a labelled template if the model fails twice', tr: 'model iki kez hata yaparsa etiketli şablon' } },
          ],
        },
      ],
      decisions: [
        {
          title: { en: 'Thresholds moved from the model to code', tr: 'Eşik kararları modelden koda geçti' },
          text: {
            en: 'Three rounds of retraining did not teach a 4B model to apply a numeric threshold reliably. So the code decides, and the model explains the decision.',
            tr: 'Üç eğitim turu, 4B’lik bir modele sayısal bir eşiği güvenilir şekilde uygulamayı öğretemedi. Bu yüzden kararı kod veriyor, model yalnızca açıklıyor.',
          },
        },
        {
          title: { en: 'Everything runs locally', tr: 'Her şey yerelde çalışıyor' },
          text: {
            en: 'The system never calls a cloud AI service, so the model version is fixed and results can be measured again.',
            tr: 'Sistem hiçbir bulut yapay zekâ servisini çağırmıyor. Model sürümü sabit olduğu için sonuçlar yeniden ölçülebiliyor.',
          },
        },
      ],
      note: {
        en: 'This is an educational project. It does not place orders and is not investment advice.',
        tr: 'Bu eğitim amaçlı bir proje. Emir göndermez, yatırım tavsiyesi değildir.',
      },
    },
  },
  {
    slug: 'virtual-try-on',
    name: { en: 'Virtual try-on', tr: 'Sanal kıyafet deneme' },
    summary: {
      en: 'Our capstone project, still in progress, will let people see clothes on themselves before buying. I’m responsible for MLOps: the cloud training environment, training runs, checkpoints and CI/CD. We submitted it to the TÜBİTAK 2209-A research program.',
      tr: 'Bitirme projemiz, insanların kıyafetleri satın almadan önce üzerlerinde görmesini sağlayacak. Proje devam ediyor. Ben MLOps tarafından sorumluyum: buluttaki eğitim ortamı, eğitim süreçleri, checkpoint’ler ve CI/CD. Projeyle TÜBİTAK 2209-A programına başvurduk.',
    },
    date: { en: '2026, in progress', tr: '2026, devam ediyor' },
  },
  {
    slug: 'uninexus',
    name: { en: 'UniNexus', tr: 'UniNexus' },
    summary: {
      en: 'A platform for university clubs, built as a team course project. I contributed backend features such as authentication and club requests.',
      tr: 'Üniversite kulüpleri için bir platform, ekipçe yaptığımız bir ders projesi. Kimlik doğrulama ve kulüp istekleri gibi backend özellikleriyle katkı verdim.',
    },
    date: { en: 'March to May 2026', tr: 'Mart – Mayıs 2026' },
    stack: 'C#, .NET, PostgreSQL',
    repo: 'https://github.com/UniNexus-com/uninexus-backend',
  },
  {
    slug: 'sandwich-shield',
    name: { en: 'Sandwich Shield', tr: 'Sandviç Kalkanı' },
    summary: {
      en: 'A token exchange that takes the profit out of sandwich attacks: all orders in a short round trade at the same price. I built it alone at the Monad Blitz hackathon.',
      tr: 'Sandviç saldırılarını kârsız hâle getiren bir token borsası: kısa bir turdaki bütün emirler aynı fiyattan eşleşiyor. Monad Blitz hackathonunda tek başıma yaptım.',
    },
    date: { en: 'December 2026', tr: 'Aralık 2026' },
    stack: 'Solidity, Monad testnet',
    repo: 'https://github.com/Furkan0907/monad-blitz-hackathon',
    live: 'https://monad-blitz-hackathon-jet.vercel.app',
  },
];

/** The path of one order through Vendora, shown on the home page. */
export const orderRoute: { module: string; label: Text; text: Text }[] = [
  {
    module: 'cart',
    label: { en: 'Cart', tr: 'Sepet' },
    text: { en: 'Products from different stores and one coupon wait in a single cart.', tr: 'Farklı mağazalardan ürünler ve bir kupon tek sepette bekliyor.' },
  },
  {
    module: 'checkout',
    label: { en: 'Checkout', tr: 'Sipariş verme' },
    text: {
      en: 'The cart and order rows are locked, so two requests at the same moment cannot spoil each other.',
      tr: 'Sepet ve sipariş satırları kilitleniyor; aynı anda gelen iki istek birbirini bozamıyor.',
    },
  },
  {
    module: 'order',
    label: { en: 'Order', tr: 'Sipariş' },
    text: {
      en: 'The total is calculated from current prices, the coupon is reserved, and every store gets its own part of the order.',
      tr: 'Toplam güncel fiyatlardan hesaplanıyor, kupon ayrılıyor ve her mağaza siparişin kendi parçasını alıyor.',
    },
  },
  {
    module: 'payment',
    label: { en: 'Payment', tr: 'Ödeme' },
    text: {
      en: 'Stripe or iyzico takes the payment. The order module does not know which one.',
      tr: 'Ödemeyi Stripe ya da iyzico alıyor. Sipariş modülü hangisi olduğunu bilmiyor.',
    },
  },
  {
    module: 'outbox',
    label: { en: 'Event', tr: 'Olay' },
    text: {
      en: '“Order paid” is saved in the same database transaction as the payment, so it cannot get lost.',
      tr: '“Sipariş ödendi” olayı ödemeyle aynı veritabanı transaction’ında kaydediliyor, bu yüzden kaybolmuyor.',
    },
  },
  {
    module: 'notification',
    label: { en: 'Email', tr: 'E-posta' },
    text: {
      en: 'The buyer and the stores get their emails. If sending fails, it is tried again later.',
      tr: 'Alıcıya ve mağazalara e-posta gidiyor. Gönderim başarısız olursa daha sonra tekrar deneniyor.',
    },
  },
];

export const routeText = {
  title: { en: 'What happens when someone orders on Vendora', tr: 'Vendora’da sipariş verilince ne oluyor?' },
  play: { en: 'Place an order', tr: 'Sipariş ver' },
  playing: { en: 'Order on its way', tr: 'Sipariş yolda' },
  again: { en: 'Place another order', tr: 'Bir sipariş daha ver' },
} satisfies Record<string, Text>;
