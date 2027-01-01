import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const QUICK_PROMPTS = [
  'Who is Joyson Pinto?',
  'Featured project',
  'Technical skills',
  'Work experience',
  'Security & DevOps',
  'Education & degree',
  'Achievements',
  'Contact information'
]

function playRadioCue(type = 'static') {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return

  try {
    const context = new AudioContext()
    const gain = context.createGain()
    gain.connect(context.destination)

    if (type === 'click') {
      const oscillator = context.createOscillator()
      oscillator.type = 'square'
      oscillator.frequency.value = 900
      gain.gain.setValueAtTime(0.08, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.07)
      oscillator.connect(gain)
      oscillator.start()
      oscillator.stop(context.currentTime + 0.07)
      oscillator.onended = () => context.close()
      return
    }

    const duration = 0.18
    const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate)
    const noise = buffer.getChannelData(0)
    for (let i = 0; i < noise.length; i += 1) noise[i] = Math.random() * 2 - 1

    const source = context.createBufferSource()
    const filter = context.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1450
    filter.Q.value = 0.8
    gain.gain.setValueAtTime(0.001, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration)
    source.buffer = buffer
    source.connect(filter)
    filter.connect(gain)
    source.start()
    source.onended = () => context.close()
  } catch {
    // Audio cues are decorative; speech should still work if Web Audio is blocked.
  }
}

// -----------------------------------------------------------------------
// Pretrained knowledge base — sourced from Joyson Pinto's resume.
// Each entry: id, an array of trigger keywords/phrases, the section to
// scroll to (or null), and the spoken/displayed reply.
// Matching picks the entry whose matched keyword is the longest/most
// specific, so "spring boot" beats a generic "skill" match, etc.
// -----------------------------------------------------------------------
const KNOWLEDGE_BASE = [
  {
    id: 'about',
    keywords: ['who is joyson', 'who are you', 'about joyson', 'about you', 'who', 'introduce'],
    section: 'hero',
    reply:
      "Joyson Pinto is a Full Stack Engineer based in Bangalore, India, with experience in software development, test automation, security assessment, and DevOps. He builds applications, automates testing workflows, identifies and remediates vulnerabilities, and manages cloud infrastructure."
  },
  {
    id: 'current-role',
    keywords: ['current job', 'current role', 'where does he work', 'current company', 'teslon', 'present job'],
    section: 'experience',
    reply:
      "Since February 2026, Joyson has been a Full Stack Engineer at Teslon Technologies Private Limited in Electronic City, Bangalore. Previously, from June 2025 to January 2026, he worked there as a Software Developer."
  },
  {
    id: 'experience',
    keywords: ['experience', 'work history', 'career', 'job history', 'employment'],
    section: 'experience',
    reply:
      "Joyson is a Full Stack Engineer at Teslon Technologies Private Limited since February 2026, handling test automation, VAPT, load testing, CI/CD, cloud infrastructure, and AI automation. From June 2025 to January 2026 he was a Software Developer at Teslon, and from August to December 2022 he was a Software Engineer Intern at Ekathva Innovations Pvt. Ltd. in Shimoga, Karnataka."
  },
  {
    id: 'internship',
    keywords: ['intern', 'ekathva', 'first job'],
    section: 'experience',
    reply:
      "Joyson was a Software Engineer Intern at Ekathva Innovations Pvt. Ltd. in Shimoga, Karnataka from August to December 2022. He developed a Student Result Management System using Java, JSP, JDBC, MySQL, and AWS, improved system performance by optimizing database queries, and followed Agile practices."
  },
  {
    id: 'healthcare',
    keywords: ['healthcare', 'hospital', 'patient'],
    section: 'experience',
    reply:
      "As a Software Developer at Teslon Technologies Private Limited, Joyson optimized Node.js, Express.js, and MongoDB REST APIs, built features and a responsive UI in Vue 3 for hospital administration workflows, and designed database schemas and indexing strategies to speed up patient data retrieval."
  },
  {
    id: 'ai-llm',
    keywords: ['llm', 'ai agent', 'mcp', 'model context protocol', 'ai-assisted', 'cursor', 'antigravity', 'ai tools', 'artificial intelligence'],
    section: 'experience',
    reply:
      "Joyson works with LLMs, Model Context Protocol (MCP) servers, Cursor, Antigravity, and AI-assisted coding to accelerate automation script development by over 50 percent. He also built a personal AI agent to automate repetitive tasks and reduce manual effort."
  },
  {
    id: 'testing',
    keywords: ['test automation', 'testing', 'playwright', 'webdriverio', 'appium', 'artillery', 'load testing', 'postman', 'qa', 'quality assurance'],
    section: 'skills',
    reply:
      "Joyson automates web and mobile testing using Playwright, WebdriverIO, and Appium, increasing test coverage by 40 percent and reducing manual testing by 60 percent. He also uses Postman and load-tested applications with Artillery, validating stability under a 30 percent increase in concurrent users."
  },
  {
    id: 'security',
    keywords: ['security', 'vapt', 'burp suite', 'vulnerability', 'penetration'],
    section: 'skills',
    reply:
      "Joyson independently performed VAPT on web applications and APIs using Burp Suite Professional and other security tools, and identified and remediated security vulnerabilities in application code, dependencies, and server configurations."
  },
  {
    id: 'devops',
    keywords: ['devops', 'cloud', 'aws', 'oci', 'oracle cloud', 'docker', 'jenkins', 'ci/cd', 'nginx', 'ubuntu', 'linux', 'grafana', 'ssl'],
    section: 'skills',
    reply:
      "Joyson built Jenkins and Docker CI/CD pipelines with automated tests as quality gates, and managed company servers and infrastructure across AWS and Oracle Cloud (OCI), including Ubuntu Linux, Nginx, SSL/TLS, and Grafana monitoring."
  },
  {
    id: 'projects',
    keywords: ['project', 'portfolio', 'repo', 'built', 'ecommerce', 'e-commerce', 'microservices'],
    section: 'projects',
    reply:
      "Joyson's featured project is an E-Commerce Microservices Platform built with Java 21, Spring Boot 3, Kafka, Docker, and OCI. It uses Spring Cloud Gateway, Eureka, per-service MongoDB databases, BCrypt and JWT gateway security, load-balanced RestTemplate calls, Jenkins automated builds, and Docker Compose deployment on an Oracle Cloud VM."
  },
  {
    id: 'skills',
    keywords: ['skill', 'stack', 'language', 'tech', 'technologies', 'tools'],
    section: 'skills',
    reply:
      "Joyson's technical skills include Frontend: JavaScript, Vue 3; Backend: Java, Spring Boot, REST APIs; Testing: Playwright, WebdriverIO, Appium, Artillery, Postman; Security: VAPT, Burp Suite Professional, Vulnerability Remediation; DevOps and Cloud: AWS, Oracle Cloud (OCI), Docker, Jenkins, CI/CD, Nginx, Ubuntu Linux, Grafana; Databases: MongoDB, MySQL; and AI Tools: Model Context Protocol (MCP), Cursor, Antigravity."
  },
  {
    id: 'education',
    keywords: ['education', 'college', 'degree', 'university', 'study', 'diploma', 'cgpa'],
    section: 'education',
    reply:
      "Joyson holds a B.E. in Information Science and Engineering from Jawaharlal Nehru New College of Engineering (VTU), Shimoga, Karnataka, with a CGPA of 7.5 out of 10 (November 2020 to June 2023), and a Diploma in Computer Science from M.E.S.R.N. Shetty Polytechnic, Sirsi, Karnataka (August 2017 to September 2020)."
  },
  {
    id: 'achievements',
    keywords: ['achievement', 'leetcode', 'coding ninjas', 'award', 'problems'],
    section: 'achievements',
    reply:
      "Joyson has solved 500 plus problems on LeetCode at leetcode.com/u/Joysonpinto and 200 plus problems on Coding Ninjas."
  },
  {
    id: 'contact',
    keywords: ['contact', 'hire', 'email', 'reach', 'phone', 'number', 'linkedin', 'github', 'connect', 'website'],
    section: 'contact',
    reply:
      "You can reach Joyson in Bangalore, India at +91 9148617356 or joysonpinto77@gmail.com. His profiles are linkedin.com/in/joyson-pinto, github.com/joyson-git, and joyson.pinto77.workers.dev."
  },
  {
    id: 'resume',
    keywords: ['resume', 'cv', 'download resume', 'curriculum vitae', 'pdf'],
    section: null,
    reply:
      "You can open Joyson's resume PDF from the Google Drive folder via the top navigation bar, the hero section, or by pressing Command K on your keyboard."
  },
  {
    id: 'location',
    keywords: ['location', 'where is he based', 'based in', 'city', 'bangalore'],
    section: 'hero',
    reply: "Joyson is based in Bangalore, India."
  }
]

function matchQuery(query) {
  const q = query.toLowerCase()
  let best = null
  let bestLen = 0
  for(const entry of KNOWLEDGE_BASE) {
    for(const kw of entry.keywords) {
      if(q.includes(kw) && kw.length > bestLen) {
        best = entry
        bestLen = kw.length
      }
    }
  }
  return best
}

export default function AIVoiceAgent() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [inputText, setInputText] = useState('')
  const [isInvalid, setIsInvalid] = useState(false)
  const [agentResponse, setAgentResponse] = useState(
    'Welcome to the Newsroom Assistant. Ask me about Joyson\u2019s work, skills, projects, or experience.'
  )
  const recognitionRef = useRef(null)
  const speakTimerRef = useRef(null)

  const handleTextSubmit = (e) => {
    e.preventDefault()
    if(!inputText.trim()) return
    setTranscript(inputText)
    handleUserQuery(inputText)
    setInputText('')
  }

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if(SpeechRecognition) {
      const rec = new SpeechRecognition()
      rec.continuous = false
      rec.interimResults = false
      rec.lang = 'en-US'

      rec.onresult = (event) => {
        const text = event.results[0][0].transcript
        setTranscript(text)
        setIsListening(false)
        handleUserQuery(text)
      }

      rec.onerror = () => setIsListening(false)
      rec.onend = () => setIsListening(false)

      recognitionRef.current = rec
    }
  }, [])

  const speakText = (text, onEndCallback) => {
    if(!('speechSynthesis' in window)) {
      if(onEndCallback) onEndCallback()
      return
    }

    clearTimeout(speakTimerRef.current)
    window.speechSynthesis.cancel()
    playRadioCue()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.88
    utterance.pitch = 0.78
    utterance.volume = 0.92

    const voices = window.speechSynthesis.getVoices()
    const preferredVoice = voices.find(
      (v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha'))
    )
    if(preferredVoice) utterance.voice = preferredVoice

    utterance.onstart = () => {
      setIsSpeaking(true)
      setIsPaused(false)
    }
    utterance.onend = () => {
      setIsSpeaking(false)
      setIsPaused(false)
      playRadioCue('click')
      if(onEndCallback) onEndCallback()
    }
    utterance.onerror = () => {
      setIsSpeaking(false)
      setIsPaused(false)
      if(onEndCallback) onEndCallback()
    }

    speakTimerRef.current = setTimeout(() => {
      window.speechSynthesis.speak(utterance)
    }, 120)
  }

  const togglePauseSpeech = () => {
    if(!('speechSynthesis' in window)) return
    if(window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause()
      setIsPaused(true)
    } else if(window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
    }
  }

  const stopSpeech = () => {
    if(!('speechSynthesis' in window)) return
    clearTimeout(speakTimerRef.current)
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
    setIsPaused(false)
  }

  const handleUserQuery = (query) => {
    const raw = (query || '').trim()
    if(!raw || !raw.replace(/[^a-zA-Z0-9]/g, '').length) {
      const reply = "I didn't catch a question there. Try asking something like \"Who is Joyson Pinto?\" or tap one of the quick questions below."
      setIsInvalid(true)
      setAgentResponse(reply)
      speakText(reply)
      return
    }

    const match = matchQuery(raw)

    if(!match) {
      const reply = `That's outside what I know about Joyson — I can answer questions about his experience, projects, skills, education, achievements, or contact info. Try rephrasing or tap a quick question below.`
      setIsInvalid(true)
      setAgentResponse(reply)
      speakText(reply)
      return
    }

    setIsInvalid(false)
    setAgentResponse(match.reply)
    speakText(match.reply, () => {
      if(match.section) {
        const el = document.getElementById(match.section)
        if(el) el.scrollIntoView({ behavior: 'smooth' })
      }
    })
  }

  const startVoiceInput = () => {
    if(recognitionRef.current) {
      try {
        setIsListening(true)
        setTranscript('')
        recognitionRef.current.start()
      } catch {
        setIsListening(false)
      }
    } else {
      setAgentResponse('Speech recognition is not supported in this browser. Try clicking the quick prompts below!')
    }
  }

  const toggleAgent = () => {
    const nextState = !isOpen
    setIsOpen(nextState)
    if(nextState) {
      speakText('Welcome to the Newsroom Assistant. What would you like to know about Joyson?')
    } else {
      clearTimeout(speakTimerRef.current)
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      setIsPaused(false)
    }
  }

  return (
    <motion.div
      className="ai-voice-widget"
      drag
      dragMomentum={false}
      dragElastic={0.08}
      whileDrag={{ scale: 1.08 }}
    >
      <button className="ai-voice-orb-btn" onClick={toggleAgent} title="Open Newsroom Assistant (drag to move)">
        <span className="ai-voice-pulse" />
        <div className="ai-voice-orb-icon">
          {isSpeaking ? (
            <div className="ai-voice-wave">
              <span /><span /><span />
            </div>
          ) : (
            <span className="ai-voice-press-icon" aria-hidden="true">NEWS<br />WIRE</span>
          )}
        </div>
        <span className="ai-voice-orb-badge mono">ASK THE NEWSROOM</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="ai-voice-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="ai-voice-card-header">
              <div className="ai-voice-header-left">
                <span className={`ai-voice-status-dot ${isSpeaking ? 'ai-voice-status-dot--speaking' : isListening ? 'ai-voice-status-dot--listening' : ''}`} />
                <div className="ai-voice-header-text">
                  <div className="ai-voice-title font-mono">NEWSROOM ASSISTANT</div>
                  <div className="ai-voice-subtitle font-mono">LIVE WIRE · EDITION 2026</div>
                </div>
              </div>
              <button
                type="button"
                className="ai-voice-close-btn"
                onClick={toggleAgent}
                title="Close Assistant"
                aria-label="Close Assistant"
              >
                ✕
              </button>
            </div>

            <div className="ai-voice-card-body">
              {/* Telemetry / Audio Frequency Bar */}
              <div className="ai-voice-telemetry-row">
                <div className="ai-voice-telemetry-left">
                  <div className={`ai-voice-equalizer ${isSpeaking && !isPaused ? 'ai-voice-equalizer--active' : isListening ? 'ai-voice-equalizer--listening' : ''}`}>
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                  </div>
                  <span className="ai-voice-status-label font-mono">
                    {isListening
                      ? 'RECORDING DISPATCH...'
                      : isSpeaking && !isPaused
                      ? 'TRANSMITTING VOICE...'
                      : isPaused
                      ? 'AUDIO PAUSED'
                      : 'WIRE READY · STANDBY'}
                  </span>
                </div>

                {(isSpeaking || isPaused) && (
                  <div className="ai-voice-audio-controls">
                    <button
                      type="button"
                      className="ai-voice-ctrl-btn font-mono"
                      onClick={togglePauseSpeech}
                      title={isPaused ? 'Resume speaking' : 'Pause speaking'}
                    >
                      {isPaused ? '▶ RESUME' : '⏸ PAUSE'}
                    </button>
                    <button
                      type="button"
                      className="ai-voice-ctrl-btn font-mono"
                      onClick={stopSpeech}
                      title="Stop speaking"
                    >
                      ⏹ STOP
                    </button>
                  </div>
                )}
              </div>

              {/* Response Dispatch Box */}
              <div className={`ai-voice-response-box ${isInvalid ? 'ai-voice-response-box--invalid' : ''}`}>
                <div className="ai-voice-dispatch-top font-mono">
                  <span>DISPATCH TAPE · WIRE #1890</span>
                  <span className="ai-voice-badge">OFFICIAL WIRE</span>
                </div>

                {transcript && (
                  <div className="ai-voice-query-pill font-mono">
                    <span className="ai-voice-query-label">YOU:</span>
                    <span className="ai-voice-query-val">"{transcript}"</span>
                  </div>
                )}

                <div className="ai-voice-text-content">
                  <p className="ai-voice-text">{agentResponse}</p>
                </div>

                {isInvalid && (
                  <div className="ai-voice-invalid-stamp font-mono">
                    ⚠ ARCHIVE MISS · TOPIC NOT FOUND IN CURRENT CHRONICLE
                  </div>
                )}
              </div>

              {/* Input Form Row */}
              <form className="ai-voice-input-row" onSubmit={handleTextSubmit}>
                <input
                  type="text"
                  className="ai-voice-text-input font-mono"
                  placeholder="Ask skills, background, projects..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <button
                  type="button"
                  className={`ai-voice-mic-btn font-mono ${isListening ? 'ai-voice-mic-btn--active' : ''}`}
                  onClick={startVoiceInput}
                  title="Voice Input"
                >
                  <span className="ai-voice-mic-dot" />
                  <span>{isListening ? 'REC' : 'VOICE'}</span>
                </button>
                <button
                  type="submit"
                  className={`ai-voice-send-btn font-mono ${inputText.trim() ? 'ai-voice-send-btn--active' : ''}`}
                  title="Send Question"
                  disabled={!inputText.trim()}
                >
                  ➔
                </button>
              </form>

              {/* Frequent Shortcuts */}
              <div className="ai-voice-prompts">
                <div className="ai-voice-prompts-label font-mono">
                  <span>SUGGESTED DISPATCH INQUIRIES</span>
                  <span style={{ opacity: 0.6 }}>TAP TO ASK</span>
                </div>
                <div className="ai-voice-chips">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="ai-voice-chip font-mono"
                      onClick={() => handleUserQuery(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}