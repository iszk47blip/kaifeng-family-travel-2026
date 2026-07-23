// SVG 图标集 - 宋代美学线性风格
const I = ({ children, className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
)

export const IconHome = ({ className }) => (
  <I className={className}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
    <path d="M9.5 21v-6h5v6" />
  </I>
)

export const IconScroll = ({ className }) => (
  <I className={className}>
    <path d="M5 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2V4Z" />
    <path d="M5 4a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2" />
    <path d="M9 8h6M9 12h6M9 16h4" />
  </I>
)

export const IconMountain = ({ className }) => (
  <I className={className}>
    <path d="m3 20 6-10 4 6 2-3 6 7Z" />
    <circle cx="17" cy="6" r="1.5" />
  </I>
)

export const IconLantern = ({ className }) => (
  <I className={className}>
    <path d="M12 2v2" />
    <ellipse cx="12" cy="11" rx="6" ry="7" />
    <path d="M6 11h12" />
    <path d="M12 18v3" />
    <path d="M9 21h6" />
    <path d="M8 8c1-1 2-1.5 4-1.5s3 .5 4 1.5" />
  </I>
)

export const IconList = ({ className }) => (
  <I className={className}>
    <path d="M8 6h12M8 12h12M8 18h12" />
    <circle cx="4" cy="6" r="1" />
    <circle cx="4" cy="12" r="1" />
    <circle cx="4" cy="18" r="1" />
  </I>
)

export const IconChevronRight = ({ className }) => (
  <I className={className}>
    <path d="m9 6 6 6-6 6" />
  </I>
)

export const IconChevronLeft = ({ className }) => (
  <I className={className}>
    <path d="m15 6-6 6 6 6" />
  </I>
)

export const IconClock = ({ className }) => (
  <I className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </I>
)

export const IconPin = ({ className }) => (
  <I className={className}>
    <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </I>
)

export const IconSun = ({ className }) => (
  <I className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </I>
)

export const IconCloud = ({ className }) => (
  <I className={className}>
    <path d="M6 17a4 4 0 0 1 0-8 5 5 0 0 1 9.5-1.5A4.5 4.5 0 0 1 18 17Z" />
  </I>
)

export const IconSparkle = ({ className }) => (
  <I className={className}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    <path d="M12 8a4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0 4-4Z" />
  </I>
)

// 导航图标映射
export const navIcons = {
  home: IconHome,
  scroll: IconScroll,
  mountain: IconMountain,
  lantern: IconLantern,
  list: IconList,
}

export const weatherIcons = {
  sunny: IconSun,
  cloudy: IconCloud,
}

// 快捷入口图标映射
export const quickLinkIcons = {
  scroll: IconScroll,
  mountain: IconMountain,
  lantern: IconLantern,
  list: IconList,
}
