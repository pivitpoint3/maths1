import React from 'react'
import './LandingPage.css'

function LandingPage({ onOpenMaths }) {
  return (
    <main className="landing-page">
      <section className="landing-card">
        <div className="landing-heading">
          <span className="landing-mark" aria-hidden="true">🌟</span>
          <p className="landing-eyebrow">Pivitpoint learning</p>
          <h1>What would you like to practise?</h1>
          <p className="landing-intro">Choose a page to get started.</p>
        </div>

        <nav className="landing-links" aria-label="Learning pages">
          <button className="landing-link maths-link" onClick={onOpenMaths}>
            <span className="landing-icon" aria-hidden="true">🧮</span>
            <span className="landing-link-text">
              <strong>Pivitpoint Maths</strong>
              <small>Quizzes, times tables and learning songs</small>
            </span>
            <span className="landing-arrow" aria-hidden="true">›</span>
          </button>

          <a className="landing-link star-link" href="/maths-star.html">
            <span className="landing-icon" aria-hidden="true">⭐</span>
            <span className="landing-link-text">
              <strong>Maths Star</strong>
              <small>Year 4 maths practice</small>
            </span>
            <span className="landing-arrow" aria-hidden="true">›</span>
          </a>

          <a className="landing-link speech-link" href="/speech-practice.html">
            <span className="landing-icon" aria-hidden="true">🗣️</span>
            <span className="landing-link-text">
              <strong>Speech Practice</strong>
              <small>Listen, practise sounds and earn stars</small>
            </span>
            <span className="landing-arrow" aria-hidden="true">›</span>
          </a>

          <a className="landing-link brain-gym-link" href="/brain-gym.html">
            <span className="landing-icon" aria-hidden="true">🧠</span>
            <span className="landing-link-text">
              <strong>Brain Gym</strong>
              <small>Short spelling, maths, memory and reading games</small>
            </span>
            <span className="landing-arrow" aria-hidden="true">›</span>
          </a>
        </nav>
      </section>
    </main>
  )
}

export default LandingPage
