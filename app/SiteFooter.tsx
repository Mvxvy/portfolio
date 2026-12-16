import { SiBehance, SiInstagram, SiPinterest } from "react-icons/si";
import { CopyEmailLink } from "./CopyEmailLink";

const FOOTER_LINKS = [
  {
    label: "behance",
    href: "https://www.behance.net/maksay56",
    Icon: SiBehance,
  },
  {
    label: "pinterest",
    href: "https://pinterest.com/maksay56/",
    Icon: SiPinterest,
  },
  {
    label: "instagram",
    href: "https://www.instagram.com/m_karkach/",
    Icon: SiInstagram,
  },
];

export function SiteFooter() {
  return (
    <footer className="flex flex-row items-center justify-between gap-[15px] border-t border-line pt-[20px] pb-[30px] text-[15px] font-medium tracking-[-0.75px] md:text-[20px] md:tracking-[-1px]">
      <CopyEmailLink email="maksay95@gmail.com" />
      <div className="flex items-center gap-[24px] md:gap-[25px]">
        {FOOTER_LINKS.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="link-underline -m-[12px] p-[12px] md:m-0 md:p-0"
          >
            <Icon className="size-[20px] md:hidden" aria-hidden="true" />
            <span className="hidden md:inline">{label}</span>
          </a>
        ))}
      </div>
    </footer>
  );
}
