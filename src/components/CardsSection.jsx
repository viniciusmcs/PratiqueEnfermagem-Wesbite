import React from 'react'
import '../styles/CardsSection.css'
import { HOTMART_URL } from '../utils/links'
import iconHospitalTest from '../assets/images-temp/icon-hospital.png'

const Card = ({ icon, title, description, isImage }) => {
    const openHotmart = (e) => {
        e.preventDefault()
        window.open(HOTMART_URL, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className="card">
            <div className="card-icon">
                {isImage ? <img src={icon} alt={title} className="card-icon-img" /> : icon}
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <button className="btn-card" onClick={openHotmart} aria-label={`Ver mais sobre ${title}`}>
                Ver Mais →
            </button>
        </div>
    )
}

export default function CardsSection() {
    const cards = [
        {
            icon: '💡',
            title: 'Dicas de Enfermagem',
            description: 'Explore conteúdo útil sobre técnicas, protocolos e melhores práticas em enfermagem.'
        },
        {
            icon: '📚',
            title: 'Ebooks',
            description: 'Informações importantes sobre prevenção de saúde e medicamentos.'
        },
        {
            icon: '🏢',
            title: 'Capacitação Empresarial',
            description: 'Guias e checklists para auxiliar na rotina e protocolos de enfermagem.'
        },
        {
            icon: iconHospitalTest,
            title: 'Pratique+ no Bolso',
            description: 'Essências dos cuidados e assistência pré e pós-operatória.',
            isImage: true
        }
    ]

    return (
        <section className="cards-section" id="dicas" aria-labelledby="cards-title">
            <div className="container">
                <h2 id="cards-title">Conteúdos de Enfermagem para Profissionais</h2>
                <div className="cards-grid">
                    {cards.map((card, index) => (
                        <Card key={index} {...card} />
                    ))}
                </div>
            </div>
        </section>
    )
}
