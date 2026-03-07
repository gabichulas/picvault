import { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../api'

export default function SelectEventPage() {
  const { personId } = useParams()
  const navigate = useNavigate()
  const { token } = useContext(AuthContext)
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchEvents()
  }, [token])

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events/', {
        headers: { 'Authorization': `Token ${token}` }
      })
      setEvents(response.data || [])
    } catch (err) {
      setError('Error cargando eventos')
    }
  }

  const handleClaim = async () => {
    if (!selectedEvent) {
      setError('Selecciona un evento')
      return
    }

    setLoading(true)
    try {
      await api.post(`/people/${personId}/claim/`, {
        event_id: selectedEvent,
      }, {
        headers: { 'Authorization': `Token ${token}` }
      })
      navigate('/photos')
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al reclamar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Selecciona un Evento</h1>
        {error && <p style={styles.error}>{error}</p>}
        
        <div style={styles.eventsList}>
          {events.map((event) => (
            <div
              key={event.id}
              style={{
                ...styles.eventItem,
                backgroundColor: selectedEvent === event.id ? '#007bff' : '#f0f0f0',
                color: selectedEvent === event.id ? 'white' : 'black',
              }}
              onClick={() => setSelectedEvent(event.id)}
            >
              <h3>{event.name}</h3>
              <p>{event.date}</p>
              <p>{event.location}</p>
            </div>
          ))}
        </div>

        <button
          onClick={handleClaim}
          disabled={loading || !selectedEvent}
          style={styles.button}
        >
          {loading ? 'Reclamando...' : 'Reclamar'}
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '500px',
  },
  eventsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '20px',
    marginBottom: '20px',
  },
  eventItem: {
    padding: '15px',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  button: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    width: '100%',
  },
  error: {
    color: 'red',
    marginBottom: '10px',
  },
}
