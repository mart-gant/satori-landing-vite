import React from 'react'

export default function BetaForm() {
  return (
    <section id="formularz" className="py-16">
      <h2 className="section-title">Zapisz się na wersję beta</h2>
      <p className="section-sub">Wypełnij formularz, aby otrzymać dostęp do wersji testowej aplikacji.</p>
      <div className="rounded-xl overflow-hidden shadow-lg">
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSc1Rxx6KI4QfQ-EA3prUbLHwsAw260la8xj7UzAgE_Gg_B57w/viewform?embedded=true"
          width="100%"
          height="1717"
          frameBorder="0"
          marginHeight="0"
          marginWidth="0"
          title="Formularz zapisu do bety Satori"
        >Ładuję…</iframe>
      </div>
    </section>
  )
}
