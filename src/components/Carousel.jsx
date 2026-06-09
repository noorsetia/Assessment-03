import React, { useState, useEffect } from 'react'

const Carousel = ({ items = [] }) => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (items.length === 0) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [items.length, index])

  if (!items || items.length === 0) return null

  const prev = () => setIndex((index - 1 + items.length) % items.length)
  const next = () => setIndex((index + 1) % items.length)

  // Reset auto-slide timer when user manually interacts
  const handlePrev = () => {
    prev()
  }

  const handleNext = () => {
    next()
  }

  return (
    <div className="carousel-container">
      {items.map((item, i) => (
        <div
          key={item.id}
          className="carousel-slide"
          style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? 'auto' : 'none' }}
        >
          <img
            src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
            alt={item.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className="carousel-overlay">
            <div className="carousel-caption">
              <h2>{item.title}</h2>
              <p>{item.overview}</p>
            </div>
          </div>
        </div>
      ))}

      <button className="carousel-btn" style={{ left: '1.5rem' }} onClick={handlePrev}>
        ←
      </button>
      <button className="carousel-btn" style={{ right: '1.5rem' }} onClick={handleNext}>
        →
      </button>

      <div className="carousel-indicators">
        {items.map((_, i) => (
          <div
            key={i}
            className={`indicator ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  )
}
export default Carousel
