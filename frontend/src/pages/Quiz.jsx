import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'

const Quiz = () => {
  const { pathId, day } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentQuestion, setCurrentQuestion] = useState(0)

  useEffect(() => {
    fetchQuiz()
  }, [pathId, day])

  const fetchQuiz = async () => {
    try {
      const response = await axios.get(`/api/quizzes/learning-path/${pathId}/day/${day}`)
      setQuiz(response.data)
      console.log('Quiz loaded:', response.data)
    } catch (error) {
      console.error('Failed to fetch quiz', error)
      alert('Failed to load quiz. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers({ ...answers, [questionId]: answerIndex })
  }

  const handleSubmit = async () => {
    // Check if all questions are answered
    if (Object.keys(answers).length < quiz.questions.length) {
      alert('Please answer all questions before submitting!')
      return
    }

    try {
      const response = await axios.post('/api/quizzes/submit', {
        quiz_id: quiz.quiz_id,
        answers
      })
      setResult(response.data)
      console.log('Quiz result:', response.data)
    } catch (error) {
      console.error('Failed to submit quiz', error)
      alert('Failed to submit quiz. Please try again.')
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
        <div style={{ color: 'white', fontSize: '24px' }}>⏳ Loading Quiz...</div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div style={{ 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <Card>
          <h2>Quiz not found</h2>
          <Button onClick={() => navigate(`/learning-path/${pathId}`)}>
            Back to Learning Path
          </Button>
        </Card>
      </div>
    )
  }

  // Results View
  if (result) {
    return (
      <div style={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Button variant="secondary" onClick={() => navigate(`/learning-path/${pathId}`)}>
            ← Back to Learning Path
          </Button>

          <Card style={{ marginTop: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>
                {result.passed ? '🎉' : '📚'}
              </div>
              <h1 style={{ fontSize: '36px', fontWeight: '700', color: '#1f2937', marginBottom: '12px' }}>
                Quiz Complete!
              </h1>
              <div style={{ 
                fontSize: '48px',
                fontWeight: '700',
                color: result.passed ? '#10b981' : '#f59e0b',
                marginBottom: '8px'
              }}>
                {result.score}%
              </div>
              <p style={{ fontSize: '18px', color: '#6b7280' }}>
                {result.correct} out of {result.total} correct
              </p>
              <p style={{ 
                fontSize: '16px',
                color: result.passed ? '#10b981' : '#6b7280',
                fontWeight: '600',
                marginTop: '12px'
              }}>
                {result.feedback}
              </p>
            </div>

            {/* Results breakdown */}
            <div style={{ marginTop: '30px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px', color: '#1f2937' }}>
                📊 Detailed Results
              </h3>
              {result.results.map((r, idx) => (
                <div key={idx} style={{ 
                  marginBottom: '20px',
                  padding: '16px',
                  background: r.is_correct ? '#d1fae5' : '#fee2e2',
                  borderRadius: '12px',
                  border: `2px solid ${r.is_correct ? '#10b981' : '#ef4444'}`
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ fontSize: '24px' }}>
                      {r.is_correct ? '✅' : '❌'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                        {r.question}
                      </p>
                      {!r.is_correct && (
                        <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
                          <p style={{ marginBottom: '4px' }}>
                            <strong>Your answer:</strong> {quiz.questions[idx].options[r.user_answer]}
                          </p>
                          <p style={{ marginBottom: '4px' }}>
                            <strong>Correct answer:</strong> {quiz.questions[idx].options[r.correct_answer]}
                          </p>
                        </div>
                      )}
                      <p style={{ 
                        fontSize: '14px',
                        color: '#374151',
                        marginTop: '8px',
                        fontStyle: 'italic'
                      }}>
                        💡 {r.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {result.weak_topics && result.weak_topics.length > 0 && (
              <div style={{ 
                marginTop: '30px',
                padding: '20px',
                background: '#fef3c7',
                borderRadius: '12px',
                border: '2px solid #f59e0b'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px', color: '#92400e' }}>
                  📝 Areas to Review:
                </h3>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                  {result.weak_topics.map((topic, idx) => (
                    <li key={idx} style={{ color: '#92400e', marginBottom: '8px' }}>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ marginTop: '30px', display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Button variant="secondary" onClick={() => window.location.reload()}>
                🔄 Retake Quiz
              </Button>
              <Button onClick={() => navigate(`/learning-path/${pathId}`)}>
                ✓ Continue Learning
              </Button>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  // Quiz View
  const question = quiz.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <Button variant="secondary" onClick={() => navigate(`/learning-path/${pathId}`)}>
          ← Back to Learning Path
        </Button>

        <Card style={{ marginTop: '20px' }}>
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
              {quiz.topic}
            </div>
            <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#1f2937', marginBottom: '8px' }}>
              📝 Day {day} Quiz
            </h1>
            <p style={{ color: '#6b7280', fontSize: '16px' }}>
              Test your knowledge with {quiz.total_questions} questions
            </p>
          </div>

          {/* Progress Bar */}
          <div style={{ marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: '600', color: '#1f2937' }}>
                Question {currentQuestion + 1} of {quiz.questions.length}
              </span>
              <span style={{ color: '#6b7280' }}>{Math.round(progress)}%</span>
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
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>

          {/* Question */}
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '30px',
            borderRadius: '16px',
            marginBottom: '30px'
          }}>
            <h2 style={{ 
              fontSize: '22px',
              fontWeight: '700',
              color: 'white',
              lineHeight: '1.4'
            }}>
              {question.question}
            </h2>
          </div>

          {/* Options */}
          <div style={{ marginBottom: '30px' }}>
            {question.options.map((option, idx) => {
              const isSelected = answers[question.id] === idx
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(question.id, idx)}
                  style={{
                    width: '100%',
                    padding: '20px',
                    marginBottom: '12px',
                    background: isSelected ? '#e0e7ff' : 'white',
                    border: `2px solid ${isSelected ? '#667eea' : '#e5e7eb'}`,
                    borderRadius: '12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: isSelected ? '600' : '400',
                    color: '#1f2937',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.target.style.background = '#f9fafb'
                      e.target.style.borderColor = '#667eea'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.target.style.background = 'white'
                      e.target.style.borderColor = '#e5e7eb'
                    }
                  }}
                >
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: `2px solid ${isSelected ? '#667eea' : '#d1d5db'}`,
                    background: isSelected ? '#667eea' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {isSelected && <span style={{ color: 'white', fontSize: '14px' }}>✓</span>}
                  </div>
                  <span>{option}</span>
                </button>
              )
            })}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
            <Button
              variant="secondary"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
            >
              ← Previous
            </Button>
            
            {currentQuestion < quiz.questions.length - 1 ? (
              <Button
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
                disabled={answers[question.id] === undefined}
              >
                Next →
              </Button>
            ) : (
              <Button
                variant="success"
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < quiz.questions.length}
              >
                ✓ Submit Quiz
              </Button>
            )}
          </div>

          {/* Answer Counter */}
          <div style={{ 
            marginTop: '20px',
            textAlign: 'center',
            color: '#6b7280',
            fontSize: '14px'
          }}>
            {Object.keys(answers).length} of {quiz.questions.length} questions answered
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Quiz
