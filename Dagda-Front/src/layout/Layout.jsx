/**
 * Layout wrapper que provee estructura consistente para todas las páginas.
 * - Aplica padding-top dinámico basado en --navbar-height (evita solapamiento con navbar fijo).
 * - Contenedor centrado con max-width y padding horizontal.
 * - Permite secciones full-width mediante la prop `fullWidth` o clase `.full-bleed`.
 */

const Layout = ({ children, fullWidth = false, className = "" }) => {
  if (fullWidth) {
    // Modo full-width: solo aplica padding-top, sin restricción de ancho
    return (
      <main
        className={`pt-[var(--navbar-height,4rem)] min-h-screen ${className}`}
      >
        {children}
      </main>
    );
  }

  // Modo normal: contenedor centrado con max-width
  return (
    <main
      className={`pt-[var(--navbar-height,4rem)] min-h-screen ${className}`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6">
        {children}
      </div>
    </main>
  );
};

export default Layout;
