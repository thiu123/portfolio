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
      "I build responsive, production-ready web apps with Vue, Nuxt, React and Next.js.",
    viewWork: "View work",
    getInTouch: "Get in touch",
    portraitAlt: "Portrait of Bui Trung Hieu",
  },
  about: {
    title: "About me",
    subtitle: "Frontend engineer, product-minded, detail-obsessed.",
    photoAlt: "Bui Trung Hieu at a mountain lookout above the city at night",
    paragraphLead:
      "I'm a frontend developer who treats every interface as a product, not just a screen.",
    paragraphOne:
      "I started building for the web at university, where interactive UI became the thing I couldn't stop tinkering with. At work I ship Vue 3 and Nuxt 3; on my own time I build full-stack apps with React, Next.js, TypeScript and NestJS.",
    paragraphTwo:
      "Great frontend work is invisible. Users should feel the quality without ever noticing the craft.",
    metrics: {
      experience: "Year of professional experience",
      companies: "Companies",
      projects: "Projects shipped",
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
          "My final-year project: a full-stack store for physical books and eBooks, with an in-browser PDF.js reader for buyers, VNPay and MoMo payments, Google sign-in, Redis caching and a Gemini-powered chatbot.",
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "A real-time messaging app with one-to-one chat, typing indicators, online presence and emoji support. Next.js and TypeScript on the frontend, a NestJS WebSocket gateway with JWT auth and MongoDB behind it.",
      },
    },
  },
  skills: {
    title: "Skills",
    subtitle: "The tools I use to build modern web applications.",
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
        description: [
          "Build and customize responsive website templates for the Fastboy platform, mainly for nail salon businesses.",
          "Expand the template library to new business domains with clean, reusable components.",
          "Develop reusable plugins (contact forms, analytics, SEO) shared across all templates.",
          "Optimize templates for SEO, load speed and accessibility; fix UI bugs reported by clients.",
        ],
      },
      ploggvn: {
        period: "Nov 2024 - May 2025",
        role: "Frontend Developer",
        description: [
          "Built and maintained responsive user interfaces for two web products, Inservio and Synode.",
          "Delivered new features from product requirements and integrated the frontend with backend APIs.",
          "Fixed bugs, improved frontend performance, and ran QA testing and UI validation to keep releases stable.",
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
        meta: "Udemy, 62 hours · Sep 2026",
      },
      responsive: {
        title: "Responsive Web Design",
        meta: "freeCodeCamp, 300 hours · Jun 2025",
      },
      english: {
        title: "English, VSTEP B2",
        meta: "VSTEP",
      },
    },
    viewCredential: "View credential",
  },
  contact: {
    title: "Contact",
    headline: "Let's work together.",
    description:
      "I'm currently looking for new opportunities. My inbox is always open for a question or a good project.",
    copyEmail: "Copy email",
    copied: "Copied",
    copySuccess: "Email address copied to clipboard",
    copyFailed: "Couldn't copy automatically. Here is the address:",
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
      "Tôi xây dựng các ứng dụng web responsive, sẵn sàng cho production với Vue, Nuxt, React và Next.js.",
    viewWork: "Xem dự án",
    getInTouch: "Liên hệ",
    portraitAlt: "Ảnh chân dung Bui Trung Hieu",
  },
  about: {
    title: "Về tôi",
    subtitle: "Lập trình viên frontend, tư duy sản phẩm, tỉ mỉ từng chi tiết.",
    photoAlt: "Bui Trung Hieu trên đài ngắm cảnh, phía sau là thành phố về đêm",
    paragraphLead:
      "Tôi là một lập trình viên frontend, luôn xem mỗi giao diện là một sản phẩm chứ không chỉ là một màn hình.",
    paragraphOne:
      "Tôi bắt đầu làm web từ thời đại học, khi giao diện tương tác trở thành thứ tôi mày mò mãi không chán. Ở công ty tôi làm với Vue 3 và Nuxt 3; ngoài giờ tôi xây dựng các ứng dụng full-stack bằng React, Next.js, TypeScript và NestJS.",
    paragraphTwo:
      "Frontend tốt là thứ người dùng không nhận ra. Họ chỉ cần cảm nhận được chất lượng mà không phải để ý đến kỹ thuật phía sau.",
    metrics: {
      experience: "Năm kinh nghiệm đi làm",
      companies: "Công ty",
      projects: "Dự án đã hoàn thành",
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
          "Đồ án tốt nghiệp: cửa hàng sách full-stack bán cả sách giấy và eBook, có trình đọc PDF.js ngay trên trình duyệt cho người đã mua, thanh toán VNPay và MoMo, đăng nhập Google, cache Redis và chatbot dùng Gemini.",
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "Ứng dụng nhắn tin thời gian thực: chat 1-1, hiển thị đang gõ, trạng thái online và emoji. Frontend Next.js và TypeScript, backend NestJS với WebSocket gateway, xác thực JWT và MongoDB.",
      },
    },
  },
  skills: {
    title: "Kỹ năng",
    subtitle: "Những công cụ tôi dùng để xây dựng ứng dụng web hiện đại.",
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
        description: [
          "Xây dựng và tùy biến các template website responsive cho nền tảng Fastboy, chủ yếu dành cho tiệm nail.",
          "Mở rộng thư viện template sang các lĩnh vực kinh doanh khác với component gọn gàng, tái sử dụng được.",
          "Phát triển các plugin dùng chung cho mọi template (form liên hệ, analytics, SEO).",
          "Tối ưu template cho SEO, tốc độ tải và khả năng truy cập; sửa lỗi giao diện theo phản hồi của khách hàng.",
        ],
      },
      ploggvn: {
        period: "11/2024 - 05/2025",
        role: "Lập trình viên Frontend",
        description: [
          "Xây dựng và bảo trì giao diện responsive cho hai sản phẩm web: Inservio và Synode.",
          "Phát triển tính năng mới theo yêu cầu sản phẩm và tích hợp frontend với API backend.",
          "Sửa lỗi, cải thiện hiệu năng frontend, kiểm thử QA và rà soát giao diện để các bản phát hành ổn định.",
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
        meta: "Udemy, 62 giờ · 09/2026",
      },
      responsive: {
        title: "Responsive Web Design",
        meta: "freeCodeCamp, 300 giờ · 06/2025",
      },
      english: {
        title: "Tiếng Anh, VSTEP B2",
        meta: "VSTEP",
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
