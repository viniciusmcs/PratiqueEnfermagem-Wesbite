import React from 'react'
import '../styles/HeroSection.css'
import { HOTMART_URL } from '../utils/links'
import heroPerson from '../assets/images-temp/hero-person.png'

export default function HeroSection() {
    const openHotmart = (e) => {
        e.preventDefault()
        window.open(HOTMART_URL, '_blank', 'noopener,noreferrer')
    }

    return (
        <section className="hero" id="inicio" aria-labelledby="hero-title">
            <div className="hero-container">
                <div className="hero-content">
                    <h1 id="hero-title">Pratique + Enfermagem</h1>
                    <p className="hero-subtitle">
                        Encontre conteúdos úteis e dicas valiosas para enfermeiros e profissionais de saúde.
                    </p>
                    <button className="btn-primary" onClick={openHotmart} aria-label="Veja nosso curso">
                        Veja nosso curso
                    </button>
                </div>

                <div className="hero-image">
                    <svg className="hero-bg" viewBox="0 0 300 300" aria-hidden="true">
                        <circle cx="200" cy="200" r="200" fill="#E8D4F0" opacity="0.5" />
                    </svg>
                    <img
                        src={heroPerson}
                        alt="Profissional de enfermagem"
                        className="hero-person"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    )
}
