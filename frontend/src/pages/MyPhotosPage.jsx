import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../api'

const API_URL = 'http://localhost:8000'

export default function MyPhotosPage() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPhotos()
  }, [])

  const fetchPhotos = async () => {
    try {
      const response = await api.get('/people/me/photos/')
      setPhotos(response.data.results || response.data || [])
    } catch (err) {
      if (err.response?.status === 401) {
        logout()
        navigate('/login')
      } else {
        setError('Error cargando fotos')
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={styles.container}>Cargando fotos...</div>
  if (error) return <div style={styles.container}>{error}</div>

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1>Mis Fotos</h1>
        <div>
          <button onClick={() => navigate('/upload')} style={styles.primaryButton}>
            Subir Foto
          </button>
          <button onClick={logout} style={styles.dangerButton}>
            Salir
          </button>
        </div>
      </div>

      <div style={styles.gallery}>
        {photos.length === 0 ? (
          <p>No hay fotos tuyas todavía</p>
        ) : (
          photos.map((photo) => (
            <div key={photo.id} style={styles.photoCard}>
              <img src={`${API_URL}${photo.image}`} alt="Foto" style={styles.image} />
              <p>ID: {photo.id}</p>
            </div>
          ))
        )}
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  gallery: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '15px',
  },
  photoCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  primaryButton: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginRight: '10px',
  },
  dangerButton: {
    padding: '10px 20px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
}
