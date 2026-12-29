"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "@/data/site";

// solid: 下層ページ用の不透明ヘッダー（06 D020）。TOPは従来どおり透明
export default function Header({ solid = false }: { solid?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // 開いたままPC幅に広がると、メニューが消えてスクロールだけ止まるため閉じる。Escでも閉じる
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 901px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", onChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header${solid ? " site-header--solid" : ""}${menuOpen ? " is-menu-open" : ""}`}>
        <Link href="/" className="site-header-logo" onClick={closeMenu}>
          <Image
            src="/images/romajimix.png"
            alt="七八製作所"
            width={174}
            height={79}
            style={{
              width: "clamp(128px, 12vw, 174px)",
              height: "auto",
              display: "block",
            }}
          />
        </Link>

        <nav className="site-header-nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="site-header-contact" onClick={closeMenu}>
          <Image
            src="/images/header-mail.png"
            alt=""
            width={36}
            height={36}
            aria-hidden="true"
          />
          お問い合わせ
        </Link>

        <button
          type="button"
          className="site-header-menu-button"
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div
        id="mobile-navigation"
        className={`site-header-mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="モバイルナビゲーション">
          {navItems.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              <span>0{index + 1}</span>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="site-header-mobile-contact" onClick={closeMenu}>
            お問い合わせ
          </Link>
        </nav>
      </div>
    </>
  );
}
