"use client";
// 掛け軸型の問い合わせ：細い軸から紙が少しだけ出ていて、朱のボタンを押すと下の軸が降りて紙（フォーム）が伸びる。
// #lab-contact へのリンクで来たときも開く。
import { useEffect, useState } from "react";
import Link from "next/link";
import Contact from "@/components/sections/Contact";

export default function ContactScroll() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => window.location.hash === "#lab-contact" && setOpen(true);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <div id="lab-contact" className={`lab-kake${open ? " is-open" : ""}`}>
      <div className="lab-kake-rod" aria-hidden />
      <div className="lab-kake-paper">
        <div className="lab-kake-teaser">
          <button type="button" className="lab-cta-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "フォームをとじる" : "お問い合わせ"} <i>{open ? "↑" : "↓"}</i>
          </button>
          <Link href="/contact" className="lab-kake-jump">
            フォームだけのページで開く
          </Link>
        </div>
        <div className="lab-kake-body" inert={!open}>
          <div>
            <Contact />
          </div>
        </div>
      </div>
      <div className="lab-kake-rod" aria-hidden />
    </div>
  );
}
