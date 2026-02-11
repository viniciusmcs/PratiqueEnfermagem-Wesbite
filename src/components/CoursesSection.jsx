import React from 'react'
import '../styles/CoursesSection.css'
import { HOTMART_URL } from '../utils/links'

const CourseCard = ({ icon, title, description }) => {
    const openHotmart = (e) => {
        e.preventDefault()
        window.open(HOTMART_URL, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className="course-card">
            <div className="course-icon">{icon}</div>
            <div className="course-content">
                <h3>{title}</h3>
                <p>{description}</p>
                <button className="btn-course" onClick={openHotmart} aria-label={`Ver mais sobre ${title}`}>
                    Ver Mais →
                </button>
            </div>
        </div>
    )
}

export default function CoursesSection() {
    const courses = [
        {
            icon: '💊',
            title: 'Curso de Administração de Medicamentos',
            description: 'Aprenda as boas práticas para administração correta e segura de medicamentos.'
        },
        {
            icon: '🩹',
            title: 'Curso de Feridas e Curativos',
            description: 'Saiba pós-técnicas de cicatrização e tratamento de feridas agudas e crônicas.'
        }
    ]

    return (
        <section className="courses-section" id="feed" aria-labelledby="courses-title">
            <div className="container">
                <h2 id="courses-title">Cursos Livres para Enfermeiros</h2>
                <div className="courses-grid">
                    {courses.map((course, index) => (
                        <CourseCard key={index} {...course} />
                    ))}
                </div>
            </div>
        </section>
    )
}
