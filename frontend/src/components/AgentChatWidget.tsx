import { useState, useRef, useEffect } from 'react'
import {
  PaperPlaneRight,
  X,
  ArrowSquareOut,
  MapPin,
  Sparkle,
  ArrowsOutSimple,
  ArrowsClockwise
} from '@phosphor-icons/react'
import { API_BASE_URL } from '../api/client'
import agent from '/agent.png'
import agentHappy from '/agent-happy.png'
import './AgentChatWidget.css'

export type ResultItem = {
  id?: string
  resume?: string
  num_marche?: string
  axe?: string
  montant?: number
  titulaire?: string
  avancement_physique?: number
  avancement_financier?: number
  avancement_temporel?: number
  est_en_retard?: boolean
  date_fin?: string
  etat?: string
  nom?: string
  region?: string
  marche?: any
  [key: string]: any
}

type Message = {
  id: string
  role: 'user' | 'agent'
  content: string
  timestamp: Date
  items?: ResultItem[]
}

const DEFAULT_CHIPS = [
  'Quels marchés sont en retard ?',
  'Budget total',
  'Marchés sur la RN 7',
  'État des bacs',
  'Statistiques globales'
]

type AgentChatWidgetProps = {
  variant?: 'floating' | 'page'
}

export function AgentChatWidget({ variant = 'floating' }: AgentChatWidgetProps) {
  const isPage = variant === 'page'
  const [isOpen, setIsOpen] = useState(isPage)
  const [isBlinking, setIsBlinking] = useState(false)

  // Position mémorisée du bouton flottant déplaçable (FAB)
  const [fabPosition, setFabPosition] = useState<{ x: number; y: number } | null>(() => {
    try {
      const saved = localStorage.getItem('elalana_fab_pos')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
          return parsed
        }
      }
    } catch {
      // Ignorer si localStorage non disponible
    }
    return null
  })

  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef<{
    startX: number
    startY: number
    initialFabX: number
    initialFabY: number
    hasMoved: boolean
  }>({
    startX: 0,
    startY: 0,
    initialFabX: 0,
    initialFabY: 0,
    hasMoved: false
  })
  const fabButtonRef = useRef<HTMLButtonElement>(null)

  // Recalage de la position en cas de redimensionnement de l'écran
  useEffect(() => {
    const handleResize = () => {
      setFabPosition((pos) => {
        if (!pos) return null
        const btnWidth = 110
        const btnHeight = 110
        const maxX = Math.max(8, window.innerWidth - btnWidth - 8)
        const maxY = Math.max(8, window.innerHeight - btnHeight - 8)
        if (pos.x > maxX || pos.y > maxY) {
          const clamped = {
            x: Math.min(pos.x, maxX),
            y: Math.min(pos.y, maxY)
          }
          try {
            localStorage.setItem('elalana_fab_pos', JSON.stringify(clamped))
          } catch {}
          return clamped
        }
        return pos
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Gestion du déplacement à la souris ou au touch
  const handleStartDrag = (clientX: number, clientY: number) => {
    if (!fabButtonRef.current) return
    const rect = fabButtonRef.current.getBoundingClientRect()
    dragRef.current = {
      startX: clientX,
      startY: clientY,
      initialFabX: rect.left,
      initialFabY: rect.top,
      hasMoved: false
    }

    const handleMove = (moveClientX: number, moveClientY: number) => {
      const deltaX = moveClientX - dragRef.current.startX
      const deltaY = moveClientY - dragRef.current.startY

      if (!dragRef.current.hasMoved && (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4)) {
        dragRef.current.hasMoved = true
        setIsDragging(true)
      }

      if (dragRef.current.hasMoved) {
        const btnWidth = rect.width || 110
        const btnHeight = rect.height || 110
        const maxX = window.innerWidth - btnWidth - 8
        const maxY = window.innerHeight - btnHeight - 8
        const newX = Math.min(Math.max(8, dragRef.current.initialFabX + deltaX), maxX)
        const newY = Math.min(Math.max(8, dragRef.current.initialFabY + deltaY), maxY)

        setFabPosition({ x: newX, y: newY })
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY)
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY)
      }
    }

    const handleEnd = () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleEnd)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleEnd)

      if (dragRef.current.hasMoved) {
        setIsDragging(false)
        setFabPosition((current) => {
          if (current) {
            try {
              localStorage.setItem('elalana_fab_pos', JSON.stringify(current))
            } catch {}
          }
          return current
        })
      } else {
        setIsOpen(true)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleEnd)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleEnd)
  }

  const handleOpenFullPage = () => {
    setIsOpen(false)
    window.location.hash = '#/agent'
  }

  const [sessionId, setSessionId] = useState(() => 'elalana_session_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now())
  const [chips, setChips] = useState<string[]>(DEFAULT_CHIPS)

  const handleResetConversation = () => {
    setSessionId('elalana_session_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now())
    setMessages([
      {
        id: Date.now().toString(),
        role: 'agent',
        content: 'Conversation réinitialisée. En quoi puis-je vous aider ?',
        timestamp: new Date()
      }
    ])
    setChips(DEFAULT_CHIPS)
  }
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'agent',
      content: 'Bonjour ! Je suis l\'assistant ELALANA. Je peux vous aider à suivre les chantiers, retards, budgets, axes routiers et bacs. Posez votre question ou cliquez sur une suggestion ci-dessous :',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Ajustement automatique de la hauteur du champ de saisie
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      const scrollHeight = textareaRef.current.scrollHeight
      const targetHeight = Math.min(Math.max(scrollHeight, 44), 160)
      textareaRef.current.style.height = `${targetHeight}px`
    }
  }, [inputValue])

  // Auto-scroll vers le bas quand un nouveau message arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // Animation de clignement des yeux
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true)
      setTimeout(() => setIsBlinking(false), 200)
    }, 4000)
    return () => clearInterval(blinkInterval)
  }, [])

  const handleSendMessage = async (overrideText?: string) => {
    const textToSend = (overrideText || inputValue).trim()
    if (!textToSend || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    if (!overrideText) {
      setInputValue('')
    }
    setIsLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/agents/query/`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: textToSend,
          session_id: sessionId
        })
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la communication avec l\'agent')
      }

      const data = await response.json()

      // Mettre à jour les suggestions contextuelles
      if (data.suggestions && Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setChips(data.suggestions)
      } else if (data.reponse?.suggestions && Array.isArray(data.reponse.suggestions) && data.reponse.suggestions.length > 0) {
        setChips(data.reponse.suggestions)
      }

      // Extraire les items de marché pour les cartes interactives
      const items: ResultItem[] | undefined = Array.isArray(data.reponse?.resultats)
        ? data.reponse.resultats
        : undefined

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: formatAgentSummary(data),
        timestamp: new Date(),
        items
      }

      setMessages(prev => [...prev, agentMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: 'Désolé, je n\'ai pas pu traiter votre demande. Veuillez réessayer.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const formatAgentSummary = (data: any): string => {
    if (data.erreur) {
      return `❌ Erreur : ${data.erreur}`
    }

    if (data.reponse?.message) {
      let text = data.reponse.message

      // Si c'est un résumé statistique ou budget global
      if (data.reponse.budget_total !== undefined && data.reponse.nombre_marches !== undefined) {
        text += `\n• Budget consolidé : ${data.reponse.budget_total.toLocaleString('fr-FR')} Ar`
        text += `\n• Nombre de marchés : ${data.reponse.nombre_marches}`
        if (data.reponse.budget_moyen) {
          text += `\n• Budget moyen par marché : ${Math.round(data.reponse.budget_moyen).toLocaleString('fr-FR')} Ar`
        }
      }

      if (data.reponse.total_marches !== undefined) {
        text += `\n• Total chantiers : ${data.reponse.total_marches}`
        if (data.reponse.marches_en_cours !== undefined) {
          text += `\n• En cours d'exécution : ${data.reponse.marches_en_cours}`
        }
      }

      // Si résultats sous forme d'objet dictionnaire (ex: budget par région ou par financement)
      if (data.reponse.resultats && typeof data.reponse.resultats === 'object' && !Array.isArray(data.reponse.resultats)) {
        text += '\n'
        Object.entries(data.reponse.resultats).forEach(([key, val]: [string, any]) => {
          if (typeof val === 'number') {
            text += `\n• ${key} : ${val.toLocaleString('fr-FR')} Ar`
          } else if (typeof val === 'object' && val !== null) {
            text += `\n• ${key} : ${val.total || 0} marché(s)`
          } else {
            text += `\n• ${key} : ${val}`
          }
        })
      }

      return text
    }

    return JSON.stringify(data.reponse || data, null, 2)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Bouton flottant (FAB) - déplaçable au clic ou au touch */}
      {!isPage && !isOpen && (
        <button
          ref={fabButtonRef}
          data-onboarding="agent-fab"
          className={`agent-fab ${isDragging ? 'agent-fab--dragging' : ''}`}
          style={
            fabPosition
              ? {
                  left: `${fabPosition.x}px`,
                  top: `${fabPosition.y}px`,
                  right: 'auto',
                  bottom: 'auto'
                }
              : undefined
          }
          onMouseDown={(e) => {
            if (e.button === 0) {
              e.preventDefault()
              handleStartDrag(e.clientX, e.clientY)
            }
          }}
          onTouchStart={(e) => {
            if (e.touches.length > 0) {
              handleStartDrag(e.touches[0].clientX, e.touches[0].clientY)
            }
          }}
          aria-label="Ouvrir l'assistant IA"
          title="Glisser pour déplacer / Cliquer pour ouvrir"
        >
          <img
            src={isBlinking ? agent : agentHappy}
            alt="Agent ELALANA"
            className="agent-fab-image"
            draggable={false}
          />
        </button>
      )}

      {/* Fenêtre de chat */}
      {isOpen && (
        <div className={`agent-chat-window ${isPage ? 'agent-chat-window--page' : ''}`}>
          {/* Header */}
          <div className="agent-chat-header">
            <div className="agent-chat-header-info">
              <img src={isBlinking ? agent : agentHappy} alt="Agent" className="agent-chat-avatar" />
              <div>
                <div className="agent-chat-title">Agent ELALANA</div>
                <div className="agent-chat-status">Assistant Travaux Publics</div>
              </div>
            </div>
            {isPage ? (
              <div className="agent-chat-header-actions">
                <button
                  className="agent-chat-header-btn"
                  onClick={handleResetConversation}
                  aria-label="Nouvelle conversation"
                  title="Nouvelle conversation (réinitialiser)"
                >
                  <ArrowsClockwise size={18} weight="bold" />
                </button>
              </div>
            ) : (
              <div className="agent-chat-header-actions">
                <button
                  className="agent-chat-header-btn"
                  onClick={handleOpenFullPage}
                  aria-label="Ouvrir la page complète"
                  title="Ouvrir la page complète de l'assistant"
                >
                  <ArrowsOutSimple size={18} weight="bold" />
                </button>
                <button
                  className="agent-chat-close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Fermer"
                  title="Fermer"
                >
                  <X size={20} weight="bold" />
                </button>
              </div>
            )}
          </div>

          {/* Zone des messages */}
          <div className="agent-chat-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`agent-chat-message agent-chat-message--${message.role}`}
              >
                {message.role === 'agent' && (
                  <img src={isBlinking ? agent : agentHappy} alt="Agent" className="agent-message-avatar" />
                )}
                <div className="agent-message-bubble">
                  <div className="agent-message-content">
                    {message.content.split('\n').map((line, index) => (
                      <p key={index}>{line || '\u00A0'}</p>
                    ))}
                  </div>

                  {/* Cartes interactives pour chaque marché trouvé */}
                  {message.items && message.items.length > 0 && (
                    <div className="agent-cards-container">
                      {message.items.slice(0, 10).map((item, idx) => {
                        // Support structure imbriquée ou standard
                        const m = item.marche || item
                        const itemAxe = item.axe || m.axe
                        const itemTitulaire = item.titulaire || m.titulaire
                        const itemMontant = item.montant || m.montant
                        const itemId = m.id || item.id

                        return (
                          <div key={idx} className="agent-item-card">
                            <div className="agent-card-top">
                              <span className="agent-card-title">{m.resume || item.nom || `Élément #${idx + 1}`}</span>
                              {m.num_marche && (
                                <span className="agent-badge agent-badge--code">{m.num_marche}</span>
                              )}
                              {item.est_en_retard && (
                                <span className="agent-badge agent-badge--danger">En retard</span>
                              )}
                            </div>

                            <div className="agent-card-details">
                              {itemAxe && (
                                <div className="agent-card-meta">Axe : <strong>{itemAxe}</strong></div>
                              )}
                              {itemTitulaire && (
                                <div className="agent-card-meta">Titulaire : <strong>{itemTitulaire}</strong></div>
                              )}
                              {itemMontant && itemMontant > 0 && (
                                <div className="agent-card-meta">
                                  Budget : <strong>{Number(itemMontant).toLocaleString('fr-FR')} Ar</strong>
                                </div>
                              )}
                              {item.region && (
                                <div className="agent-card-meta">Région : <strong>{item.region}</strong></div>
                              )}
                              {item.propulsion && (
                                <div className="agent-card-meta">Propulsion : <strong>{item.propulsion}</strong></div>
                              )}
                              {item.etat && (
                                <div className="agent-card-meta">État : <strong>{item.etat}</strong></div>
                              )}
                            </div>

                            {/* Barre de progression si avancement physique renseigné */}
                            {item.avancement_physique !== undefined && (
                              <div className="agent-card-progress-wrapper">
                                <div className="agent-progress-header">
                                  <span>Avancement physique : {item.avancement_physique}%</span>
                                  {item.avancement_temporel !== undefined && (
                                    <span>Temps : {item.avancement_temporel}%</span>
                                  )}
                                </div>
                                <div className="agent-progress-track">
                                  <div
                                    className={`agent-progress-indicator ${item.est_en_retard ? 'agent-progress-indicator--danger' : ''}`}
                                    style={{ width: `${Math.min(Math.max(item.avancement_physique, 0), 100)}%` }}
                                  />
                                </div>
                              </div>
                            )}

                            {/* Boutons d'action : Fiche marché ou Parc bac & Carte */}
                            {itemId && (
                              <div className="agent-card-actions">
                                {item.type === 'bac' ? (
                                  <a
                                    href="#/bac"
                                    className="agent-btn agent-btn--link"
                                    title="Consulter le parc des bacs"
                                  >
                                    <ArrowSquareOut size={14} weight="bold" />
                                    <span>Parc des bacs</span>
                                  </a>
                                ) : (
                                  <a
                                    href={`#/travaux/detail/${itemId}`}
                                    className="agent-btn agent-btn--link"
                                    title="Consulter la fiche complète du marché"
                                  >
                                    <ArrowSquareOut size={14} weight="bold" />
                                    <span>Fiche marché</span>
                                  </a>
                                )}
                                <a
                                  href="#/cartographie"
                                  className="agent-btn agent-btn--map"
                                  title="Localiser sur la carte des routes"
                                >
                                  <MapPin size={14} weight="bold" />
                                  <span>Voir sur carte</span>
                                </a>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className="agent-message-time">
                    {message.timestamp.toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="agent-chat-message agent-chat-message--agent">
                <img src="/agent.png" alt="Agent" className="agent-message-avatar" />
                <div className="agent-message-bubble">
                  <div className="agent-message-loading">
                    <div className="agent-loading-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <span>Recherche dans la base des travaux...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions cliquables (Chips) */}
          {chips.length > 0 && (
            <div className="agent-chat-chips-container">
              <div className="agent-chips-header">
                <Sparkle size={13} weight="fill" />
                <span>Suggestions rapides</span>
              </div>
              <div className="agent-chat-chips">
                {chips.map((chip, idx) => (
                  <button
                    key={idx}
                    className="agent-chip"
                    onClick={() => handleSendMessage(chip)}
                    disabled={isLoading}
                    title={chip}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Zone de saisie */}
          <div className="agent-chat-input">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Posez votre question (Shift + Entrée pour nouvelle ligne)..."
              className="agent-chat-textarea"
              rows={1}
              disabled={isLoading}
            />
            <button
              className="agent-chat-send"
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading}
              aria-label="Envoyer"
            >
              <PaperPlaneRight size={18} weight="bold" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
