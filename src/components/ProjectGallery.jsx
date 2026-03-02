import { useState } from "react";

export default function ProjectGallery({ cover, images, title }) {
  const [active, setActive] = useState(cover);

  return (
    <div className="project-gallery">
      {/* Imagem principal */}
      <img
        className="project-gallery__cover"
        src={active}
        alt={`${title} — imagem principal`}
      />

      {/* Miniaturas */}
      {images && images.length > 0 && (
        <div className="project-gallery__thumbs">
          {/* Inclui cover como primeira miniatura */}
          {[cover, ...images].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${title} — imagem ${i + 1}`}
              className="project-gallery__thumb"
              style={{
                outline:
                  active === src ? "3px solid var(--color-accent)" : "none",
                outlineOffset: "2px",
              }}
              onClick={() => setActive(src)}
              loading="lazy"
            />
          ))}
        </div>
      )}
    </div>
  );
}
