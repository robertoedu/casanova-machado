/**
 * Section — wrapper semântico com variantes
 * @param {string}  label       - texto pequeno acima do título (opcional)
 * @param {string}  title       - título da seção (opcional)
 * @param {string}  subtitle    - subtítulo (opcional)
 * @param {boolean} alt         - fundo alternado (branco)
 * @param {boolean} dark        - fundo escuro
 * @param {string}  className   - classes extras para o <section>
 */
export default function Section({
  label,
  title,
  subtitle,
  alt = false,
  dark = false,
  className = "",
  children,
}) {
  const classes = [
    "section",
    alt ? "section-alt" : "",
    dark ? "section-dark" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      <div className="container">
        {(label || title || subtitle) && (
          <div className="section-header">
            {label && <span className="section-label">{label}</span>}
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
