import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { clearSelectedMovie } from '../reducers/selectedMovieReducer'

const API_KEY = 'e366d974f73ae203397850eadc7bce1f'
const BASE_URL = 'https://api.themoviedb.org/3'

const MovieDetails = ({ movieId }) => {
  const [details, setDetails] = useState(null)
  const [cast, setCast] = useState([])
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [detailRes, creditsRes, videosRes] = await Promise.all([
          axios.get(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`),
          axios.get(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`),
          axios.get(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`),
        ])
        setDetails(detailRes.data)
        setCast(creditsRes.data.cast.slice(0, 12))
        setVideos(videosRes.data.results.filter(v => v.type === 'Trailer'))
      } catch (error) {
        console.error('Failed to fetch movie details:', error)
        setError('Failed to fetch movie details.')
      } finally {
        setLoading(false)
      }
    }
    fetchDetails()
    // Lock scroll
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = 'auto' }
  }, [movieId])

  if (loading) return null
  if (error) return (
    <div className="modal-backdrop">
      <button className="close-btn" onClick={() => dispatch(clearSelectedMovie())}>
        Close
      </button>
      <div className="modal-content">
        <p>{error}</p>
      </div>
    </div>
  )

  const backdropUrl = `https://image.tmdb.org/t/p/original${details.backdrop_path}`

  return (
    <div className="modal-backdrop">
      <button className="close-btn" onClick={() => dispatch(clearSelectedMovie())}>
        Close
      </button>

      <div
        style={{
          position: 'fixed', inset: 0,
          backgroundImage: `url(${backdropUrl})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.2, zIndex: -1
        }}
      />

      <div className="modal-content">
        <div className="details-hero">
          <img
            className="details-poster"
            src={`https://image.tmdb.org/t/p/w500${details.poster_path}`}
            alt={details.title}
          />
          <div className="details-info">
            <h2>{details.title}</h2>
            <div className="details-meta">
              <span>{details.release_date?.slice(0, 4)}</span>
              <span>⭐ {details.vote_average?.toFixed(1)}</span>
              <span>{details.runtime} min</span>
              <span>{details.genres?.map(g => g.name).join(', ')}</span>
            </div>
            <p className="details-overview">{details.overview}</p>
          </div>
        </div>

        {videos.length > 0 && (
          <div className="video-container">
            <iframe
              width="100%" height="100%"
              src={`https://www.youtube.com/embed/${videos[0].key}`}
              title="Trailer" frameBorder="0" allowFullScreen
            ></iframe>
          </div>
        )}

        <h3 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Top Cast</h3>
        <div className="cast-grid">
          {cast.map(c => (
            <div key={c.id} className="cast-card">
              <img
                className="cast-img"
                src={c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : 'https://via.placeholder.com/185x278?text=No+Image'}
                alt={c.name}
              />
              <div style={{ fontWeight: 600 }}>{c.name}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{c.character}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default MovieDetails
