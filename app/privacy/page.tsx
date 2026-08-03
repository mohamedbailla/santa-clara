import Link from "next/link";

export const metadata = {
  title: "Política de Privacidad — Santa Clara Playa-bar",
  description: "Política de privacidad y protección de datos de Santa Clara Playa-bar, Almería.",
};

export default function PrivacyPage() {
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
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-2">Política de Privacidad</h1>
          <p className="text-[#B5C9A1] text-sm">Última actualización: julio 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-14 text-[#1A2E1A]">
        <div className="space-y-10 text-sm sm:text-base leading-relaxed">

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">1. Responsable del tratamiento</h2>
            <p>El responsable del tratamiento de los datos personales recogidos a través de este sitio web es <strong>Santa Clara Playa-bar</strong>, con dirección en Calle Reyes Católicos, s/n, 04007 Almería, España.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">2. Datos que recopilamos</h2>
            <p>Recopilamos los datos que usted nos facilita voluntariamente a través del formulario de reservas:</p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-[#2D4A2D]">
              <li>Nombre y apellidos</li>
              <li>Número de teléfono</li>
              <li>Dirección de correo electrónico (si se facilita)</li>
              <li>Fecha, hora y número de personas de la reserva</li>
              <li>Notas o solicitudes especiales que usted indique</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">3. Finalidad del tratamiento</h2>
            <p>Sus datos se utilizan exclusivamente para:</p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-[#2D4A2D]">
              <li>Gestionar y confirmar su reserva de mesa</li>
              <li>Contactarle en caso de cambios en la reserva</li>
              <li>Cumplir con las obligaciones legales aplicables</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">4. Base legal</h2>
            <p>El tratamiento de sus datos se basa en la ejecución de la relación precontractual o contractual derivada de la reserva (art. 6.1.b del RGPD).</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">5. Conservación de datos</h2>
            <p>Sus datos serán conservados durante el tiempo necesario para gestionar la reserva y, en cualquier caso, no más de 12 meses desde su recogida, salvo obligación legal en contrario.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">6. Cesión de datos</h2>
            <p>No cedemos sus datos personales a terceros, salvo obligación legal o necesidad directa para la prestación del servicio (por ejemplo, plataformas de pago o servicios de mensajería contratados).</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">7. Sus derechos</h2>
            <p>En virtud del RGPD y la LOPDGDD, usted tiene derecho a:</p>
            <ul className="mt-3 space-y-1 list-disc list-inside text-[#2D4A2D]">
              <li>Acceder a sus datos personales</li>
              <li>Rectificar datos inexactos</li>
              <li>Solicitar la supresión de sus datos</li>
              <li>Oponerse al tratamiento o solicitar su limitación</li>
              <li>Solicitar la portabilidad de sus datos</li>
            </ul>
            <p className="mt-3">Puede ejercer estos derechos contactando con nosotros por teléfono en el número que figura en nuestra web o mediante correo postal en la dirección indicada.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">8. Seguridad</h2>
            <p>Aplicamos medidas técnicas y organizativas adecuadas para proteger sus datos frente a accesos no autorizados, pérdida o destrucción accidental.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[#2D4A2D] mb-3">9. Cambios en esta política</h2>
            <p>Nos reservamos el derecho de actualizar esta política. Cualquier modificación será publicada en esta página con la fecha de actualización correspondiente.</p>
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
          <Link href="/cookies" className="text-[#5A7A3A] hover:text-[#2D4A2D] text-sm transition-colors underline underline-offset-4">
            Política de cookies →
          </Link>
        </div>
      </div>
    </div>
  );
}
