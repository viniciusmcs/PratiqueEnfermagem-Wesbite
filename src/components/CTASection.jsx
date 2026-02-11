import React from 'react'
import '../styles/CTASection.css'
import { HOTMART_URL } from '../utils/links'

export default function CTASection() {
    const openHotmart = (e) => {
        e.preventDefault()
        window.open(HOTMART_URL, '_blank', 'noopener,noreferrer')
    }

    return (
        <section className="cta-section" id="sobre" aria-labelledby="cta-title">
            <div className="cta-container">
                <h2 id="cta-title">Veja nosso curso completo na Hotmart</h2>
                <p>
                    Acesse conteúdo exclusivo, aulas práticas e materiais de estudo para profissionais de enfermagem.
                </p>
                <button className="btn-cta" onClick={openHotmart} aria-label="Acessar nosso curso completo">
                    Acessar Agora
                </button>
            </div>
        </section>
    )
}
