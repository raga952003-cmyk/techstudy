import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import axios from 'axios'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [learningPaths, setLearningPaths] = useState([])
  const [technology, setTechnology] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchLearningPaths()
  }, [])

  const fetchLearningPaths = async () => {
    try {
      const response = await axios.get('/api/learning-paths/')
      setLearningPaths(response.data)
    } catch (error) {
      console.error('Failed to fetch learning paths', error)
    }
  }

  const deleteLearningPath = async (pathId, pathName) => {
    if (!window.confirm(`Are you sure you want to delete "${pathName}" learning path?\n\nThis will delete all progress and cannot be undone.`)) {
      return
    }
    
    try {
      await axios.delete(`/api/learning-paths/${pathId}`)
      // Refresh the list
      fetchLearningPaths()
    } catch (error) {
      console.error('Failed to delete learning path', error)
      alert('Failed to delete learning path. Please try again.')
    }
  }

  const createLearningPath = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await axios.post('/api/learning-paths/', {
        technology,
        skill_level: user.skill_level
      })
      navigate(`/learning-path/${response.data.id}`)
    } catch (error) {
      console.error('Failed to create learning path', error)
      alert('Failed to create learning path. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const techSuggestions = ['Python', 'JavaScript', 'React', 'Node.js', 'DevOps', 'Java', 'Docker', 'Kubernetes', 'AWS']

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '40px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{ 
              fontSize: '36px', 
              fontWeight: '700',
              color: 'white',
              marginBottom: '8px'
            }}>
              Welcome back, {user?.full_name || user?.email}! 👋
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px' }}>
              Your personalized learning dashboard
            </p>
          </div>
          <Button variant="danger" onClick={logout}>
            Logout
          </Button>
        </div>

        {/* Create New Path Section */}
        <Card>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: '700',
            marginBottom: '20px',
            color: '#1f2937'
          }}>
            🚀 Start a New Learning Journey
          </h2>
          
          <form onSubmit={createLearningPath}>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div style={{ flex: '1', minWidth: '250px' }}>
                <Input
                  type="text"
                  placeholder="Enter technology (e.g., Python, React, DevOps)"
                  value={technology}
                  onChange={(e) => setTechnology(e.target.value)}
                  required
                  icon="💻"
                />
              </div>
              <Button type="submit" disabled={loading}>
                {loading ? '⏳ Generating...' : '✨ Generate Path'}
              </Button>
            </div>
          </form>

          <div style={{ marginTop: '20px' }}>
            <p style={{ color: '#6b7280', marginBottom: '12px', fontSize: '14px' }}>
              💡 Popular technologies:
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {techSuggestions.map((tech) => (
                <button
                  key={tech}
                  onClick={() => setTechnology(tech)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: '2px solid #e5e7eb',
                    background: 'white',
                    color: '#667eea',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#667eea'
                    e.target.style.color = 'white'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'white'
                    e.target.style.color = '#667eea'
                  }}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Learning Paths Grid */}
        <div style={{ marginTop: '40px' }}>
          <h2 style={{ 
            fontSize: '28px', 
            fontWeight: '700',
            marginBottom: '24px',
            color: 'white'
          }}>
            📚 Your Learning Paths
          </h2>
          
          {learningPaths.length === 0 ? (
            <Card>
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>📖</div>
                <h3 style={{ fontSize: '20px', color: '#6b7280', marginBottom: '8px' }}>
                  No learning paths yet
                </h3>
                <p style={{ color: '#9ca3af' }}>
                  Create your first learning path above to get started!
                </p>
              </div>
            </Card>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '24px'
            }}>
              {learningPaths.map((path) => {
                const progress = 0 // Calculate actual progress later
                return (
                  <Card key={path.id} hover>
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ 
                        display: 'inline-block',
                        padding: '8px 16px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '20px',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '12px'
                      }}>
                        {path.technology}
                      </div>
                      <h3 style={{ 
                        fontSize: '22px', 
                        fontWeight: '700',
                        color: '#1f2937',
                        marginBottom: '8px'
                      }}>
                        {path.technology} Learning Path
                      </h3>
                      <p style={{ color: '#6b7280', fontSize: '14px' }}>
                        {path.subtopics.length} topics • {path.daily_plan.length} days
                      </p>
                    </div>

                    <div style={{ marginTop: '16px' }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        marginBottom: '8px',
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <div style={{ 
                        width: '100%',
                        height: '8px',
                        background: '#e5e7eb',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{ 
                          width: `${progress}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
                          transition: 'width 0.3s ease'
                        }} />
                      </div>
                    </div>

                    <div style={{ 
                      marginTop: '16px',
                      paddingTop: '16px',
                      borderTop: '1px solid #e5e7eb',
                      display: 'flex',
                      gap: '8px',
                      justifyContent: 'space-between'
                    }}>
                      <button
                        onClick={() => navigate(`/learning-path/${path.id}`)}
                        style={{
                          flex: 1,
                          padding: '10px',
                          background: 'none',
                          border: 'none',
                          color: '#667eea',
                          fontSize: '14px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        Continue Learning →
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteLearningPath(path.id, path.technology)
                        }}
                        style={{
                          padding: '8px 12px',
                          background: 'none',
                          border: '1px solid #ef4444',
                          borderRadius: '6px',
                          color: '#ef4444',
                          fontSize: '14px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = '#ef4444'
                          e.target.style.color = 'white'
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'none'
                          e.target.style.color = '#ef4444'
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
