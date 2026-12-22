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
    role: "Frontend developer who ships product.",
    description:
      "2 years with Vue 3 and Nuxt 3, plus full-stack projects in Next.js and NestJS with real-time features and online payments.",
    viewWork: "View work",
    getInTouch: "Get in touch",
  },
  cv: {
    view: "View CV",
    download: "Download CV",
  },
  about: {
    title: "About me",
    subtitle: "Frontend engineer, product-minded, detail-obsessed.",
    portraitAlt: "Portrait of Bui Trung Hieu",
    photoAlt: "Bui Trung Hieu at a mountain lookout above the city at night",
    paragraphLead:
      "I’m a frontend developer who treats every interface as a product, not just a screen.",
    paragraphOne:
      "I started building for the web at university, where interactive UI became the thing I couldn’t stop tinkering with. At work I ship Vue 3 and Nuxt 3, from website templates to an ecommerce admin dashboard; on my own time I build full-stack apps with React, Next.js, TypeScript and NestJS.",
    paragraphTwo:
      "Great frontend work is invisible. Users should feel the quality without ever noticing the craft.",
    metrics: {
      experience: "Years of professional experience",
      templates: "Website templates built",
      clients: "Clients on the platform",
    },
  },
  projects: {
    title: "Projects",
    subtitle: "Things I have designed, built and shipped.",
    viewAll: "All projects on GitHub",
    live: "Live demo",
    source: "Source code",
    items: {
      "book-store": {
        title: "THBookStore",
        description:
          "My final-year project: a store for print books and eBooks with reviews, vouchers and an admin panel.",
        highlights: [
          "Full eBooks are streamed to buyers only.",
          "VNPay, MoMo and COD payments are verified and settled once.",
          "A Gemini advisor recommends only titles in the catalogue.",
        ],
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "A Slack-style team messaging app: channels with admin permissions, direct messages, reactions, pins, search and file attachments.",
        highlights: [
          "Voice and video calls over WebRTC.",
          "Presence and read receipts.",
          "Rotating refresh tokens and rate limiting.",
        ],
      },
    },
  },
  skills: {
    title: "Skills",
    subtitle: "The tools I use to build modern web applications.",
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
    subtitle: "Where I have worked and what I shipped there.",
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
            title: "Multi-store ecommerce admin dashboard",
            points: [
              "Developed most of the back office embedded in the Newzen platform: about 90% of commits, across 369 components and 67 routes.",
              "Delivered products, inventory, orders and returns, customers, wholesale, promotions, reports, tax, shipping and POS modules.",
              "Integrated UPS, FedEx and GHTK shipping, Ably real-time notifications and a CopilotKit AI copilot.",
              "Created shared tables, forms and background import/export, with dark mode and Vietnamese/English localisation.",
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
    subtitle: "Where I studied and what I have been certified in.",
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
    headline: "Let’s work together.",
    description:
      "I’m currently looking for new opportunities. My inbox is always open for a question or a good project.",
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
    role: "Lập trình viên frontend tạo ra sản phẩm thật.",
    description:
      "2 năm làm Vue 3 và Nuxt 3, cùng các dự án full-stack bằng Next.js và NestJS có tính năng realtime và thanh toán online.",
    viewWork: "Xem dự án",
    getInTouch: "Liên hệ",
  },
  cv: {
    view: "Xem CV",
    download: "Tải CV",
  },
  about: {
    title: "Về tôi",
    subtitle: "Lập trình viên frontend, tư duy sản phẩm, tỉ mỉ từng chi tiết.",
    portraitAlt: "Ảnh chân dung Bui Trung Hieu",
    photoAlt: "Bui Trung Hieu trên đài ngắm cảnh, phía sau là thành phố về đêm",
    paragraphLead:
      "Tôi là một lập trình viên frontend, luôn xem mỗi giao diện là một sản phẩm chứ không chỉ là một màn hình.",
    paragraphOne:
      "Tôi bắt đầu làm web từ thời đại học, khi giao diện tương tác trở thành thứ tôi mày mò mãi không chán. Ở công ty tôi làm với Vue 3 và Nuxt 3, từ template website đến dashboard quản trị ecommerce; ngoài giờ tôi xây dựng các ứng dụng full-stack bằng React, Next.js, TypeScript và NestJS.",
    paragraphTwo:
      "Frontend tốt là thứ người dùng không nhận ra. Họ chỉ cần cảm nhận được chất lượng mà không phải để ý đến kỹ thuật phía sau.",
    metrics: {
      experience: "Năm kinh nghiệm đi làm",
      templates: "Template website đã làm",
      clients: "Khách hàng trên nền tảng",
    },
  },
  projects: {
    title: "Dự án",
    subtitle: "Những sản phẩm tôi đã thiết kế, xây dựng và đưa vào sử dụng.",
    viewAll: "Tất cả dự án trên GitHub",
    live: "Xem demo",
    source: "Mã nguồn",
    items: {
      "book-store": {
        title: "THBookStore",
        description:
          "Đồ án tốt nghiệp: cửa hàng bán sách giấy và eBook có đánh giá, voucher và trang quản trị.",
        highlights: [
          "eBook đầy đủ chỉ stream cho người đã mua.",
          "Thanh toán VNPay, MoMo và COD được xác minh và chỉ ghi nhận một lần.",
          "Trợ lý Gemini chỉ gợi ý sách có trong kho.",
        ],
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "Ứng dụng nhắn tin nhóm kiểu Slack: kênh có phân quyền admin, nhắn tin riêng, reaction, ghim, tìm kiếm và đính kèm file.",
        highlights: [
          "Gọi thoại và video qua WebRTC.",
          "Trạng thái online và đã xem.",
          "Refresh token xoay vòng và rate limit.",
        ],
      },
    },
  },
  skills: {
    title: "Kỹ năng",
    subtitle: "Những công cụ tôi dùng để xây dựng ứng dụng web hiện đại.",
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
    subtitle: "Nơi tôi đã làm việc và những gì tôi đã xây dựng.",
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
            title: "Dashboard quản trị ecommerce đa cửa hàng",
            points: [
              "Phát triển phần lớn back office nằm trong nền tảng Newzen: khoảng 90% số commit, 369 component và 67 route.",
              "Hoàn thiện các module sản phẩm, kho, đơn hàng và trả hàng, khách hàng, bán sỉ, khuyến mãi, báo cáo, thuế, vận chuyển và POS.",
              "Tích hợp vận chuyển UPS, FedEx, GHTK, thông báo realtime qua Ably và trợ lý AI CopilotKit.",
              "Xây dựng bảng, form và import/export chạy nền dùng chung, có dark mode và song ngữ Việt/Anh.",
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
    subtitle: "Nơi tôi đã học và các chứng chỉ tôi đạt được.",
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
    headline: "Cùng hợp tác nhé.",
    description:
      "Tôi đang tìm kiếm những cơ hội mới. Hộp thư của tôi luôn mở cho một câu hỏi hoặc một dự án thú vị.",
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
