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
    role: "Full-stack developer, frontend-focused.",
    description:
      "I have 2 years of professional frontend experience with Vue\u00a03, Nuxt\u00a03 and TypeScript. In my own projects I build end to end with Next.js, Nuxt\u00a03 and NestJS.",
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
    subtitle: "Frontend at work, full-stack in my own projects.",
    portraitAlt: "Portrait of Bui Trung Hieu",
    photoAlt: "Bui Trung Hieu at a mountain lookout above the city at night",
    paragraphLead:
      "Frontend is my specialty, and I can build the API and database behind it.",
    paragraphOne:
      "At Smart Digitech I work in Vue\u00a03 and Nuxt\u00a03, on website templates and a multi-store ecommerce dashboard with orders, inventory, shipping and POS. I wrote most of that dashboard’s frontend, so much of my day goes into complex forms, large tables and keeping shared components consistent.",
    paragraphTwo:
      "In my own projects I handle both sides. THBookStore pairs a Nuxt\u00a03 storefront with a NestJS and MongoDB API; Realtime Chat pairs a Next.js interface with NestJS and MySQL.",
    metrics: {
      experience: "Years of professional experience",
      templates: "Website templates built or updated",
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
          "My final-year project: an online store for print books and eBooks, with vouchers, reviews and an admin panel for stock and orders.",
        highlights: [
          "An in-browser eBook reader built with PDF.js, with a preview mode that ends in a purchase prompt.",
          "Live search, category and price filters, and a checkout with vouchers, VNPay and cash on delivery.",
          "A NestJS and MongoDB REST API for books, orders and users, with admin-only routes.",
        ],
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "A Slack-style messaging app for teams, with public and private channels, direct messages, replies, reactions, search and file sharing.",
        highlights: [
          "Infinite message history that holds your scroll position, with jump-to-message from search.",
          "One-to-one voice and video calls over WebRTC, plus presence, typing indicators and read receipts.",
          "A NestJS backend with REST APIs, JWT authentication and MySQL.",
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
      code: "of the dashboard’s frontend code",
      components: "Vue components",
      routes: "routes",
      apiCalls: "API calls",
    },
    items: {
      "smart-digitech": {
        period: "Jun 2025 - Present",
        role: "Frontend Developer",
        groups: [
          {
            title: "Website templates",
            points: [
              "Built 10 responsive, CMS-editable templates for dental, hair, nail and footwear businesses, and updated 60+ existing ones.",
              "Mapped page sections to CMS schemas so text, images, colours and links can be edited without touching code.",
              "Built ecommerce storefronts with product variants, cart, favourites and a custom box builder on a shared Nuxt layer.",
              "Reduced scroll re-renders by driving animations with CSS variables, and added schema.org markup and mobile fixes.",
              "Stack: Nuxt\u00a03, Astro, Vue\u00a03, Tailwind CSS, Pinia.",
            ],
          },
          {
            title: "Visitor analytics dashboard",
            points: [
              "Built the frontend for traffic, source, engagement, event and visit-time reports, with date-range filters and monthly source reports.",
              "Added a Vietnamese/English interface and mobile layouts, and embedded the dashboard in the Newzen CMS.",
              "Stack: Vue\u00a03, TypeScript, Vite, Pinia, Ant Design Vue, Chart.js, vue-i18n.",
            ],
          },
          {
            title: "Multi-tenant ecommerce admin dashboard",
            points: [
              "Wrote about 100,000 of the 110,000 lines of frontend code, and 639 of 715 commits, for a back office where shops run their catalog, stock, orders and customers. It is embedded as an iframe in the Newzen platform.",
              "Built the catalog (variants by text, colour or image, SKU, barcode, cost and wholesale prices) and inventory (purchase orders, transfers, stock counts with approval, stock history, oversell handling).",
              "Built website, POS, sales-staff and in-store pickup orders with VAT invoices and packing slips as PDF, and returns from approval and inspection to restocking and refund.",
              "Integrated FedEx, UPS and GHTK to quote rates, create, print and cancel shipping labels, and track parcels.",
              "Delivered retail and wholesale customers, buy-X-get-Y promotions, private discount codes, a dashboard and five report pages, plus settings for payments (COD, VietQR, PayPal, Stripe), tax, shipping zones, loyalty points, staff permissions and activity logs.",
              "Built background Excel import with preview, live progress and undo, real-time notifications through Ably and a CopilotKit AI chat assistant.",
              "Implemented host-app token authentication with per-tab sessions, per-store feature toggles, XSS protection and a sandboxed iframe for user-entered HTML.",
              "Added dark mode, mobile layouts, PWA support and Vietnamese/English localisation (about 4,500 keys), and set up GitLab CI to build and deploy with Docker.",
              "Stack: Vue\u00a03, TypeScript, Vite, Pinia, Vue Router, Ant Design Vue, Tailwind CSS, Axios, vue-i18n, Chart.js, CKEditor 5, jsPDF, Ably, CopilotKit, Docker, GitLab CI.",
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
      "I am looking for a frontend-focused full-stack role. Email is the quickest way to reach me.",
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
    role: "Fullstack developer, thiên về frontend.",
    description:
      "Tôi có 2 năm kinh nghiệm frontend tại công ty với Vue\u00a03, Nuxt\u00a03 và TypeScript. Ở dự án cá nhân, tôi tự làm từ giao diện đến API bằng Next.js, Nuxt\u00a03 và NestJS.",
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
    subtitle: "Frontend trong công việc, fullstack trong dự án cá nhân.",
    portraitAlt: "Ảnh chân dung Bui Trung Hieu",
    photoAlt: "Bui Trung Hieu trên đài ngắm cảnh, phía sau là thành phố về đêm",
    paragraphLead:
      "Frontend là chuyên môn chính của tôi, và tôi tự làm được API cùng cơ sở dữ liệu phía sau.",
    paragraphOne:
      "Tại Smart Digitech, tôi dùng Vue\u00a03 và Nuxt\u00a03 để làm template website và dashboard ecommerce đa cửa hàng, gồm đơn hàng, kho, vận chuyển và POS. Tôi viết phần lớn frontend của dashboard này, nên công việc hằng ngày xoay quanh form phức tạp, bảng dữ liệu lớn và việc giữ các component dùng chung nhất quán.",
    paragraphTwo:
      "Ở dự án cá nhân, tôi làm cả hai phía. THBookStore có giao diện Nuxt\u00a03 và API NestJS dùng MongoDB. Realtime Chat có giao diện Next.js và backend NestJS dùng MySQL.",
    metrics: {
      experience: "Năm kinh nghiệm đi làm",
      templates: "Template website đã làm hoặc nâng cấp",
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
          "Đồ án tốt nghiệp: cửa hàng trực tuyến bán sách giấy và eBook, có voucher, đánh giá và trang quản trị kho, đơn hàng.",
        highlights: [
          "Trình đọc eBook ngay trên web bằng PDF.js, hết bản đọc thử sẽ hiện lời mời mua sách.",
          "Tìm kiếm tức thì, lọc theo thể loại và giá, thanh toán bằng VNPay hoặc COD kèm voucher.",
          "REST API bằng NestJS và MongoDB cho sách, đơn hàng, người dùng, có route riêng cho admin.",
        ],
      },
      "realtime-chat": {
        title: "Realtime Chat",
        description:
          "Ứng dụng nhắn tin cho nhóm làm việc theo kiểu Slack, có kênh công khai và riêng tư, tin nhắn trực tiếp, trả lời, reaction, tìm kiếm và gửi file.",
        highlights: [
          "Cuộn vô hạn để xem tin cũ mà vẫn giữ vị trí đang đọc, nhảy tới tin nhắn từ kết quả tìm kiếm.",
          "Gọi thoại và video 1-1 qua WebRTC, kèm trạng thái online, đang gõ và đã xem.",
          "Backend NestJS với REST API, xác thực JWT và MySQL.",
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
      code: "code frontend của dashboard",
      components: "component Vue",
      routes: "route",
      apiCalls: "lời gọi API",
    },
    items: {
      "smart-digitech": {
        period: "06/2025 - Hiện tại",
        role: "Lập trình viên Frontend",
        groups: [
          {
            title: "Template website",
            points: [
              "Xây dựng 10 template responsive, chỉnh sửa được trên CMS, cho nha khoa, salon tóc, tiệm nail và cửa hàng giày dép; nâng cấp hơn 60 template có sẵn.",
              "Khai báo từng section theo schema của CMS để sửa chữ, hình ảnh, màu sắc và liên kết mà không cần đụng vào code.",
              "Xây dựng giao diện bán hàng có biến thể sản phẩm, giỏ hàng, yêu thích và tự chọn sản phẩm theo hộp, dùng chung một Nuxt layer.",
              "Giảm render lại khi cuộn trang bằng cách chạy animation qua biến CSS; bổ sung schema.org và sửa giao diện mobile.",
              "Công nghệ: Nuxt\u00a03, Astro, Vue\u00a03, Tailwind CSS, Pinia.",
            ],
          },
          {
            title: "Dashboard thống kê khách truy cập",
            points: [
              "Xây dựng frontend cho báo cáo lưu lượng, nguồn truy cập, mức độ tương tác, sự kiện và thời gian truy cập, có lọc theo khoảng ngày và báo cáo nguồn theo tháng.",
              "Làm song ngữ Việt/Anh, giao diện mobile và nhúng dashboard vào CMS Newzen.",
              "Công nghệ: Vue\u00a03, TypeScript, Vite, Pinia, Ant Design Vue, Chart.js, vue-i18n.",
            ],
          },
          {
            title: "Dashboard quản trị ecommerce multi-tenant",
            points: [
              "Viết khoảng 100.000 trên 110.000 dòng code frontend và 639/715 commit cho back office nơi các shop quản lý sản phẩm, tồn kho, đơn hàng và khách hàng, nhúng dạng iframe trong nền tảng Newzen.",
              "Xây dựng module sản phẩm (biến thể theo chữ, màu hoặc ảnh, SKU, barcode, giá vốn, giá sỉ) và kho (phiếu nhập, chuyển kho, kiểm kê có duyệt, lịch sử tồn, xử lý bán vượt tồn).",
              "Xây dựng đơn website, POS, nhân viên kinh doanh và nhận tại cửa hàng, xuất PDF hóa đơn VAT và phiếu đóng gói; quy trình đổi trả từ duyệt, kiểm tra đến nhập lại kho và hoàn tiền.",
              "Tích hợp FedEx, UPS, GHTK để tính phí, tạo, in, hủy vận đơn và tra hành trình.",
              "Hoàn thiện khách lẻ và khách sỉ, khuyến mãi mua X tặng Y, mã giảm giá riêng, dashboard và 5 trang báo cáo, cùng cấu hình thanh toán (COD, VietQR, PayPal, Stripe), thuế, khu vực vận chuyển, tích điểm, phân quyền nhân viên và nhật ký hoạt động.",
              "Xây dựng import Excel chạy nền có xem trước, tiến độ realtime và hoàn tác, thông báo realtime qua Ably và trợ lý chat AI CopilotKit.",
              "Xác thực bằng token từ ứng dụng chủ với phiên riêng từng tab, bật/tắt tính năng theo cửa hàng, chống XSS và hiển thị HTML người dùng nhập trong iframe sandbox.",
              "Làm dark mode, giao diện mobile, PWA và song ngữ Việt/Anh (khoảng 4.500 khóa dịch); cấu hình GitLab CI build và deploy bằng Docker.",
              "Công nghệ: Vue\u00a03, TypeScript, Vite, Pinia, Vue Router, Ant Design Vue, Tailwind CSS, Axios, vue-i18n, Chart.js, CKEditor 5, jsPDF, Ably, CopilotKit, Docker, GitLab CI.",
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
      "Tôi đang tìm vị trí fullstack thiên về frontend. Email là cách liên hệ nhanh nhất.",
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
