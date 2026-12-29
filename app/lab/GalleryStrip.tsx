// ギャラリーの横流し（実験用）。写真は既存TOPの12枚。variant で見せ方を切り替える。
const rows = (["top", "bottom"] as const).map((r) => [1, 2, 3, 4, 5, 6].map((n) => `/images/gallery_${r}0${n}.png`));
const kanji = "壱弐参四五六七八九拾";

export default function GalleryStrip({ variant }: { variant: "pola" | "karuta" | "plain" }) {
  // かるた・大判は1段に12枚、ポラロイドは2段（上下で逆向き）
  const lines = variant === "pola" ? rows : [rows.flat()];
  return (
    <section className={`lab-gal lab-gal--${variant}`} aria-label="ギャラリー">
      {lines.map((line, r) => (
        <div key={r} className={`lab-gal-row${r % 2 ? " lab-gal-row--rev" : ""}`}>
          {[...line, ...line].map((src, i) => (
            <figure key={i}>
              {variant === "karuta" && <span className="lab-emaki-seal">{kanji[(i % line.length) % 10]}</span>}
              <img src={src} alt="" />
            </figure>
          ))}
        </div>
      ))}
    </section>
  );
}
