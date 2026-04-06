import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'

const LearningPath = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [path, setPath] = useState(null)
  const [progress, setProgress] = useState([])
  const [loading, setLoading] = useState(true)
  const [showReminder, setShowReminder] = useState(false)
  const [todayTask, setTodayTask] = useState(null)

  useEffect(() => {
    fetchLearningPath()
    fetchProgress()
  }, [id])

  useEffect(() => {
    // Check for today's incomplete task
    if (path && progress.length >= 0) {
      checkTodayTask()
    }
  }, [path, progress])

  const fetchLearningPath = async () => {
    try {
      const response = await axios.get(`/api/learning-paths/${id}`)
      setPath(response.data)
      console.log('Learning path loaded:', response.data)
      // Log first day's resources and duration for debugging
      if (response.data.daily_plan && response.data.daily_plan[0]) {
        console.log('Sample day data:', response.data.daily_plan[0])
        console.log('Has estimated_duration:', response.data.daily_plan[0].estimated_duration)
      }
    } catch (error) {
      console.error('Failed to fetch learning path', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchProgress = async () => {
    try {
      const response = await axios.get(`/api/progress/${id}`)
      setProgress(response.data)
    } catch (error) {
      console.error('Failed to fetch progress', error)
    }
  }

  const checkTodayTask = () => {
    if (!path || !path.daily_plan) return

    // Find the first incomplete day
    const incompleteDay = path.daily_plan.find(day => {
      return !progress.some(p => p.day_number === day.day && p.completed)
    })

    if (incompleteDay) {
      setTodayTask(incompleteDay)
      // Show reminder after 2 seconds
      setTimeout(() => setShowReminder(true), 2000)
    }
  }

  const markComplete = async (day, topic, completed = true) => {
    try {
      await axios.post(`/api/progress/?learning_path_id=${id}`, {
        day_number: day,
        topic,
        completed: completed
      })
      fetchProgress()
    } catch (error) {
      console.error('Failed to update progress', error)
    }
  }

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ color: 'white', fontSize: '24px' }}>⏳ Loading...</div>
      </div>
    )
  }

  if (!path) return <div>Path not found</div>

  const completedDays = progress.filter(p => p.completed).length
  const progressPercentage = Math.round((completedDays / path.daily_plan.length) * 100)

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Daily Task Reminder */}
        {showReminder && todayTask && (
          <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            maxWidth: '400px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
            padding: '20px',
            zIndex: 1000,
            animation: 'slideIn 0.3s ease-out'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '24px' }}>📅</span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#1f2937' }}>
                  Today's Task
                </h3>
              </div>
              <button
                onClick={() => setShowReminder(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '20px',
                  cursor: 'pointer',
                  color: '#9ca3af',
                  padding: '0',
                  lineHeight: '1'
                }}
              >
                ×
              </button>
            </div>
            <div style={{ 
              padding: '12px',
              background: '#f9fafb',
              borderRadius: '8px',
              marginBottom: '12px'
            }}>
              <div style={{ fontWeight: '600', color: '#667eea', marginBottom: '4px' }}>
                Day {todayTask.day}: {todayTask.topic}
              </div>
              {todayTask.estimated_duration && (
                <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                  ⏱️ Estimated time: {todayTask.estimated_duration}
                </div>
              )}
              <div style={{ fontSize: '14px', color: '#374151' }}>
                {todayTask.tasks.length} tasks to complete today
              </div>
            </div>
            <button
              onClick={() => {
                setShowReminder(false)
                // Scroll to the task
                const element = document.getElementById(`day-${todayTask.day}`)
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
              }}
              style={{
                width: '100%',
                padding: '10px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              View Task Details
            </button>
          </div>
        )}

        {/* Header */}
        <div style={{ marginBottom: '30px' }}>
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </Button>
        </div>

        {/* Path Overview Card */}
        <Card>
          <div style={{ marginBottom: '24px' }}>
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
            <h1 style={{ 
              fontSize: '36px', 
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '12px'
            }}>
              {path.technology} Learning Path
            </h1>
            <p style={{ color: '#6b7280', fontSize: '18px' }}>
              {path.subtopics.length} topics • {path.daily_plan.length} days total
            </p>
          </div>

          {/* Progress Bar */}
          <div style={{ 
            padding: '20px',
            background: '#f9fafb',
            borderRadius: '12px'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              marginBottom: '12px'
            }}>
              <span style={{ fontWeight: '600', color: '#1f2937' }}>Overall Progress</span>
              <span style={{ fontWeight: '700', color: '#667eea', fontSize: '18px' }}>
                {progressPercentage}%
              </span>
            </div>
            <div style={{ 
              width: '100%',
              height: '12px',
              background: '#e5e7eb',
              borderRadius: '6px',
              overflow: 'hidden'
            }}>
              <div style={{ 
                width: `${progressPercentage}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
                transition: 'width 0.5s ease'
              }} />
            </div>
            <p style={{ marginTop: '8px', color: '#6b7280', fontSize: '14px' }}>
              {completedDays} of {path.daily_plan.length} days completed
            </p>
          </div>
        </Card>

        {/* Topics Overview */}
        <div style={{ marginTop: '40px' }}>
          <h2 style={{ 
            fontSize: '28px', 
            fontWeight: '700',
            marginBottom: '24px',
            color: 'white'
          }}>
            📋 Topics Overview
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px'
          }}>
            {path.subtopics.map((topic, idx) => (
              <Card key={idx}>
                <div style={{ 
                  fontSize: '32px',
                  marginBottom: '12px'
                }}>
                  {idx === 0 ? '🎯' : idx === 1 ? '📚' : idx === 2 ? '🚀' : '⭐'}
                </div>
                <h3 style={{ 
                  fontSize: '18px',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '8px'
                }}>
                  {topic.name}
                </h3>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                  ⏱️ {topic.duration_days} days
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Daily Study Plan */}
        <div style={{ marginTop: '40px', marginBottom: '40px' }}>
          <h2 style={{ 
            fontSize: '28px', 
            fontWeight: '700',
            marginBottom: '24px',
            color: 'white'
          }}>
            📅 Daily Study Plan
          </h2>
          <div style={{ display: 'grid', gap: '16px' }}>
            {path.daily_plan.map((day) => {
              const isCompleted = progress.some(p => p.day_number === day.day && p.completed)
              return (
                <Card key={day.day} id={`day-${day.day}`}>
                  <div style={{ 
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '20px',
                    flexWrap: 'wrap'
                  }}>
                    <div style={{ flex: 1, minWidth: '250px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <div style={{ 
                          width: '48px',
                          height: '48px',
                          borderRadius: '12px',
                          background: isCompleted 
                            ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: '700',
                          fontSize: '18px'
                        }}>
                          {isCompleted ? '✓' : day.day}
                        </div>
                        <div>
                          <h3 style={{ 
                            fontSize: '20px',
                            fontWeight: '700',
                            color: '#1f2937',
                            marginBottom: '4px'
                          }}>
                            Day {day.day}: {day.topic}
                          </h3>
                          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                            {day.day_in_topic && (
                              <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
                                Day {day.day_in_topic} of this topic
                              </p>
                            )}
                            {day.estimated_duration && (
                              <>
                                {day.day_in_topic && <span style={{ color: '#d1d5db' }}>•</span>}
                                <p style={{ 
                                  color: '#667eea', 
                                  fontSize: '14px', 
                                  fontWeight: '600',
                                  margin: 0,
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}>
                                  ⏱️ {day.estimated_duration}
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <ul style={{ 
                        listStyle: 'none',
                        padding: 0,
                        margin: '16px 0'
                      }}>
                        {day.tasks.map((task, idx) => (
                          <li key={idx} style={{ 
                            padding: '8px 0',
                            color: '#374151',
                            fontSize: '15px'
                          }}>
                            {task}
                          </li>
                        ))}
                      </ul>

                      {day.resources && day.resources.length > 0 && (
                        <div style={{ 
                          marginTop: '16px',
                          paddingTop: '16px',
                          borderTop: '1px solid #e5e7eb'
                        }}>
                          <p style={{ 
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#6b7280',
                            marginBottom: '12px'
                          }}>
                            📚 Learning Resources:
                          </p>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {day.resources.map((resource, idx) => {
                              // Create direct, working URLs
                              let finalUrl = '';
                              const techQuery = encodeURIComponent(path.technology);
                              const topicQuery = encodeURIComponent(day.topic);
                              
                              if (resource.type.includes('Documentation')) {
                                finalUrl = `https://www.google.com/search?q=${techQuery}+${topicQuery}+official+documentation`;
                              } else if (resource.type.includes('Video')) {
                                finalUrl = `https://www.youtube.com/results?search_query=${techQuery}+${topicQuery}+tutorial+complete+guide`;
                              } else if (resource.type.includes('Quiz') || resource.type.includes('Assessment')) {
                                // Use internal quiz instead of external search
                                finalUrl = null; // Will be handled differently below
                              } else if (resource.type.includes('Reference')) {
                                // Multiple URLs - will be handled differently
                                finalUrl = 'multiple';
                              } else {
                                finalUrl = resource.url || `https://www.google.com/search?q=${techQuery}+${topicQuery}`;
                              }
                              
                              // Handle Reference Documents with multiple URLs
                              if (resource.type.includes('Reference') && resource.urls) {
                                return (
                                  <div key={idx} style={{
                                    padding: '16px',
                                    background: '#f9fafb',
                                    borderRadius: '8px',
                                    border: '1px solid #e5e7eb'
                                  }}>
                                    <div style={{ marginBottom: '12px' }}>
                                      <div style={{ 
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        color: '#1f2937',
                                        marginBottom: '4px'
                                      }}>
                                        {resource.type}
                                      </div>
                                      <div style={{ 
                                        fontSize: '12px',
                                        color: '#6b7280'
                                      }}>
                                        {resource.description}
                                      </div>
                                    </div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                      {resource.urls.map((urlObj, urlIdx) => (
                                        <button
                                          key={urlIdx}
                                          onClick={() => {
                                            console.log('Opening:', urlObj.name, urlObj.url);
                                            window.open(urlObj.url, '_blank', 'noopener,noreferrer');
                                          }}
                                          style={{
                                            padding: '8px 12px',
                                            background: 'white',
                                            border: '1px solid #667eea',
                                            borderRadius: '6px',
                                            color: '#667eea',
                                            fontSize: '12px',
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
                                          {urlObj.name} →
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                );
                              }
                              
                              return (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    // Handle quiz resource differently - navigate to internal quiz
                                    if (resource.type.includes('Quiz') || resource.type.includes('Assessment')) {
                                      navigate(`/quiz/${id}/day/${day.day}`);
                                    } else {
                                      console.log('Opening URL:', finalUrl);
                                      window.open(finalUrl, '_blank', 'noopener,noreferrer');
                                    }
                                  }}
                                  style={{
                                    padding: '12px 16px',
                                    background: '#f9fafb',
                                    borderRadius: '8px',
                                    textDecoration: 'none',
                                    border: '1px solid #e5e7eb',
                                    transition: 'all 0.3s ease',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    width: '100%',
                                    textAlign: 'left'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#f3f4f6'
                                    e.currentTarget.style.borderColor = '#667eea'
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.background = '#f9fafb'
                                    e.currentTarget.style.borderColor = '#e5e7eb'
                                  }}
                                >
                                  <div>
                                    <div style={{ 
                                      fontSize: '14px',
                                      fontWeight: '600',
                                      color: '#1f2937',
                                      marginBottom: '4px'
                                    }}>
                                      {resource.type}
                                    </div>
                                    <div style={{ 
                                      fontSize: '12px',
                                      color: '#6b7280'
                                    }}>
                                      {resource.description}
                                    </div>
                                  </div>
                                  <span style={{ color: '#667eea', fontSize: '18px' }}>→</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* AI Interview Button */}
                      <div style={{ 
                        marginTop: '16px',
                        paddingTop: '16px',
                        borderTop: '1px solid #e5e7eb'
                      }}>
                        <button
                          onClick={() => navigate(`/interview/${id}/day/${day.day}`)}
                          style={{
                            width: '100%',
                            padding: '14px',
                            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '10px',
                            fontSize: '15px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)'
                            e.target.style.boxShadow = '0 8px 20px rgba(245, 158, 11, 0.4)'
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)'
                            e.target.style.boxShadow = 'none'
                          }}
                        >
                          🎥 Take AI Video Interview (Viva)
                        </button>
                      </div>
                    </div>

                    <div>
                      {isCompleted ? (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <div style={{
                            padding: '12px 24px',
                            background: '#d1fae5',
                            color: '#065f46',
                            borderRadius: '8px',
                            fontWeight: '600',
                            fontSize: '14px'
                          }}>
                            ✓ Completed
                          </div>
                          <Button 
                            variant="secondary"
                            onClick={() => markComplete(day.day, day.topic, false)}
                          >
                            ↺ Unmark
                          </Button>
                        </div>
                      ) : (
                        <Button 
                          variant="success"
                          onClick={() => markComplete(day.day, day.topic, true)}
                        >
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningPath
