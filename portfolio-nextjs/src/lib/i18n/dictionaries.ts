/**
 * Translation dictionaries — English (default) and Vietnamese.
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
    contact: "Contact",
    resume: "Resume",
    toggleMenu: "Toggle menu",
    toggleTheme: "Switch to light theme",
    toggleThemeDark: "Switch to dark theme",
  },
  hero: {
    location: "Ho Chi Minh City, Vietnam",
    availability: "[ AVAILABLE FOR WORK ]",
    headlineLine1: "Frontend developer",
    headlineLine2: "who ships product.",
    description:
      "I build production-grade web applications with React, Vue, and Next.js. Clean code, exceptional interfaces, real results.",
    viewWork: "View Work",
    getInTouch: "Get in Touch",
  },
  about: {
    index: "01",
    label: "About",
    title: "About me",
    subtitle: "Frontend engineer, product-minded, detail-obsessed.",
    paragraphLead:
      "I'm a frontend developer who treats every interface as a product, not just a screen.",
    paragraphOne:
      "Started building for the web in college, where interactive UI became the thing I couldn't stop tinkering with. I work across the React and Vue ecosystems, building with Next.js, Nuxt, TypeScript, and modern CSS.",
    paragraphTwo:
      "Great frontend work is invisible. Users should feel the quality without ever noticing the craft.",
    metrics: {
      projects: "Projects completed",
      experience: "Year of experience",
      focus: "Frontend focused",
    },
  },
  projects: {
    index: "02",
    label: "Projects",
    title: "Selected projects",
    subtitle: "Things I have designed, built and shipped.",
    viewAll: "View all",
    live: "Live",
    source: "Source",
    items: {
      "book-store": {
        title: "Book Store Ecommerce",
        description:
          "A full-stack ecommerce platform for browsing and purchasing books, with product listings, cart management, and a NestJS/MongoDB backend powering the storefront.",
      },
      "pokemon-game": {
        title: "Pokemon Game",
        description:
          "A card-matching memory game with Pokemon characters. Test your memory by finding matching pairs across an increasingly challenging grid.",
      },
    },
  },
  skills: {
    index: "03",
    label: "Skills",
    title: "Skills & technologies",
    subtitle: "The tools I use to build modern web applications",
    categories: {
      frameworks: "Frameworks & Libraries",
      languages: "Languages & Styling",
      tools: "Tools & UI Systems",
    },
  },
  experience: {
    index: "04",
    label: "Experience",
    title: "Experience",
    subtitle: "Where I have worked and what I shipped there.",
    present: "Present",
    items: {
      "smart-digitech": {
        period: "Jun 2025 - Present",
        role: "Frontend Developer",
        description: [
          "Developed and maintained frontend web applications using Nuxt, VueJS, React, Redux, and Sass.",
          "Collaborated with designers to implement responsive and user-friendly interfaces.",
          "Optimized application performance and ensured cross-browser compatibility.",
          "Participated in code reviews and contributed to team knowledge sharing.",
        ],
      },
      ploggvn: {
        period: "Nov 2024 - Jul 2025",
        role: "Frontend Developer",
        description: [
          "Developed and optimized user interfaces for web applications, ensuring smooth user experiences and high performance.",
          "Designed and implemented interfaces with a focus on UI/UX and responsive design across multiple devices.",
          "Built features, fixed bugs, and conducted QA testing across Inservio and Synode projects.",
          "Integrated frontend with backend APIs, collaborating with backend developers for seamless data synchronization.",
        ],
      },
    },
  },
  contact: {
    headline: "Let's work together.",
    description:
      "I'm currently looking for new opportunities. My inbox is always open for a question or a good project.",
    getInTouch: "Get in Touch",
    viewGithub: "View GitHub",
    infoTitle: "Contact info",
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "Ho Chi Minh City, Vietnam",
  },
  footer: {
    rights: "Bui Trung Hieu. Built with precision.",
  },
};

/** English is the source of truth for the dictionary shape. */
export type Translation = typeof en;

/** Vietnamese must mirror that shape exactly — TypeScript enforces it here. */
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
    contact: "Liên hệ",
    resume: "CV",
    toggleMenu: "Mở menu",
    toggleTheme: "Chuyển sang giao diện sáng",
    toggleThemeDark: "Chuyển sang giao diện tối",
  },
  hero: {
    location: "TP. Hồ Chí Minh, Việt Nam",
    availability: "[ SẴN SÀNG NHẬN VIỆC ]",
    headlineLine1: "Lập trình viên Frontend",
    headlineLine2: "tạo ra sản phẩm thật.",
    description:
      "Tôi xây dựng các ứng dụng web chuẩn production với React, Vue và Next.js. Code sạch, giao diện chỉn chu, kết quả thực tế.",
    viewWork: "Xem dự án",
    getInTouch: "Liên hệ ngay",
  },
  about: {
    index: "01",
    label: "Giới thiệu",
    title: "Về tôi",
    subtitle: "Lập trình viên frontend, tư duy sản phẩm, tỉ mỉ từng chi tiết.",
    paragraphLead:
      "Tôi là một lập trình viên frontend, luôn xem mỗi giao diện là một sản phẩm chứ không chỉ là một màn hình.",
    paragraphOne:
      "Tôi bắt đầu làm web từ thời đại học, khi giao diện tương tác trở thành thứ tôi mày mò mãi không chán. Tôi làm việc với cả hệ sinh thái React và Vue, xây dựng bằng Next.js, Nuxt, TypeScript và CSS hiện đại.",
    paragraphTwo:
      "Frontend tốt là thứ người dùng không nhận ra. Họ chỉ cần cảm nhận được chất lượng mà không phải để ý đến kỹ thuật phía sau.",
    metrics: {
      projects: "Dự án hoàn thành",
      experience: "Năm kinh nghiệm",
      focus: "Tập trung frontend",
    },
  },
  projects: {
    index: "02",
    label: "Dự án",
    title: "Dự án tiêu biểu",
    subtitle: "Những sản phẩm tôi đã thiết kế, xây dựng và đưa vào sử dụng.",
    viewAll: "Xem tất cả",
    live: "Xem demo",
    source: "Mã nguồn",
    items: {
      "book-store": {
        title: "Website bán sách",
        description:
          "Nền tảng thương mại điện tử full-stack để tìm và mua sách, gồm danh sách sản phẩm, quản lý giỏ hàng và backend NestJS/MongoDB vận hành toàn bộ cửa hàng.",
      },
      "pokemon-game": {
        title: "Game Pokemon",
        description:
          "Game lật thẻ ghi nhớ với các nhân vật Pokemon. Thử thách trí nhớ bằng cách tìm các cặp thẻ giống nhau trên lưới ngày càng khó.",
      },
    },
  },
  skills: {
    index: "03",
    label: "Kỹ năng",
    title: "Kỹ năng & công nghệ",
    subtitle: "Những công cụ tôi dùng để xây dựng ứng dụng web hiện đại",
    categories: {
      frameworks: "Framework & Thư viện",
      languages: "Ngôn ngữ & Styling",
      tools: "Công cụ & Hệ thống UI",
    },
  },
  experience: {
    index: "04",
    label: "Kinh nghiệm",
    title: "Kinh nghiệm",
    subtitle: "Nơi tôi đã làm việc và những gì tôi đã xây dựng.",
    present: "Hiện tại",
    items: {
      "smart-digitech": {
        period: "06/2025 - Hiện tại",
        role: "Lập trình viên Frontend",
        description: [
          "Phát triển và bảo trì các ứng dụng web frontend bằng Nuxt, VueJS, React, Redux và Sass.",
          "Phối hợp cùng designer để hiện thực hóa giao diện responsive, thân thiện với người dùng.",
          "Tối ưu hiệu năng ứng dụng và đảm bảo tương thích trên nhiều trình duyệt.",
          "Tham gia review code và đóng góp vào việc chia sẻ kiến thức trong nhóm.",
        ],
      },
      ploggvn: {
        period: "11/2024 - 07/2025",
        role: "Lập trình viên Frontend",
        description: [
          "Phát triển và tối ưu giao diện người dùng cho các ứng dụng web, đảm bảo trải nghiệm mượt mà và hiệu năng cao.",
          "Thiết kế và triển khai giao diện tập trung vào UI/UX và responsive trên nhiều thiết bị.",
          "Xây dựng tính năng, sửa lỗi và kiểm thử QA cho các dự án Inservio và Synode.",
          "Tích hợp frontend với API backend, phối hợp cùng đội backend để đồng bộ dữ liệu trơn tru.",
        ],
      },
    },
  },
  contact: {
    headline: "Cùng hợp tác nhé.",
    description:
      "Tôi đang tìm kiếm những cơ hội mới. Hộp thư của tôi luôn mở cho một câu hỏi hoặc một dự án thú vị.",
    getInTouch: "Liên hệ ngay",
    viewGithub: "Xem GitHub",
    infoTitle: "Thông tin liên hệ",
    email: "Email",
    phone: "Điện thoại",
    location: "Địa chỉ",
    locationValue: "TP. Hồ Chí Minh, Việt Nam",
  },
  footer: {
    rights: "Bui Trung Hieu. Xây dựng bằng sự tỉ mỉ.",
  },
};

export const dictionaries: Record<Language, Translation> = { en, vi };
