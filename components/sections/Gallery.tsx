import Image from "next/image";

const galleryTopPhotos = [
  { src: "/images/gallery_top01.png", width: 664, height: 443, alt: "ギャラリー上段 1" },
  { src: "/images/gallery_top02.png", width: 664, height: 442, alt: "ギャラリー上段 2" },
  { src: "/images/gallery_top03.png", width: 664, height: 442, alt: "ギャラリー上段 3" },
  { src: "/images/gallery_top04.png", width: 664, height: 442, alt: "ギャラリー上段 4" },
  { src: "/images/gallery_top05.png", width: 663, height: 442, alt: "ギャラリー上段 5" },
  { src: "/images/gallery_top06.png", width: 664, height: 443, alt: "ギャラリー上段 6" },
];

const galleryBottomPhotos = [
  { src: "/images/gallery_bottom01.png", width: 664, height: 442, alt: "ギャラリー下段 1" },
  { src: "/images/gallery_bottom02.png", width: 664, height: 442, alt: "ギャラリー下段 2" },
  { src: "/images/gallery_bottom03.png", width: 664, height: 442, alt: "ギャラリー下段 3" },
  { src: "/images/gallery_bottom04.png", width: 663, height: 442, alt: "ギャラリー下段 4" },
  { src: "/images/gallery_bottom05.png", width: 664, height: 442, alt: "ギャラリー下段 5" },
  { src: "/images/gallery_bottom06.png", width: 664, height: 443, alt: "ギャラリー下段 6" },
];

function GalleryItem({ photo }: { photo: { src: string; width: number; height: number; alt: string } }) {
  return (
    <div
      style={{
        height: "clamp(180px, 22vw, 300px)",
        aspectRatio: `${photo.width} / ${photo.height}`,
        borderRadius: 2,
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 768px) 50vw, 30vw"
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}

export default function Gallery() {
  return (
    <section
      id="gallery"
      style={{ backgroundColor: "var(--color-bg-cream-light)", overflow: "hidden", paddingTop: 0, paddingBottom: 0, borderBottom: "5px solid #B52310", borderTop: "5px solid #B52310" }}
    >
      {/* 上段 — 左へ */}
      <div style={{ overflow: "hidden", paddingTop: 0, paddingBottom: 0 }}>
        <div className="gallery-row">
          {[...galleryTopPhotos, ...galleryTopPhotos].map((photo, i) => (
            <GalleryItem key={`${photo.src}-${i}`} photo={photo} />
          ))}
        </div>
      </div>

      {/* 下段 — 右へ */}
      <div style={{ overflow: "hidden", paddingTop: 0, paddingBottom: 0 }}>
        <div className="gallery-row gallery-row--reverse">
          {[...galleryBottomPhotos, ...galleryBottomPhotos].map((photo, i) => (
            <GalleryItem key={`${photo.src}-${i}`} photo={photo} />
          ))}
        </div>
      </div>
    </section>
  );
}
