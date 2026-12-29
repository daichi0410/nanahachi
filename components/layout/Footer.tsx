import Image from "next/image";
import Link from "next/link";
import { footerItems } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Link href="/">
          <Image src="/images/romajimix.png" alt="七八製作所" width={174} height={79} className="site-footer-logo" />
        </Link>
        <nav aria-label="フッターナビゲーション">
          {footerItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <small>©2026 七八製作所</small>
    </footer>
  );
}
