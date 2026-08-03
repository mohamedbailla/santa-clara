import Link from "next/link";

export const metadata = {
  title: "Política de Cookies — Santa Clara Playa-bar",
  description: "Política de uso de cookies de Santa Clara Playa-bar, Almería.",
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen" style={{ background: "#F7F3E8" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1A2E1A 0%, #2D4A2D 100%)" }} className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-[#B5C9A1] hover:text-white text-sm mb-6 transition-colors">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M10 12L6 8l4-4" />
            </svg>
            Volver al inicio
          </Link>
          <img src="/logo.png" alt="Santa Clara" className="h-10 w-auto brightness-0 invert mx-auto mb-6" />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-2">Política de Cookies</h1>
          <p className="text-[#B5C9A1] text-sm">Última actualización: julio 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-14 text-[#1A2E1A]">
        <div className="space-y-10 text-sm sm:text-base leading-relaxed">

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">1. ¿Qué son las cookies?</h2>
            <p>Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita un sitio web. Permiten que el sitio recuerde sus preferencias y mejore su experiencia de navegación.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">2. Cookies que utilizamos</h2>
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr style={{ background: "rgba(90,122,58,0.12)" }}>
                    <th className="text-left px-4 py-2 font-semibold text-[#2D4A2D] border border-[#B5C9A1]/40">Nombre</th>
                    <th className="text-left px-4 py-2 font-semibold text-[#2D4A2D] border border-[#B5C9A1]/40">Tipo</th>
                    <th className="text-left px-4 py-2 font-semibold text-[#2D4A2D] border border-[#B5C9A1]/40">Finalidad</th>
                    <th className="text-left px-4 py-2 font-semibold text-[#2D4A2D] border border-[#B5C9A1]/40">Duración</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "locale", type: "Técnica", purpose: "Guarda el idioma seleccionado (ES/EN/FR)", duration: "1 año" },
                    { name: "admin_session", type: "Técnica", purpose: "Sesión autenticada del panel de administración", duration: "Sesión" },
                    { name: "_ga", type: "Analítica*", purpose: "Google Analytics — medición de visitas anónima", duration: "2 años" },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "" : "bg-[#EDE5D0]/40"}>
                      <td className="px-4 py-2 border border-[#B5C9A1]/30 font-mono text-xs">{row.name}</td>
                      <td className="px-4 py-2 border border-[#B5C9A1]/30">{row.type}</td>
                      <td className="px-4 py-2 border border-[#B5C9A1]/30">{row.purpose}</td>
                      <td className="px-4 py-2 border border-[#B5C9A1]/30 whitespace-nowrap">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[#5A7A3A]">* Solo se activan con su consentimiento previo.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">3. Cookies técnicas (necesarias)</h2>
            <p>Son imprescindibles para el funcionamiento del sitio (por ejemplo, recordar el idioma elegido o mantener su sesión de administración). No pueden desactivarse sin afectar la navegación.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">4. Cookies analíticas</h2>
            <p>Estas cookies nos permiten medir el tráfico y el comportamiento de los visitantes de forma anónima y agregada, para mejorar el sitio. Solo se instalan si usted lo acepta.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">5. Cookies de terceros</h2>
            <p>Este sitio puede incluir contenido embebido (por ejemplo, el mapa de OpenStreetMap). Estos servicios pueden instalar sus propias cookies, sujetas a sus respectivas políticas de privacidad.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">6. Cómo gestionar las cookies</h2>
            <p>Puede configurar su navegador para rechazar o eliminar las cookies en cualquier momento. Tenga en cuenta que desactivar ciertas cookies puede afectar la funcionalidad del sitio.</p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-[#2D4A2D]">
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#5A7A3A] underline underline-offset-2 hover:text-[#2D4A2D]">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-que-los-sitios-we" target="_blank" rel="noopener noreferrer" className="text-[#5A7A3A] underline underline-offset-2 hover:text-[#2D4A2D]">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#5A7A3A] underline underline-offset-2 hover:text-[#2D4A2D]">Safari</a></li>
              <li><a href="https://support.microsoft.com/es-es/windows/eliminar-y-administrar-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-[#5A7A3A] underline underline-offset-2 hover:text-[#2D4A2D]">Microsoft Edge</a></li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">7. Más información</h2>
            <p>Para cualquier consulta sobre nuestra política de cookies, puede contactarnos a través de los medios indicados en la sección de <Link href="/#contacto" className="text-[#5A7A3A] underline underline-offset-2 hover:text-[#2D4A2D]">contacto</Link> de nuestra web.</p>
          </section>

        </div>

        {/* Back link */}
        <div className="mt-14 pt-8 border-t border-[#B5C9A1]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2 text-[#5A7A3A] hover:text-[#2D4A2D] font-semibold transition-colors">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M10 12L6 8l4-4" />
            </svg>
            Volver al inicio
          </Link>
          <Link href="/privacy" className="text-[#5A7A3A] hover:text-[#2D4A2D] text-sm transition-colors underline underline-offset-4">
            ← Política de privacidad
          </Link>
        </div>
      </div>
    </div>
  );
}
