/**
 * Translation dictionaries: English (default) and Vietnamese.
 *
 * Only user-facing copy lives here. Structural data (image paths, URLs,
 * technology lists, icons) stays in the components and is keyed by id.
 */

export const LANGUAGES = ["en", "vi"] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "en";

const en = {
  meta: {
    label: "EN",
    name: "English",
    switchTo: "Chuyển sang Tiếng Việt",
  },
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    experience: "Experience",
    education: "Education",
    contact: "Contact",
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Switch to light theme",
    toggleThemeDark: "Switch to dark theme",
  },
  hero: {
    availability: "Open to new opportunities",
    location: "Ho Chi Minh City, Vietnam",
    role: "Frontend developer, growing into full-stack.",
    description:
      "I have spent 2 years building production interfaces with Vue\u00a03 and Nuxt\u00a03. Outside work I am going deeper into backend with NestJS, SQL and real-time systems.",
    viewWork: "View work",
    getInTouch: "Get in touch",
    terminal: "Quick facts terminal",
  },
  cv: {
    view: "View CV",
    download: "Download CV",
  },
  about: {
    title: "About me",
    subtitle: "Frontend by profession, backend in progress.",
    portraitAlt: "Portrait of Bui Trung Hieu",
    photoAlt: "Bui Trung Hieu at a mountain lookout above the city at night",
    paragraphLead:
      "Frontend is my specialty. Backend is what I am working on to become a full-stack developer.",
    paragraphOne:
      "At Smart Digitech I work in Vue\u00a03 and Nuxt\u00a03, on website templates and a multi-store ecommerce dashboard with orders, inventory, shipping and POS. I wrote most of that dashboard’s frontend, so much of my day goes into complex forms, large tables and keeping shared components consistent.",
    paragraphTwo:
      "I learn backend by building complete products. THBookStore covered payments, stock and file access control; Realtime Chat covered WebSockets, WebRTC and token-based authentication. Both run on NestJS, one with MongoDB and the other with MySQL.",
    metrics: {
      experience: "Years of professional experience",
      templates: "Website templates built",
      clients: "Clients on the platform",
    },
  },
  projects: {
    title: "Projects",
    subtitle: "Two full-stack projects, from interface to database.",
    viewAll: "All projects on GitHub",
    live: "Live demo",
    source: "Source code",
    architecture: "Architecture",
    items: {
      "book-store": {
        title: "THBookStore",
        description:
          "My final-year project: an online store for print books and eBooks, with an in-browser reader, vouchers, reviews and an admin panel for stock and orders.",
        highlights: [
          "Full eBooks stream through the API to buyers only; everyone else gets a preview.",
          "VNPay and MoMo callbacks are checked for signature and amount, and each payment settles once.",
          "The Gemini book advisor recommends only titles in the catalogue.",
        ],
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "A Slack-style messaging app for teams, with public and private channels, direct messages, replies, reactions, search and file sharing.",
        highlights: [
          "Voice and video calls over WebRTC, with Socket.IO for signalling.",
          "Online presence, typing indicators and read receipts in real time.",
          "Rotating refresh tokens with reuse detection, plus rate limiting on sign-in.",
        ],
      },
    },
  },
  skills: {
    title: "Skills",
    subtitle: "Vue and Nuxt at work, React and NestJS in my own projects.",
    primary: "Main stack",
    secondary: "Also work with",
    categories: {
      frameworks: "Frameworks & Libraries",
      languages: "Languages & Styling",
      backend: "Backend & Data",
      tools: "Tools & Practices",
    },
  },
  experience: {
    title: "Experience",
    subtitle: "Two years of frontend work on products with real customers.",
    stats: {
      commits: "of the dashboard’s 705 commits",
      components: "Vue components",
      routes: "routes",
      stores: "Pinia stores",
    },
    items: {
      "smart-digitech": {
        period: "Jun 2025 - Present",
        role: "Frontend Developer",
        groups: [
          {
            title: "Website templates",
            points: [
              "Built and customised 20+ responsive templates for a platform serving about 4,000 clients: nail salons, restaurants, dental, automotive, electronics, pets and more.",
              "Developed shared components and contact form, analytics and SEO plugins reused across all templates.",
              "Optimised templates for SEO, load speed and accessibility, and resolved client-reported UI bugs.",
            ],
          },
          {
            title: "Multi-tenant ecommerce admin dashboard (Frontend Developer, Mar - Dec 2026)",
            points: [
              "Developed most of the frontend of a back office where shops manage catalog, stock, orders and customers, embedded as an iframe in the Newzen platform.",
              "Built catalog (multi-option variants, auto-saving inline edits, SKU/barcode validation), inventory (purchase orders, transfers, stock counts with approval, oversell handling) and website, POS and sales-staff orders with returns and refunds.",
              "Delivered customer profiles, wholesale pricing, discounts, buy-X-get-Y promotions, reports, and tax, payment, shipping zone and POS settings.",
              "Integrated UPS, FedEx and GHTK shipping rates, Ably real-time notifications and a CopilotKit AI chat assistant.",
              "Built a shared data table and unsaved-changes guard, background Excel import/export with live progress, iframe authentication with per-tab sessions, dark mode, Vietnamese/English localisation, mobile layouts and barcode PDF printing.",
              "Stack: Vue\u00a03, TypeScript, Vite, Pinia, Vue Router, Ant Design Vue, Tailwind CSS, SCSS, Axios, vue-i18n, Chart.js, CKEditor 5, Ably, CopilotKit, jsPDF.",
            ],
          },
        ],
      },
      ploggvn: {
        period: "Nov 2024 - May 2025",
        role: "Frontend Developer",
        groups: [
          {
            title: "",
            points: [
              "Built and maintained responsive user interfaces for two web products, Inservio and Synode.",
              "Delivered new features from product requirements and integrated the frontend with backend APIs.",
              "Fixed bugs, improved frontend performance, and ran QA testing and UI validation to keep releases stable.",
            ],
          },
        ],
      },
    },
  },
  education: {
    title: "Education",
    subtitle: "My degree, certifications and English level.",
    degree: {
      field: "BSc (Hons) Computing",
      period: "Jan 2022 - Jan 2026",
      project:
        "Final-year project: THBookStore, an e-commerce platform for physical books and eBooks with an integrated online reader.",
    },
    certificationsTitle: "Certifications & languages",
    certifications: {
      fullstack: {
        title: "The Complete Full-Stack Web Development Bootcamp",
        issuer: "Udemy, 62 hours",
        date: "Sep 2026",
      },
      responsive: {
        title: "Responsive Web Design",
        issuer: "freeCodeCamp, 300 hours",
        date: "Jun 2025",
      },
      english: {
        title: "English, VSTEP B2",
        issuer: "VSTEP",
        date: "",
      },
    },
    viewCredential: "View credential",
  },
  contact: {
    title: "Contact",
    headline: "Let’s talk.",
    description:
      "I am looking for a frontend role, ideally on a team where I can also take on backend work. Email is the quickest way to reach me.",
    copyEmail: "Copy email",
    copied: "Copied",
    copySuccess: "Email address copied to clipboard",
    copyFailed: "Couldn’t copy automatically. Here is the address:",
    phone: "Phone",
    location: "Location",
    locationValue: "Ho Chi Minh City, Vietnam",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: {
    builtWith: "Built with Next.js and Tailwind CSS",
    backToTop: "Back to top",
  },
};

/** English is the source of truth for the dictionary shape. */
export type Translation = typeof en;

/** Vietnamese must mirror that shape exactly. TypeScript enforces it here. */
const vi: Translation = {
  meta: {
    label: "VI",
    name: "Tiếng Việt",
    switchTo: "Switch to English",
  },
  nav: {
    about: "Giới thiệu",
    projects: "Dự án",
    skills: "Kỹ năng",
    experience: "Kinh nghiệm",
    education: "Học vấn",
    contact: "Liên hệ",
    skip: "Bỏ qua, đến nội dung chính",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    toggleTheme: "Chuyển sang giao diện sáng",
    toggleThemeDark: "Chuyển sang giao diện tối",
  },
  hero: {
    availability: "Sẵn sàng cho cơ hội mới",
    location: "TP. Hồ Chí Minh, Việt Nam",
    role: "Frontend developer, đang tiến tới fullstack.",
    description:
      "Tôi có 2 năm xây dựng giao diện cho sản phẩm thực tế bằng Vue\u00a03 và Nuxt\u00a03. Ngoài công việc, tôi tập trung học sâu backend với NestJS, SQL và hệ thống realtime.",
    viewWork: "Xem dự án",
    getInTouch: "Liên hệ",
    terminal: "Terminal thông tin nhanh",
  },
  cv: {
    view: "Xem CV",
    download: "Tải CV",
  },
  about: {
    title: "Về tôi",
    subtitle: "Chuyên frontend, đang mở rộng sang backend.",
    portraitAlt: "Ảnh chân dung Bui Trung Hieu",
    photoAlt: "Bui Trung Hieu trên đài ngắm cảnh, phía sau là thành phố về đêm",
    paragraphLead:
      "Frontend là chuyên môn chính của tôi. Backend là phần tôi đang đầu tư để trở thành fullstack developer.",
    paragraphOne:
      "Tại Smart Digitech, tôi dùng Vue\u00a03 và Nuxt\u00a03 để làm template website và dashboard ecommerce đa cửa hàng, gồm đơn hàng, kho, vận chuyển và POS. Tôi viết phần lớn frontend của dashboard này, nên công việc hằng ngày xoay quanh form phức tạp, bảng dữ liệu lớn và việc giữ các component dùng chung nhất quán.",
    paragraphTwo:
      "Tôi học backend bằng cách làm sản phẩm hoàn chỉnh. Với THBookStore, tôi xử lý thanh toán, tồn kho và quyền truy cập file. Với Realtime Chat, tôi làm việc với WebSocket, WebRTC và xác thực bằng token. Cả hai đều chạy trên NestJS, một dự án dùng MongoDB, dự án còn lại dùng MySQL.",
    metrics: {
      experience: "Năm kinh nghiệm đi làm",
      templates: "Template website đã làm",
      clients: "Khách hàng trên nền tảng",
    },
  },
  projects: {
    title: "Dự án",
    subtitle: "Hai dự án fullstack, làm từ giao diện đến cơ sở dữ liệu.",
    viewAll: "Tất cả dự án trên GitHub",
    live: "Xem demo",
    source: "Mã nguồn",
    architecture: "Kiến trúc",
    items: {
      "book-store": {
        title: "THBookStore",
        description:
          "Đồ án tốt nghiệp: cửa hàng trực tuyến bán sách giấy và eBook, có trình đọc sách trên web, voucher, đánh giá và trang quản trị kho, đơn hàng.",
        highlights: [
          "Bản eBook đầy đủ được stream qua API cho người đã mua, người khác chỉ xem được bản đọc thử.",
          "Callback của VNPay và MoMo được kiểm tra chữ ký và số tiền, mỗi giao dịch chỉ ghi nhận một lần.",
          "Trợ lý Gemini chỉ gợi ý những sách cửa hàng đang có.",
        ],
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "Ứng dụng nhắn tin cho nhóm làm việc theo kiểu Slack, có kênh công khai và riêng tư, tin nhắn trực tiếp, trả lời, reaction, tìm kiếm và gửi file.",
        highlights: [
          "Gọi thoại và video qua WebRTC, signalling bằng Socket.IO.",
          "Trạng thái online, đang gõ và đã xem cập nhật theo thời gian thực.",
          "Refresh token xoay vòng, phát hiện token bị dùng lại và giới hạn tần suất đăng nhập.",
        ],
      },
    },
  },
  skills: {
    title: "Kỹ năng",
    subtitle: "Vue và Nuxt trong công việc, React và NestJS trong dự án cá nhân.",
    primary: "Stack chính",
    secondary: "Cũng sử dụng",
    categories: {
      frameworks: "Framework & Thư viện",
      languages: "Ngôn ngữ & Styling",
      backend: "Backend & Dữ liệu",
      tools: "Công cụ & Thực hành",
    },
  },
  experience: {
    title: "Kinh nghiệm",
    subtitle: "Hai năm làm frontend cho các sản phẩm có khách hàng thật.",
    stats: {
      commits: "trong 705 commit của dashboard",
      components: "component Vue",
      routes: "route",
      stores: "Pinia store",
    },
    items: {
      "smart-digitech": {
        period: "06/2025 - Hiện tại",
        role: "Lập trình viên Frontend",
        groups: [
          {
            title: "Template website",
            points: [
              "Xây dựng và tùy biến hơn 20 template responsive cho nền tảng khoảng 4.000 khách hàng: tiệm nail, nhà hàng, nha khoa, ô tô, điện tử, thú cưng và nhiều ngành khác.",
              "Phát triển component và plugin form liên hệ, analytics, SEO dùng chung cho mọi template.",
              "Tối ưu SEO, tốc độ tải và khả năng truy cập; sửa lỗi giao diện theo phản hồi của khách hàng.",
            ],
          },
          {
            title: "Dashboard quản trị ecommerce multi-tenant (Frontend Developer, 03/2026 - 12/2026)",
            points: [
              "Phát triển phần lớn frontend cho back office nơi các shop quản lý sản phẩm, tồn kho, đơn hàng và khách hàng, nhúng dạng iframe trong nền tảng Newzen.",
              "Xây dựng module sản phẩm (biến thể nhiều tùy chọn, sửa trực tiếp tự lưu, kiểm tra SKU/barcode), kho (đơn mua hàng, chuyển kho, kiểm kho có duyệt, xử lý bán vượt tồn) và đơn hàng website, POS, nhân viên bán hàng kèm trả hàng, hoàn tiền.",
              "Hoàn thiện hồ sơ khách hàng, giá bán sỉ, giảm giá, khuyến mãi mua X tặng Y, báo cáo và cấu hình thuế, thanh toán, khu vực vận chuyển, POS.",
              "Tích hợp phí vận chuyển UPS, FedEx, GHTK, thông báo realtime qua Ably và trợ lý chat AI CopilotKit.",
              "Xây dựng bảng dữ liệu dùng chung và cảnh báo chưa lưu, import/export Excel chạy nền có tiến độ realtime, xác thực qua iframe với session riêng từng tab, dark mode, song ngữ Việt/Anh, giao diện mobile và in PDF kèm barcode.",
              "Công nghệ: Vue\u00a03, TypeScript, Vite, Pinia, Vue Router, Ant Design Vue, Tailwind CSS, SCSS, Axios, vue-i18n, Chart.js, CKEditor 5, Ably, CopilotKit, jsPDF.",
            ],
          },
        ],
      },
      ploggvn: {
        period: "11/2024 - 05/2025",
        role: "Lập trình viên Frontend",
        groups: [
          {
            title: "",
            points: [
              "Xây dựng và bảo trì giao diện responsive cho hai sản phẩm web: Inservio và Synode.",
              "Phát triển tính năng mới theo yêu cầu sản phẩm và tích hợp frontend với API backend.",
              "Sửa lỗi, cải thiện hiệu năng frontend, kiểm thử QA và rà soát giao diện để các bản phát hành ổn định.",
            ],
          },
        ],
      },
    },
  },
  education: {
    title: "Học vấn",
    subtitle: "Bằng đại học, chứng chỉ và trình độ tiếng Anh.",
    degree: {
      field: "BSc (Hons) Computing",
      period: "01/2022 - 01/2026",
      project:
        "Đồ án tốt nghiệp: THBookStore, nền tảng thương mại điện tử bán sách giấy và eBook, tích hợp trình đọc sách trực tuyến.",
    },
    certificationsTitle: "Chứng chỉ & ngoại ngữ",
    certifications: {
      fullstack: {
        title: "The Complete Full-Stack Web Development Bootcamp",
        issuer: "Udemy, 62 giờ",
        date: "09/2026",
      },
      responsive: {
        title: "Responsive Web Design",
        issuer: "freeCodeCamp, 300 giờ",
        date: "06/2025",
      },
      english: {
        title: "Tiếng Anh, VSTEP B2",
        issuer: "VSTEP",
        date: "",
      },
    },
    viewCredential: "Xem chứng chỉ",
  },
  contact: {
    title: "Liên hệ",
    headline: "Hãy liên hệ với tôi.",
    description:
      "Tôi đang tìm vị trí frontend, ưu tiên những nơi có cơ hội tham gia cả backend. Email là cách liên hệ nhanh nhất.",
    copyEmail: "Sao chép email",
    copied: "Đã chép",
    copySuccess: "Đã sao chép địa chỉ email",
    copyFailed: "Không thể tự sao chép. Địa chỉ email của tôi:",
    phone: "Điện thoại",
    location: "Địa chỉ",
    locationValue: "TP. Hồ Chí Minh, Việt Nam",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  footer: {
    builtWith: "Xây dựng bằng Next.js và Tailwind CSS",
    backToTop: "Lên đầu trang",
  },
};

export const dictionaries: Record<Language, Translation> = { en, vi };
