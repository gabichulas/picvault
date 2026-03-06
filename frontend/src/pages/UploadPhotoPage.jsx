import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../api'

export default function UploadPhotoPage() {
  const [events, setEvents] = useState([])
  const [eventId, setEventId] = useState('')
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events/')
      setEvents(response.data.results || response.data || [])
    } catch (err) {
      setError('Error cargando eventos')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!eventId || !image) {
      setError('Selecciona evento e imagen')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('event', eventId)
      formData.append('image', image)

      await api.post('/photos/upload/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      navigate('/photos')
    } catch (err) {
      setError(err.response?.data?.detail || 'Error subiendo foto')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button onClick={() => navigate('/photos')} style={styles.backButton}>
          ← Volver
        </button>
        <h1>Subir Foto</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div>
            <label>Evento:</label>
            <select value={eventId} onChange={(e) => setEventId(e.target.value)} required style={styles.select}>
              <option value="">Selecciona un evento</option>
              {events.map((evt) => (
                <option key={evt.id} value={evt.id}>
                  {evt.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Imagen:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
              style={styles.input}
            />
          </div>
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Subiendo...' : 'Subir'}
          </button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  page: {
    padding: '20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  container: {
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  backButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  select: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    width: '100%',
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
  },
  button: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    fontSize: '12px',
  },
}
