import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import axios from 'axios'

const AIInterview = () => {
  const { pathId, day } = useParams()
  const navigate = useNavigate()
  const [interview, setInterview] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [showTips, setShowTips] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isRecording, setIsRecording] = useState(false)
  const [recordedChunks, setRecordedChunks] = useState([])
  const [videoURL, setVideoURL] = useState(null)
  const [recordingTime, setRecordingTime] = useState(0)
  
  const mediaRecorderRef = useRef(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    fetchInterview()
    return () => {
      // Cleanup
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [pathId, day])

  const fetchInterview = async () => {
    try {
      const response = await axios.get(`/api/interviews/${pathId}/day/${day}`)
      setInterview(response.data)
    } catch (error) {
      console.error('Failed to fetch interview', error)
    } finally {
      setLoading(false)
    }
  }

  const startAudioOnlyRecording = async () => {
    try {
      console.log('Requesting audio-only access...')
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      })
      console.log('Audio access granted!')
      
      streamRef.current = stream
      
      // Use audio mime type
      let mimeType = 'audio/webm'
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'audio/mp4'
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'audio/ogg'
      }
      
      console.log('Using mime type:', mimeType)
      
      const mediaRecorder = new MediaRecorder(stream, { mimeType })
      mediaRecorderRef.current = mediaRecorder
      const chunks = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data)
          console.log('Audio chunk received:', event.data.size, 'bytes')
        }
      }

      mediaRecorder.onstop = () => {
        console.log('Recording stopped, creating audio blob...')
        const blob = new Blob(chunks, { type: mimeType })
        const url = URL.createObjectURL(blob)
        setVideoURL(url)
        console.log('Audio recording saved:', blob.size, 'bytes')
        
        // Stop all tracks
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => {
            track.stop()
            console.log('Audio track stopped')
          })
        }
      }

      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event.error)
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      console.log('Audio recording started!')
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

    } catch (error) {
      console.error('Audio recording error:', error)
      alert(`Cannot access microphone: ${error.message}\n\nUsing practice mode instead.`)
      startSimulatedRecording()
    }
  }

  const startRecording = async () => {
    try {
      // Check if mediaDevices is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.log('MediaDevices API not supported')
        alert('Your browser does not support camera/microphone access. Using practice mode.')
        startSimulatedRecording()
        return
      }

      // Try video + audio first
      let stream;
      try {
        console.log('Requesting camera and microphone access...')
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }, 
          audio: true 
        })
        console.log('Camera and microphone access granted!')
      } catch (videoError) {
        console.log('Camera error:', videoError.name, videoError.message)
        
        // Check if it's a permission issue
        if (videoError.name === 'NotAllowedError' || videoError.name === 'PermissionDeniedError') {
          alert('Camera/microphone permission denied. Please allow access in your browser settings and try again.\n\nOr continue with practice mode.')
          startSimulatedRecording()
          return
        }
        
        // Check if device not found - go straight to simulated mode
        if (videoError.name === 'NotFoundError') {
          console.log('No camera/microphone devices found, using practice mode')
          alert('No camera or microphone detected on your system.\n\nUsing practice mode - you can still complete the interview!')
          startSimulatedRecording()
          return
        }
        
        console.log('Camera not available, trying audio only...')
        // Fallback to audio only
        try {
          stream = await navigator.mediaDevices.getUserMedia({ 
            audio: true 
          })
          console.log('Audio-only mode activated')
        } catch (audioError) {
          console.log('Audio error:', audioError.name, audioError.message)
          console.log('No camera or microphone available, using simulated mode')
          alert('Unable to access camera or microphone. Using practice mode.')
          startSimulatedRecording()
          return
        }
      }
      
      streamRef.current = stream
      
      // Set video source if video track exists
      if (videoRef.current && stream.getVideoTracks().length > 0) {
        videoRef.current.srcObject = stream
        console.log('Video preview started')
      }

      // Determine mime type based on available tracks
      let mimeType = 'video/webm;codecs=vp8,opus'
      if (stream.getVideoTracks().length === 0) {
        mimeType = 'audio/webm'
      }

      // Check if mime type is supported
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        console.log(`${mimeType} not supported, trying alternatives...`)
        if (MediaRecorder.isTypeSupported('video/webm')) {
          mimeType = 'video/webm'
        } else if (MediaRecorder.isTypeSupported('video/mp4')) {
          mimeType = 'video/mp4'
        }
      }

      const mediaRecorder = new MediaRecorder(stream, { mimeType })
      console.log('MediaRecorder created with', mimeType)
      
      mediaRecorderRef.current = mediaRecorder
      const chunks = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data)
          console.log('Data chunk received:', event.data.size, 'bytes')
        }
      }

      mediaRecorder.onstop = () => {
        console.log('Recording stopped, creating blob...')
        const blob = new Blob(chunks, { type: mimeType })
        const url = URL.createObjectURL(blob)
        setVideoURL(url)
        setRecordedChunks(chunks)
        console.log('Recording saved:', blob.size, 'bytes')
        
        // Stop all tracks
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => {
            track.stop()
            console.log('Track stopped:', track.kind)
          })
        }
      }

      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event.error)
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      console.log('Recording started!')
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

    } catch (error) {
      console.error('Unexpected error:', error)
      alert(`Error: ${error.message}\n\nUsing practice mode instead.`)
      startSimulatedRecording()
    }
  }

  const startSimulatedRecording = () => {
    // Simulated recording for practice when no camera/mic available
    setIsRecording(true)
    setRecordingTime(0)
    
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1)
    }, 1000)
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    } else if (isRecording) {
      // Simulated mode
      setIsRecording(false)
      setVideoURL('simulated') // Mark as simulated
      
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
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
        <div style={{ color: 'white', fontSize: '24px' }}>⏳ Preparing your interview...</div>
      </div>
    )
  }

  if (!interview) return <div>Interview not found</div>

  const question = interview.questions[currentQuestion]
  const isLastQuestion = currentQuestion === interview.questions.length - 1

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '30px' }}>
          <Button variant="secondary" onClick={() => navigate(`/learning-path/${pathId}`)}>
            ← Back to Learning Path
          </Button>
        </div>

        {/* Interview Info Card */}
        <Card>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎥</div>
            <h1 style={{ 
              fontSize: '32px', 
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '12px'
            }}>
              AI Video Interview - Day {interview.day}
            </h1>
            <p style={{ color: '#6b7280', fontSize: '18px', marginBottom: '8px' }}>
              {interview.topic}
            </p>
            <div style={{ 
              display: 'inline-block',
              padding: '6px 16px',
              background: '#f3f4f6',
              borderRadius: '20px',
              color: '#6b7280',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              {interview.difficulty.toUpperCase()} • {interview.duration_minutes} minutes
            </div>
          </div>

          {/* Instructions */}
          {currentQuestion === 0 && (
            <div style={{ 
              background: '#f9fafb',
              padding: '20px',
              borderRadius: '12px',
              marginBottom: '24px'
            }}>
              <h3 style={{ 
                fontSize: '18px',
                fontWeight: '700',
                color: '#1f2937',
                marginBottom: '12px'
              }}>
                📋 Instructions
              </h3>
              <ul style={{ 
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                {interview.instructions.map((instruction, idx) => (
                  <li key={idx} style={{ 
                    padding: '8px 0',
                    color: '#374151',
                    fontSize: '15px'
                  }}>
                    {instruction}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Question Progress */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ 
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px'
            }}>
              <span style={{ fontWeight: '600', color: '#1f2937' }}>
                Question {currentQuestion + 1} of {interview.questions.length}
              </span>
              <span style={{ color: '#6b7280' }}>
                {Math.round(((currentQuestion + 1) / interview.questions.length) * 100)}%
              </span>
            </div>
            <div style={{ 
              width: '100%',
              height: '8px',
              background: '#e5e7eb',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{ 
                width: `${((currentQuestion + 1) / interview.questions.length) * 100}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>

          {/* Current Question */}
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '30px',
            borderRadius: '16px',
            marginBottom: '24px'
          }}>
            <h2 style={{ 
              fontSize: '24px',
              fontWeight: '700',
              color: 'white',
              marginBottom: '16px',
              lineHeight: '1.4'
            }}>
              {question.question}
            </h2>
            <div style={{ 
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap'
            }}>
              <span style={{
                padding: '6px 12px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: 'white',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                {question.type}
              </span>
              <span style={{
                padding: '6px 12px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '12px',
                color: 'white',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                {question.difficulty}
              </span>
            </div>
          </div>

          {/* Answer Tips */}
          <div style={{ marginBottom: '24px' }}>
            <button
              onClick={() => setShowTips(!showTips)}
              style={{
                background: 'none',
                border: 'none',
                color: '#667eea',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                padding: '8px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              💡 {showTips ? 'Hide' : 'Show'} Answer Tips
            </button>
            
            {showTips && (
              <div style={{ 
                marginTop: '12px',
                padding: '16px',
                background: '#fef3c7',
                borderRadius: '12px',
                border: '2px solid #fbbf24'
              }}>
                <ul style={{ 
                  listStyle: 'none',
                  padding: 0,
                  margin: 0
                }}>
                  {question.tips.map((tip, idx) => (
                    <li key={idx} style={{ 
                      padding: '6px 0',
                      color: '#92400e',
                      fontSize: '14px'
                    }}>
                      ✓ {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Video Recording */}
          <div style={{ 
            background: '#1f2937',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {!isRecording && !videoURL && (
              <div style={{ 
                padding: '40px 20px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎤</div>
                <p style={{ color: 'white', fontSize: '18px', marginBottom: '8px' }}>
                  Record your answer here
                </p>
                <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '20px' }}>
                  Take 2-3 minutes to answer this question
                </p>
                <Button variant="danger" onClick={startRecording}>
                  🔴 Start Recording
                </Button>
                <div style={{ marginTop: '12px' }}>
                  <Button variant="secondary" onClick={startAudioOnlyRecording}>
                    🎤 Audio Only Mode
                  </Button>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <p style={{ color: '#6b7280', fontSize: '12px', marginBottom: '8px' }}>
                    Troubleshooting:
                  </p>
                  <button
                    onClick={async () => {
                      try {
                        const devices = await navigator.mediaDevices.enumerateDevices()
                        const videoDevices = devices.filter(d => d.kind === 'videoinput')
                        const audioDevices = devices.filter(d => d.kind === 'audioinput')
                        console.log('Available devices:', { videoDevices, audioDevices })
                        alert(`Found:\n${videoDevices.length} camera(s)\n${audioDevices.length} microphone(s)\n\nCheck console for details.`)
                      } catch (e) {
                        alert('Cannot check devices: ' + e.message)
                      }
                    }}
                    style={{
                      background: 'none',
                      border: '1px solid #6b7280',
                      color: '#9ca3af',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      cursor: 'pointer',
                      marginRight: '8px'
                    }}
                  >
                    Check Devices
                  </button>
                  <button
                    onClick={() => {
                      alert(`Camera Access Tips:

1. Click the camera icon in your browser's address bar
2. Allow camera and microphone permissions
3. Refresh the page and try again

If using Chrome:
- Go to Settings > Privacy > Site Settings > Camera
- Make sure this site is allowed

If still not working:
- Use practice mode to continue
- Camera works best on HTTPS sites`)
                    }}
                    style={{
                      background: 'none',
                      border: '1px solid #6b7280',
                      color: '#9ca3af',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Help
                  </button>
                </div>
              </div>
            )}

            {isRecording && (
              <div>
                {streamRef.current && streamRef.current.getVideoTracks().length > 0 ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    style={{
                      width: '100%',
                      borderRadius: '12px',
                      marginBottom: '16px'
                    }}
                  />
                ) : (
                  <div style={{
                    padding: '60px 20px',
                    textAlign: 'center',
                    background: 'rgba(99, 102, 241, 0.1)',
                    borderRadius: '12px',
                    marginBottom: '16px'
                  }}>
                    <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎙️</div>
                    <p style={{ color: 'white', fontSize: '18px', marginBottom: '8px' }}>
                      Recording in Progress...
                    </p>
                    <p style={{ color: '#9ca3af', fontSize: '14px' }}>
                      {streamRef.current ? 'Audio Only Mode' : 'Practice Mode - Speak your answer'}
                    </p>
                  </div>
                )}
                
                <div style={{ 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  borderRadius: '8px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: '#ef4444',
                      animation: 'pulse 1.5s ease-in-out infinite'
                    }} />
                    <span style={{ color: 'white', fontWeight: '600' }}>
                      Recording... {formatTime(recordingTime)}
                    </span>
                  </div>
                  <Button variant="secondary" onClick={stopRecording}>
                    ⏹️ Stop Recording
                  </Button>
                </div>
              </div>
            )}

            {videoURL && !isRecording && (
              <div>
                {videoURL === 'simulated' ? (
                  <div style={{
                    padding: '60px 20px',
                    textAlign: 'center',
                    background: 'rgba(16, 185, 129, 0.1)',
                    borderRadius: '12px',
                    marginBottom: '16px',
                    border: '2px dashed #10b981'
                  }}>
                    <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
                    <p style={{ color: 'white', fontSize: '18px', marginBottom: '8px' }}>
                      Answer Recorded!
                    </p>
                    <p style={{ color: '#9ca3af', fontSize: '14px' }}>
                      Duration: {formatTime(recordingTime)}
                    </p>
                    <p style={{ color: '#6b7280', fontSize: '12px', marginTop: '8px' }}>
                      Practice mode - Your answer has been noted
                    </p>
                  </div>
                ) : (
                  <div>
                    <div style={{ 
                      marginBottom: '12px',
                      padding: '12px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      borderRadius: '8px',
                      border: '1px solid #10b981'
                    }}>
                      <p style={{ color: '#10b981', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                        ✓ Recording Complete!
                      </p>
                      <p style={{ color: '#9ca3af', fontSize: '12px' }}>
                        Duration: {formatTime(recordingTime)} • Click play button below to review
                      </p>
                    </div>
                    <video
                      src={videoURL}
                      controls
                      controlsList="nodownload"
                      style={{
                        width: '100%',
                        borderRadius: '12px',
                        marginBottom: '16px',
                        background: '#000'
                      }}
                    />
                  </div>
                )}
                
                <div style={{ marginBottom: '16px' }}>
                  <p style={{ 
                    color: '#9ca3af', 
                    fontSize: '13px', 
                    textAlign: 'center',
                    marginBottom: '12px'
                  }}>
                    💡 Listen to your recording. Not clear? Click Re-record to try again.
                  </p>
                  <div style={{ 
                    display: 'flex',
                    gap: '12px',
                    justifyContent: 'center'
                  }}>
                    <Button 
                      variant="secondary" 
                      onClick={() => {
                        setVideoURL(null)
                        setRecordedChunks([])
                        setRecordingTime(0)
                      }}
                    >
                      🔄 Re-record Answer
                    </Button>
                    <Button variant="success">
                      ✓ Save & Continue
                    </Button>
                  </div>
                </div>
              </div>
            )}
            
            <style>{`
              @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
              }
            `}</style>
          </div>

          {/* Navigation */}
          <div style={{ 
            display: 'flex',
            justifyContent: 'space-between',
            gap: '12px'
          }}>
            <Button 
              variant="secondary"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
            >
              ← Previous
            </Button>
            
            {isLastQuestion ? (
              <Button 
                variant="success"
                onClick={() => navigate(`/learning-path/${pathId}`)}
              >
                ✓ Complete Interview
              </Button>
            ) : (
              <Button 
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
              >
                Next Question →
              </Button>
            )}
          </div>
        </Card>

        {/* Preparation Tips */}
        {currentQuestion === 0 && (
          <Card style={{ marginTop: '20px' }}>
            <h3 style={{ 
              fontSize: '20px',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '16px'
            }}>
              🎯 Preparation Tips
            </h3>
            <ul style={{ 
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {interview.preparation_tips.map((tip, idx) => (
                <li key={idx} style={{ 
                  padding: '10px 0',
                  color: '#374151',
                  fontSize: '15px',
                  borderBottom: idx < interview.preparation_tips.length - 1 ? '1px solid #e5e7eb' : 'none'
                }}>
                  ✓ {tip}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </div>
  )
}

export default AIInterview
