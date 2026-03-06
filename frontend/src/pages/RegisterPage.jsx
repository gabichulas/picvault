import { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../api'

export default function RegisterPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [profilePicture, setProfilePicture] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [candidates, setCandidates] = useState([])
  const [registered, setRegistered] = useState(false)
  const [token, setToken] = useState(null)
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('username', username)
      formData.append('password', password)
      formData.append('profile_picture', profilePicture)

      const response = await api.post('/people/register/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setToken(response.data.token)
      setCandidates(response.data.candidates || [])
      setRegistered(true)
      login(response.data.token)
    } catch (err) {
      setError(err.response?.data?.detail || 'Error en registro')
    } finally {
      setLoading(false)
    }
  }

  const handleClaimPerson = (personId) => {
    navigate(`/select-event/${personId}`)
  }

  if (registered && candidates.length > 0) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h1>¿Cuál eres tú?</h1>
          <p>Encontramos estas personas que podrían ser vos:</p>
          <div style={styles.candidatesList}>
            {candidates.map((c) => (
              <div key={c.person_id} style={styles.candidateCard}>
                <p>
                  <strong>{c.name}</strong> - Confianza: {(c.confidence * 100).toFixed(0)}%
                </p>
                <button onClick={() => handleClaimPerson(c.person_id)} style={styles.button}>
                  Soy yo
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate('/photos')}
            style={{ ...styles.button, backgroundColor: '#6c757d' }}
          >
            Omitir por ahora
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Registrate</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setProfilePicture(e.target.files[0])}
            required
            style={styles.input}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>
        <p>
          ¿Ya tenés cuenta? <Link to="/login">Entra</Link>
        </p>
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
    maxWidth: '400px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '20px',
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
  candidatesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: '20px',
  },
  candidateCard: {
    border: '1px solid #ddd',
    padding: '10px',
    borderRadius: '4px',
  },
}
