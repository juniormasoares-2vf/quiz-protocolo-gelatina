import { useState, useEffect, useMemo, useCallback, forwardRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Image paths
const LOGO = '/assets/logo_mounjaro.png'
const QUIZ_INTRO = '/assets/quiz_intro.png'
const GELATINA = '/assets/gelatina_mounjaro.jpg'
const FLOW_ANTES = '/assets/flow_antes.png'
const FLOW_GELATINA = '/assets/flow_gelatina.png'
const FLOW_QUEIMA = '/assets/flow_queima.png'
const FLOW_DEPOIS = '/assets/flow_depois.png'
const FAMOSA = '/assets/famosa_materia.png'
const SILHOUETTE = '/assets/body_silhouette_new.jpg'
const BODY_MEDIO = '/assets/body_medio.jpg'
const BODY_PLUSSIZE = '/assets/body_plussize.jpg'
const BODY_ACIMA = '/assets/body_acimadopeso.jpg'
const BODY_SOBREPESO = '/assets/body_sobrepeso.jpg'
const RESULTADO = '/assets/gelatina_resultado.png'
const ANTES_DEPOIS = '/assets/antes_depois.png'
const TRANSF_GIOVANNA = '/assets/transf_giovanna.png'
const TRANSF_SANDRA = '/assets/transf_sandra.png'
const TRANSF_CLAUDIA = '/assets/transf_claudia.png'
const TRANSF_EXTRA = '/assets/transf_extra.png'
const GARANTIA = '/assets/garantia_30dias.png'
const CALENDARIO = '/assets/mulher_gelatina_calendario.png'
const BEFORE_AFTER = '/assets/before_after_v2.png'
const PROTOCOLO_PRONTO = '/assets/protocolo_pronto.jpg'
const ANTES_DEPOIS_REAL = '/assets/antes_depois_realistic.png'

const CHECKOUT_URL = 'https://pay.kirvano.com/19684841-a5a6-4071-adc8-60c0d375ac8b'

const FAT_AREAS = ['Papada', 'Bracos', 'Barriga', 'Cintura', 'Gluteos', 'Coxas']
const ALL_AREAS = [...FAT_AREAS, 'Corpo Todo']
const AREA_EMOJIS = {
  Papada: '🙂', Bracos: '💪', Barriga: '🎯', Cintura: '👙',
  Gluteos: '🍑', Coxas: '🦵', 'Corpo Todo': '✨',
}

// Gradient text component
const GradientName = ({ children }) => (
  <span className="font-bold gradient-text">{children}</span>
)

// Layout wrapper for quiz steps
const StepLayout = forwardRef(({ title, subtitle, children, topContent }, ref) => (
  <div ref={ref} className="flex flex-col items-center gap-5 text-center py-3 w-full">
    {topContent}
    <div className="px-1 w-full">
      <h2 className="text-xl sm:text-2xl font-bold leading-tight tracking-tight" style={{ color: 'hsl(240, 10%, 4%)' }}>{title}</h2>
      {subtitle && <p className="text-sm sm:text-base mt-2 leading-relaxed" style={{ color: 'hsl(240, 4%, 46%)' }}>{subtitle}</p>}
    </div>
    <div className="w-full flex flex-col items-center gap-4">
      {children}
    </div>
  </div>
))
StepLayout.displayName = 'StepLayout'

// Continue button (purple gradient)
const ContinueBtn = ({ onClick, label = 'Continuar' }) => (
  <motion.button
    className="w-full max-w-[400px] text-white text-lg font-semibold py-4 px-6 rounded-xl cursor-pointer transition-all duration-200 mt-2"
    style={{
      background: 'linear-gradient(135deg, hsl(270, 91%, 65%), hsl(330, 82%, 60%))',
      boxShadow: '0 4px 15px hsla(270, 91%, 65%, 0.35), 0 2px 6px hsla(330, 82%, 60%, 0.2)',
    }}
    whileHover={{ scale: 1.02, boxShadow: '0 6px 20px hsla(270, 91%, 65%, 0.45), 0 3px 8px hsla(330, 82%, 60%, 0.3)' }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
  >{label}</motion.button>
)

// Green button
const GreenBtn = ({ onClick, label }) => (
  <motion.button
    className="w-full max-w-[400px] text-white text-lg font-semibold py-4 px-6 rounded-xl cursor-pointer transition-all duration-200 mt-2"
    style={{
      background: 'hsl(152, 60%, 40%)',
      boxShadow: '0 4px 15px hsla(152, 60%, 40%, 0.35), 0 2px 6px hsla(152, 60%, 40%, 0.2)',
    }}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
  >{label}</motion.button>
)

// Radio option
const RadioOption = ({ emoji, label, subtitle, onClick }) => (
  <motion.button
    className="w-full flex items-center gap-3 py-4 px-4 rounded-xl text-left transition-all duration-200 border cursor-pointer bg-white"
    style={{
      borderColor: 'hsl(240, 6%, 90%)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.03)',
    }}
    whileHover={{ borderColor: 'hsla(270, 91%, 65%, 0.4)', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
  >
    <span className="text-2xl shrink-0">{emoji}</span>
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-base" style={{ color: 'hsl(240, 10%, 4%)' }}>{label}</p>
      {subtitle && <p className="text-sm mt-0.5" style={{ color: 'hsl(240, 4%, 52%)' }}>{subtitle}</p>}
    </div>
    <div className="w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center" style={{ borderColor: 'hsla(240, 4%, 46%, 0.3)' }} />
  </motion.button>
)

// Checkbox option
const CheckOption = ({ emoji, label, selected, onClick }) => (
  <motion.button
    className="w-full flex items-center gap-3 py-4 px-4 rounded-xl text-left transition-all duration-200 border cursor-pointer"
    style={{
      borderColor: selected ? 'hsl(270, 91%, 65%)' : 'hsl(240, 6%, 90%)',
      background: selected ? 'hsla(270, 91%, 65%, 0.04)' : 'white',
      boxShadow: selected ? '0 0 0 1px hsla(270, 91%, 65%, 0.15), 0 2px 8px rgba(0,0,0,0.04)' : '0 1px 3px rgba(0,0,0,0.04)',
    }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
  >
    <span className="text-2xl shrink-0">{emoji}</span>
    <span className="flex-1 font-semibold text-base" style={{ color: 'hsl(240, 10%, 4%)' }}>{label}</span>
    <div className="w-5 h-5 rounded shrink-0 flex items-center justify-center transition-colors" style={{ borderWidth: '2px', borderStyle: 'solid', borderColor: selected ? 'hsl(270, 91%, 65%)' : 'hsla(240, 4%, 46%, 0.3)', background: selected ? 'hsl(270, 91%, 65%)' : 'transparent' }}>
      {selected && (
        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
  </motion.button>
)

// Grid checkbox option
const GridCheckOption = ({ emoji, label, selected, onClick }) => (
  <motion.button
    className="flex flex-col items-start gap-2 rounded-xl transition-all duration-200 border cursor-pointer"
    style={{
      padding: '16px',
      minHeight: '110px',
      borderColor: selected ? 'hsl(270, 91%, 65%)' : 'hsl(240, 6%, 90%)',
      background: selected ? 'hsla(270, 91%, 65%, 0.04)' : 'white',
      boxShadow: selected ? '0 0 0 1px hsla(270, 91%, 65%, 0.15), 0 2px 8px rgba(0,0,0,0.04)' : '0 1px 3px rgba(0,0,0,0.04)',
    }}
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
      <span style={{ fontSize: '28px', lineHeight: 1 }}>{emoji}</span>
      <div style={{ width: '20px', height: '20px', borderRadius: '4px', border: `2px solid ${selected ? 'hsl(270, 91%, 65%)' : 'hsla(240, 4%, 46%, 0.3)'}`, background: selected ? 'hsl(270, 91%, 65%)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', flexShrink: 0 }}>
        {selected && (
          <svg style={{ width: '12px', height: '12px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
    </div>
    <span style={{ fontWeight: 600, fontSize: '14px', color: 'hsl(240, 10%, 4%)', textAlign: 'left', marginTop: '4px' }}>{label}</span>
  </motion.button>
)

// Number selector
const NumberSelector = ({ value, onChange, min, max, unit }) => (
  <div className="flex flex-col items-center gap-6 w-full py-8">
    <div className="flex items-baseline gap-1">
      <span className="text-6xl font-bold" style={{ color: 'hsl(270, 91%, 65%)' }}>{value}</span>
      <span className="text-2xl" style={{ color: 'hsl(240, 4%, 46%)' }}>{unit}</span>
    </div>
    <div className="flex items-center gap-3">
      {[{ label: '-5', delta: -5 }, { label: '−', delta: -1 }, { label: '+', delta: 1 }, { label: '+5', delta: 5 }].map(b => (
        <button
          key={b.label}
          className="w-14 h-14 rounded-full font-bold text-lg flex items-center justify-center cursor-pointer transition-all duration-150 active:scale-95"
          style={{
            color: 'hsl(270, 91%, 65%)',
            background: 'hsla(270, 91%, 65%, 0.08)',
            border: '1.5px solid hsla(270, 91%, 65%, 0.2)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
          onClick={() => onChange(Math.max(min, Math.min(max, value + b.delta)))}
        >{b.label}</button>
      ))}
    </div>
    <div className="flex justify-between w-full text-sm" style={{ color: 'hsl(240, 4%, 46%)' }}>
      <span>{min} {unit}</span>
      <span>{max} {unit}</span>
    </div>
  </div>
)

// Video step with timer
const VideoStep = ({ onComplete, videoId, lockText = '🔒 Assista para continuar…', btnLabel = 'Entendi, quero continuar! 😍', duration = 48 }) => {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setDone(true); return 100 }
        return p + 100 / (duration * 10)
      })
    }, 100)
    return () => clearInterval(interval)
  }, [playing, duration])

  return (
    <div className="flex flex-col items-center gap-5 text-center py-4 w-full max-w-sm sm:max-w-md mx-auto">
      <h2 className="text-lg sm:text-xl font-bold leading-tight px-2" style={{ color: 'hsl(240, 10%, 4%)' }}>
        Agora assista à explicação rápida de{' '}
        <span style={{ color: 'hsl(270, 91%, 65%)' }}>1 Minuto</span>{' '}
        <span style={{ color: 'hsl(330, 80%, 55%)' }}>e entenda por que esse método está chamando atenção</span> 👀
      </h2>
      <motion.p
        className="flex items-center gap-1.5 text-xs font-bold rounded-md px-3 py-1"
        style={{ background: 'linear-gradient(135deg, hsl(45, 90%, 50%), hsl(35, 95%, 55%))', color: 'hsl(30, 60%, 15%)' }}
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Clique no vídeo para Assistir <span className="text-base">⬇️</span>
      </motion.p>
      <div
        className="w-full max-w-[272px] mx-auto rounded-2xl overflow-hidden border-2 shadow-xl relative cursor-pointer"
        style={{ borderColor: 'hsla(270, 91%, 65%, 0.2)', aspectRatio: '9/16', background: '#000' }}
        onClick={() => !playing && setPlaying(true)}
      >
        <div
          dangerouslySetInnerHTML={{
            __html: `<div style="margin:0 auto;width:100%;max-width:400px"><div style="position:relative;padding:177.5% 0 0 0"><iframe frameborder="0" allowfullscreen src="about:blank" style="position:absolute;top:0;left:0;width:100%;height:100%" referrerpolicy="origin" onload="this.onload=null,this.src='https://scripts.converteai.net/77523c7b-c31c-4d97-b00f-a3ae8b422951/players/${videoId}/v4/embed.html'+(location.search||'?')+'&vl='+encodeURIComponent(location.href)"></iframe></div></div>`
          }}
        />
      </div>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="button" initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.4, type: 'spring' }} className="w-full flex justify-center">
            <motion.button
              className="w-full max-w-[400px] text-white text-lg font-semibold py-3.5 px-6 rounded-xl shadow-lg cursor-pointer"
              style={{ background: 'linear-gradient(135deg, hsl(270, 91%, 65%), hsl(330, 82%, 60%))' }}
              whileTap={{ scale: 0.98 }}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              onClick={onComplete}
            >{btnLabel}</motion.button>
          </motion.div>
        ) : (
          <motion.div key="progress" className="w-full max-w-[272px] mx-auto bg-white/80 backdrop-blur-sm rounded-xl px-4 py-3 border shadow-sm" style={{ borderColor: 'hsl(240, 6%, 90%)' }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold" style={{ color: 'hsl(240, 4%, 46%)' }}>{lockText}</p>
              <span className="text-xs font-bold" style={{ color: 'hsl(270, 91%, 65%)' }}>{Math.min(100, Math.round(progress))}%</span>
            </div>
            <div className="relative w-full h-2 rounded-full overflow-hidden" style={{ background: 'hsl(240, 5%, 92%)' }}>
              <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, hsl(270, 91%, 65%), hsl(330, 82%, 60%))', width: `${progress}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Loading step with circular progress
const LoadingStep = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const steps = [
    { label: 'Analisando suas respostas', threshold: 25 },
    { label: 'Calculando seu déficit calórico', threshold: 50 },
    { label: 'Selecionando ingredientes ideais', threshold: 75 },
    { label: 'Verificação concluída!', threshold: 95 },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => p >= 100 ? (clearInterval(interval), 100) : p + 1.67)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(onComplete, 400)
      return () => clearTimeout(t)
    }
  }, [progress, onComplete])

  const completed = steps.filter(s => progress >= s.threshold).length
  const circumference = 251.3
  const offset = circumference - (circumference * Math.min(progress, 100)) / 100

  return (
    <div className="flex flex-col items-center justify-center gap-8 py-16 text-center min-h-[60vh] px-6">
      <motion.div className="relative w-24 h-24" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="40" fill="none" stroke="hsl(240, 5%, 92%)" strokeWidth="5" opacity="0.3" />
          <motion.circle cx="48" cy="48" r="40" fill="none" stroke="url(#finGrad)" strokeWidth="5" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
          <defs>
            <linearGradient id="finGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(270, 91%, 65%)" />
              <stop offset="50%" stopColor="hsl(300, 85%, 60%)" />
              <stop offset="100%" stopColor="hsl(330, 82%, 60%)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold" style={{ color: 'hsl(240, 10%, 4%)' }}>{Math.min(100, Math.round(progress))}%</span>
        </div>
      </motion.div>
      <div className="flex flex-col items-center gap-3">
        <motion.p className="text-lg font-bold" style={{ color: 'hsl(240, 10%, 4%)' }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          Verificando seus dados…
        </motion.p>
        <div className="flex flex-col gap-2 mt-2">
          {steps.map((s, i) => (
            <motion.div key={i} className="flex items-center gap-2 text-sm" initial={{ opacity: 0, x: -10 }} animate={{ opacity: i < completed ? 1 : 0.3, x: 0 }} transition={{ duration: 0.3, delay: 0.3 + 0.15 * i }}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${i < completed ? 'text-white' : 'text-[hsl(240,4%,46%)]'}`}
                style={i < completed ? { background: 'hsl(150, 60%, 42%)' } : { background: 'hsl(240, 5%, 92%)' }}>
                {i < completed ? '✓' : i + 1}
              </span>
              <span className={i < completed ? 'font-medium' : ''} style={{ color: i < completed ? 'hsl(240, 10%, 4%)' : 'hsl(240, 4%, 46%)' }}>{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Analysis loading step
const AnalysisStep = ({ onComplete }) => {
  const steps = [
    { icon: '🔍', label: 'Analisando suas respostas...', color: 'hsl(270, 91%, 65%)' },
    { icon: '⚡', label: 'Calculando seu metabolismo basal...', color: 'hsl(300, 70%, 55%)' },
    { icon: '🧬', label: 'Verificando compatibilidade hormonal...', color: 'hsl(330, 82%, 60%)' },
    { icon: '📊', label: 'Avaliando seu perfil corporal...', color: 'hsl(270, 91%, 65%)' },
    { icon: '🔬', label: 'Processando dados de saúde...', color: 'hsl(300, 70%, 55%)' },
    { icon: '✅', label: 'Análise concluída com sucesso!', color: 'hsl(142, 71%, 45%)' },
  ]
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const stepInterval = setInterval(() => setCurrentStep(s => s >= steps.length - 1 ? s : s + 1), 900)
    const progressInterval = setInterval(() => setProgress(p => p >= 100 ? 100 : p + 100 / 55), 100)
    const timeout = setTimeout(onComplete, 5500)
    return () => { clearInterval(stepInterval); clearInterval(progressInterval); clearTimeout(timeout) }
  }, [onComplete])

  return (
    <div className="flex flex-col items-center justify-center gap-6 text-center py-8 w-full max-w-sm mx-auto">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(240, 5%, 92%)" strokeWidth="6" />
          <motion.circle cx="50" cy="50" r="42" fill="none" stroke="url(#pg)" strokeWidth="6" strokeLinecap="round" strokeDasharray={264} strokeDashoffset={264 - (264 * progress) / 100} style={{ transition: 'stroke-dashoffset 0.1s linear' }} />
          <defs>
            <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(270, 91%, 65%)" />
              <stop offset="100%" stopColor="hsl(330, 82%, 60%)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold" style={{ color: 'hsl(270, 91%, 65%)' }}>{Math.min(100, Math.round(progress))}%</span>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={currentStep} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="flex items-center gap-2">
          <span className="text-2xl">{steps[currentStep].icon}</span>
          <p className="text-base font-semibold" style={{ color: 'hsl(240, 10%, 4%)' }}>{steps[currentStep].label}</p>
        </motion.div>
      </AnimatePresence>
      <div className="flex gap-2">
        {steps.map((s, i) => (
          <motion.div key={i} className="w-2 h-2 rounded-full" style={{ background: i <= currentStep ? s.color : 'hsl(240, 5%, 92%)' }} animate={i === currentStep ? { scale: [1, 1.4, 1] } : {}} transition={{ duration: 0.6, repeat: Infinity }} />
        ))}
      </div>
      <p className="text-xs" style={{ color: 'hsl(240, 4%, 46%)' }}>Aguarde um momento...</p>
    </div>
  )
}

// Final loading step
const FinalLoadingStep = ({ onComplete }) => {
  const items = [
    { icon: '🔍', label: 'Perfil metabólico analisado', delay: 1200 },
    { icon: '⚖️', label: 'Meta de peso calculada', delay: 2800 },
    { icon: '🧬', label: 'Compatibilidade verificada', delay: 4200 },
    { icon: '📋', label: 'Protocolo de 30 dias montado', delay: 5800 },
    { icon: '🎁', label: 'Bônus exclusivos selecionados', delay: 7200 },
    { icon: '✅', label: 'Oferta especial preparada', delay: 8600 },
  ]
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState([])
  const [allDone, setAllDone] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => setProgress(p => p >= 100 ? 100 : p + 1), 100)
    items.forEach((item, i) => { setTimeout(() => setVisible(v => [...v, i]), item.delay) })
    setTimeout(() => setAllDone(true), 9200)
    const timeout = setTimeout(onComplete, 10000)
    return () => { clearInterval(interval); clearTimeout(timeout) }
  }, [onComplete])

  return (
    <div className="flex flex-col items-center justify-center gap-5 text-center py-6 px-4">
      <motion.img src={PROTOCOLO_PRONTO} alt="Seu protocolo está pronto" className="w-[88%] max-w-sm" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }} />
      <div className="w-full max-w-xs flex flex-col gap-2.5">
        {items.map((item, i) => {
          const isVisible = visible.includes(i)
          return (
            <motion.div key={i} initial={{ opacity: 0.4, x: -10 }} animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0.4, x: -10 }} transition={{ duration: 0.4 }} className="flex items-center gap-3 text-left">
              <motion.span className="text-lg" animate={isVisible ? { scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.4 }}>{item.icon}</motion.span>
              <span className={`text-sm ${isVisible ? 'font-semibold' : ''}`} style={{ color: isVisible ? 'hsl(240, 10%, 4%)' : 'hsl(240, 4%, 46%)' }}>{item.label}</span>
            </motion.div>
          )
        })}
      </div>
      <div className="w-full max-w-xs">
        <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: 'hsl(240, 6%, 90%)' }}>
          <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, hsl(270, 91%, 65%), hsl(330, 82%, 60%), hsl(150, 60%, 42%))' }} initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.15, ease: 'linear' }} />
        </div>
      </div>
      {allDone && <motion.p initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-base font-bold" style={{ color: 'hsl(150, 60%, 42%)' }}>🎉 Tudo pronto! Carregando sua oferta...</motion.p>}
      {!allDone && <p className="text-sm" style={{ color: 'hsl(240, 4%, 46%)' }}>Aguarde enquanto finalizamos tudo para você...</p>}
    </div>
  )
}

// ==================== MAIN QUIZ COMPONENT ====================
export default function Quiz() {
  const [showQuiz, setShowQuiz] = useState(false)
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState({})
  const [name, setName] = useState('')
  const [weight, setWeight] = useState(75)
  const [height, setHeight] = useState(165)
  const [goalWeight, setGoalWeight] = useState(65)
  const [countdown, setCountdown] = useState(600)

  const progressPercent = Math.round((step / 31) * 100)

  useEffect(() => {
    if (step !== 31) return
    const interval = setInterval(() => setCountdown(c => c > 0 ? c - 1 : 0), 1000)
    return () => clearInterval(interval)
  }, [step])

  const userName = answers.name || name || 'Você'

  const bmi = useMemo(() => {
    const h = height / 100
    return (weight / (h * h)).toFixed(1)
  }, [weight, height])

  const bmiCategory = useMemo(() => {
    const b = parseFloat(bmi)
    return b < 18.5 ? 'Abaixo do peso' : b < 25 ? 'Peso normal' : b < 30 ? 'Sobrepeso' : 'Obesidade'
  }, [bmi])

  const selectSingle = useCallback((key, value) => {
    setAnswers(a => ({ ...a, [key]: value }))
    setTimeout(() => setStep(s => s + 1), 300)
  }, [])

  const selectMultiple = useCallback((key, value) => {
    setAnswers(a => {
      const current = Array.isArray(a[key]) ? a[key] : []
      if (key === 'fatAreas' && value === 'Corpo Todo') {
        const allSelected = FAT_AREAS.every(area => current.includes(area)) && current.includes('Corpo Todo')
        return { ...a, [key]: allSelected ? [] : [...FAT_AREAS, 'Corpo Todo'] }
      }
      const next = current.includes(value)
        ? current.filter(v => v !== value && v !== 'Corpo Todo')
        : [...current, value]
      return { ...a, [key]: next }
    })
  }, [])

  const next = () => setStep(s => s + 1)

  // ====== INTRO SCREEN ======
  if (!showQuiz) {
    return (
      <main className="min-h-screen" style={{ background: 'linear-gradient(180deg, #fff5f0 0%, #fff 8%, #fff 92%, #fff5f0 100%)' }}>
        <section className="min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 pt-6 pb-12">
          <div className="w-full max-w-sm sm:max-w-md flex flex-col items-center">
            <motion.img src={LOGO} alt="Mounjaro Gelatina" className="w-40 sm:w-52 h-auto mb-6" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} />
            <motion.img src={QUIZ_INTRO} alt="Gelatina Mounjaro" className="w-88 sm:w-[26rem] h-auto mb-6 relative z-10" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} whileHover={{ scale: 1.05 }} />
            <motion.p className="text-center mb-6 px-2" style={{ color: 'hsl(240, 4%, 46%)', fontSize: '1.03rem' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
              Descubra como ativar seu metabolismo e perder até{' '}
              <strong style={{ color: 'hsl(270, 91%, 65%)' }}>12kg em 30 dias</strong>{' '}
              com a <strong style={{ color: 'hsl(270, 91%, 65%)' }}>Gelatina Mounjaro</strong>!
            </motion.p>
            <motion.button
              className="text-white text-base font-bold py-4 px-6 rounded-xl w-full max-w-[400px] mb-6 cursor-pointer border border-white/20"
              style={{ background: 'linear-gradient(180deg, hsl(142, 65%, 38%), hsl(142, 70%, 28%))', boxShadow: '0 0 24px hsla(142, 71%, 35%, 0.5), inset 0 1px 0 hsla(0, 0%, 100%, 0.15), 0 6px 16px hsla(142, 71%, 20%, 0.4)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowQuiz(true)}
            >
              <span className="whitespace-nowrap">Quero saber se funciona para mim! 🔥</span>
            </motion.button>
            <motion.div className="flex items-center justify-center gap-4 text-sm" style={{ color: 'hsl(240, 4%, 46%)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.7 }}>
              <span>✓ 127.000+ mulheres</span>
              <span>•</span>
              <span>✓ 100% Natural</span>
            </motion.div>
          </div>
        </section>
      </main>
    )
  }

  // ====== QUIZ STEPS ======
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <StepLayout
            title="Vamos começar sua jornada! 🚀"
            subtitle="Responda algumas perguntas rápidas para personalizar seu plano."
            topContent={
              <div className="relative flex items-center justify-center">
                <motion.img src={GELATINA} alt="Gelatina Mounjaro" className="w-28 h-28 rounded-2xl object-cover" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }} />
              </div>
            }
          >
            <ContinueBtn onClick={next} label="Vamos lá! 💪" />
          </StepLayout>
        )

      case 2:
        return (
          <StepLayout title="Qual a sua idade?" subtitle="Selecione sua faixa etária.">
            <div className="flex flex-col gap-3 w-full">
              {['18 - 27 anos', '28 - 39 anos', '40 - 54 anos', '54+ anos'].map(age => (
                <RadioOption key={age} emoji={age.startsWith('18') ? '🌸' : age.startsWith('28') ? '💐' : age.startsWith('40') ? '🌺' : '🌷'} label={age} onClick={() => selectSingle('age', age)} />
              ))}
            </div>
          </StepLayout>
        )

      case 3: {
        const bodies = [
          { label: 'Médio', img: BODY_MEDIO },
          { label: 'Plus Size', img: BODY_PLUSSIZE },
          { label: 'Acima do peso', img: BODY_ACIMA },
          { label: 'Sobrepeso', img: BODY_SOBREPESO },
        ]
        return (
          <StepLayout title={<>Como você classifica <span style={{ color: 'hsl(270, 91%, 65%)' }}>o seu corpo?</span></>} subtitle="Selecione a opção que melhor te descreve">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%' }}>
              {bodies.map(b => {
                const selected = answers.bodyType === b.label
                return (
                  <motion.button
                    key={b.label}
                    className="relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
                    style={{
                      border: selected ? '3px solid hsl(270, 91%, 65%)' : '1px solid hsl(240, 6%, 90%)',
                      boxShadow: selected ? '0 0 20px hsla(270, 91%, 65%, 0.35)' : '0 1px 4px rgba(0,0,0,0.06)',
                    }}
                    whileTap={{ scale: 0.96 }}
                    whileHover={{ y: -2 }}
                    onClick={() => selectSingle('bodyType', b.label)}
                  >
                    <div className="relative">
                      <img src={b.img} alt={b.label} style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} loading="lazy" />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.05) 50%, transparent)' }} />
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ color: 'white', fontWeight: 700, fontSize: '14px', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>{b.label}</span>
                        <div style={{ width: '22px', height: '22px', borderRadius: '50%', border: `2px solid ${selected ? 'hsl(270,91%,65%)' : 'rgba(255,255,255,0.6)'}`, background: selected ? 'hsl(270,91%,65%)' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                          {selected && <svg style={{ width: '12px', height: '12px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </StepLayout>
        )
      }

      case 4: {
        const selected = Array.isArray(answers.fatAreas) ? answers.fatAreas : []
        const isSelected = (area) => area === 'Corpo Todo' ? selected.includes('Corpo Todo') : selected.includes('Corpo Todo') || selected.includes(area)
        return (
          <StepLayout title={<>Quais as áreas que você <span style={{ color: 'hsl(270, 91%, 65%)' }}>mais quer perder gordura?</span></>} subtitle="Toque nas áreas desejadas.">
            <div className="flex flex-row items-stretch gap-2 w-[95%] mx-auto">
              <div className="flex-shrink-0 w-[38%] flex items-center justify-center overflow-hidden">
                <img src={SILHOUETTE} alt="Silhueta corporal" className="w-full h-auto object-contain max-h-[550px]" loading="lazy" />
              </div>
              <div className="flex-1 flex flex-col gap-1.5 justify-between">
                {ALL_AREAS.map(area => {
                  const sel = isSelected(area)
                  return (
                    <button key={area} type="button" onClick={() => selectMultiple('fatAreas', area)} className={`w-full flex items-center gap-2 py-2.5 px-3 rounded-xl text-left transition-colors border cursor-pointer active:scale-[0.97] ${sel ? 'border-[hsl(270,91%,65%)] bg-[hsla(270,91%,65%,0.05)]' : 'border-[hsl(240,6%,90%)] bg-white hover:border-[hsla(270,91%,65%,0.3)]'}`}>
                      <span className="text-lg shrink-0">{AREA_EMOJIS[area] || '•'}</span>
                      <span className="flex-1 font-bold text-sm" style={{ color: 'hsl(240, 10%, 4%)' }}>{area}</span>
                      <div className={`w-4 h-4 rounded border-2 shrink-0 flex items-center justify-center transition-colors ${sel ? 'border-[hsl(270,91%,65%)] bg-[hsl(270,91%,65%)]' : 'border-[hsla(240,4%,46%,0.3)]'}`}>
                        {sel && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
            {selected.length === 0 && answers._fatAreasError && <p className="text-red-500 text-sm text-center">Selecione alguma área.</p>}
            <ContinueBtn onClick={() => {
              if (selected.length === 0) { setAnswers(a => ({ ...a, _fatAreasError: true })); return }
              setAnswers(a => { const { _fatAreasError, ...rest } = a; return rest })
              next()
            }} />
          </StepLayout>
        )
      }

      case 5:
        return (
          <StepLayout title="Sim, até as famosas estão usando! ⭐" subtitle="A Gelatina Mounjaro é tendência entre celebridades e influenciadoras.">
            <img src={FAMOSA} alt="Famosa usando Gelatina Mounjaro" className="w-full rounded-2xl shadow-lg border" style={{ borderColor: 'hsl(240, 6%, 90%)' }} loading="lazy" />
            <ContinueBtn onClick={next} />
          </StepLayout>
        )

      case 6:
        return (
          <StepLayout title="Qual é o seu nome?" subtitle="Para personalizarmos sua experiência.">
            <input type="text" placeholder="Seu primeiro nome" value={name} onChange={e => setName(e.target.value)} className="w-full py-3 px-4 rounded-lg border-2 bg-white text-base focus:outline-none transition-colors" style={{ borderColor: name ? 'hsl(270, 91%, 65%)' : 'hsl(240, 6%, 90%)', color: 'hsl(240, 10%, 4%)' }} />
            {answers._nameError && <p className="text-red-500 text-sm text-center">Digite seu nome para continuar seu teste</p>}
            <ContinueBtn onClick={() => {
              if (!name.trim()) { setAnswers(a => ({ ...a, _nameError: true })); return }
              setAnswers(a => { const { _nameError, ...rest } = a; return { ...rest, name: name.trim() } })
              next()
            }} />
          </StepLayout>
        )

      case 7:
        return <VideoStep onComplete={next} videoId="69da51c97beae73cea914a85" duration={48} />

      case 8:
        return (
          <StepLayout title={<><GradientName>{userName}</GradientName>, como o peso <span style={{ color: 'hsl(270, 91%, 65%)' }}>afeta sua vida?</span></>} subtitle="Entender isso nos ajuda a criar seu protocolo ideal">
            <div className="flex flex-col gap-3 w-full">
              <RadioOption emoji="💔" label="Afeta minha autoestima" subtitle="Me sinto insegura com meu corpo" onClick={() => selectSingle('impact', 'Afeta minha autoestima')} />
              <RadioOption emoji="🏥" label="Afeta minha saúde" subtitle="Sinto cansaço, dores e falta de energia" onClick={() => selectSingle('impact', 'Afeta minha saúde')} />
              <RadioOption emoji="👥" label="Afeta meus relacionamentos" subtitle="Evito encontros e situações sociais" onClick={() => selectSingle('impact', 'Afeta meus relacionamentos')} />
              <RadioOption emoji="📅" label="Afeta minha rotina" subtitle="Dificuldade em fazer tarefas simples" onClick={() => selectSingle('impact', 'Afeta minha rotina')} />
            </div>
          </StepLayout>
        )

      case 9:
        return (
          <StepLayout title={<>Você está feliz com <span style={{ color: 'hsl(270, 91%, 65%)' }}>sua aparência atual?</span></>} subtitle="Seja sincera consigo mesma">
            <div className="flex flex-col gap-3 w-full">
              <RadioOption emoji="😮‍💨" label="Não estou feliz" onClick={() => selectSingle('happiness', 'Não estou feliz')} />
              <RadioOption emoji="😐" label="Poderia ser melhor" onClick={() => selectSingle('happiness', 'Poderia ser melhor')} />
              <RadioOption emoji="💪" label="Estou trabalhando nisso" onClick={() => selectSingle('happiness', 'Estou trabalhando nisso')} />
            </div>
          </StepLayout>
        )

      case 10:
        return (
          <StepLayout title="O que te impede de emagrecer?" subtitle="Selecione todas as barreiras que você enfrenta">
            <div className="flex flex-col gap-3 w-full">
              {[{ emoji: '⏰', label: 'Falta de tempo' }, { emoji: '🍫', label: 'Falta de autocontrole' }, { emoji: '💰', label: 'Questões financeiras' }, { emoji: '📉', label: 'Falta de constância' }].map(o => (
                <CheckOption key={o.label} emoji={o.emoji} label={o.label} selected={(answers.obstacles || []).includes(o.label)} onClick={() => selectMultiple('obstacles', o.label)} />
              ))}
            </div>
            <ContinueBtn onClick={next} />
          </StepLayout>
        )

      case 11:
        return (
          <StepLayout title="O que você quer conquistar?" subtitle="Selecione seus maiores objetivos">
            <div className="grid grid-cols-2 gap-3 w-full">
              {[{ emoji: '⚡', label: 'Ter mais energia' }, { emoji: '👗', label: 'Usar roupas que amo' }, { emoji: '💖', label: 'Melhorar autoestima' }, { emoji: '💪', label: 'Ter mais saúde' }, { emoji: '🦋', label: 'Me sentir mais leve' }, { emoji: '🌟', label: 'Receber elogios' }].map(o => (
                <GridCheckOption key={o.label} emoji={o.emoji} label={o.label} selected={(answers.goals || []).includes(o.label)} onClick={() => selectMultiple('goals', o.label)} />
              ))}
            </div>
            <ContinueBtn onClick={next} />
          </StepLayout>
        )

      case 12:
        return (
          <StepLayout title={<>Ótimo, <GradientName>{userName}</GradientName>! <span style={{ color: 'hsl(270, 91%, 65%)' }}>Veja como funciona 🎉</span></>} subtitle={<span style={{ fontSize: '105%' }}><span className="font-bold" style={{ color: 'hsl(330, 80%, 55%)' }}>A Gelatina Mounjaro ativa a queima de gordura natural</span> com ingredientes caseiros que você prepara em minutos.</span>}>
            <div className="w-full flex flex-col gap-1.5">
              {['Fácil de preparar', '2 vezes ao dia', 'Receita 100% Natural'].map(t => (
                <div key={t} className="flex items-center gap-2.5 bg-green-50 rounded-lg px-3 py-2 border border-green-200">
                  <span className="w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 text-[10px] font-bold">✓</span>
                  <span className="text-sm font-semibold" style={{ color: 'hsl(240, 10%, 4%)' }}>{t}</span>
                </div>
              ))}
            </div>
            <div className="w-full bg-white rounded-2xl p-5 border" style={{ borderColor: 'hsl(240, 6%, 90%)' }}>
              {[
                { num: '1', img: FLOW_ANTES, title: 'Antes', desc: 'Gordura acumulada e metabolismo lento', color: 'hsl(270, 91%, 65%)' },
                { num: '2', img: FLOW_GELATINA, title: '🍮 Gelatina Mounjaro', desc: 'Receita caseira simples e poderosa', color: 'hsl(270, 91%, 65%)', titleColor: 'hsl(270, 91%, 65%)' },
                { num: '3', img: FLOW_QUEIMA, title: 'Queima natural ativada 🔥', desc: 'Metabolismo acelerado sem dietas', color: 'hsl(270, 91%, 65%)' },
                { num: '✨', img: FLOW_DEPOIS, title: 'Corpo dos sonhos!', desc: 'Resultado visível em poucas semanas', color: 'hsl(142, 71%, 45%)', titleColor: 'hsl(22, 163, 74)' },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full text-white flex items-center justify-center font-bold text-sm shrink-0" style={{ background: item.num === '✨' ? 'hsl(142, 71%, 45%)' : 'hsl(270, 91%, 65%)' }}>{item.num}</div>
                    <img src={item.img} alt={item.title} className="w-16 h-16 rounded-xl object-cover border shrink-0" style={{ borderColor: 'hsl(240, 6%, 90%)' }} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: item.titleColor || 'hsl(240, 10%, 4%)' }}>{item.title}</p>
                      <p className="text-xs" style={{ color: 'hsl(240, 4%, 46%)' }}>{item.desc}</p>
                    </div>
                  </div>
                  {i < 3 && <div className="flex justify-center py-1"><svg width="24" height="28" viewBox="0 0 24 28"><path d="M12 0 L12 20 M6 15 L12 21 L18 15" stroke="hsl(270, 91%, 65%)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
                </div>
              ))}
            </div>
            <div className="w-full rounded-xl p-4 border" style={{ background: 'hsla(270, 91%, 65%, 0.1)', borderColor: 'hsla(270, 91%, 65%, 0.3)' }}>
              <p className="text-sm text-center font-medium" style={{ color: 'hsl(240, 10%, 4%)' }}>
                💡 <span className="font-bold" style={{ color: 'hsl(270, 91%, 65%)' }}>Receita caseira</span> que ativa o <span className="font-bold">GLP-1</span>, o mesmo hormônio do Mounjaro, de forma <span className="font-bold" style={{ color: 'hsl(270, 91%, 65%)' }}>100% natural!</span>
              </p>
            </div>
            <ContinueBtn onClick={next} label="Entendi! Continuar 🚀" />
          </StepLayout>
        )

      case 13:
        return (
          <StepLayout title="Qual é seu peso atual?" subtitle="Seja sincera para um resultado preciso">
            <NumberSelector value={weight} onChange={setWeight} min={45} max={150} unit="kg" />
            <ContinueBtn onClick={next} />
          </StepLayout>
        )

      case 14:
        return (
          <StepLayout title="Qual é sua altura?" subtitle="Precisamos disso para calcular seu IMC">
            <NumberSelector value={height} onChange={setHeight} min={140} max={200} unit="cm" />
            <ContinueBtn onClick={next} />
          </StepLayout>
        )

      case 15:
        return (
          <StepLayout title="Qual é seu peso desejado?" subtitle="Qual o peso que você sonha alcançar?">
            <NumberSelector value={goalWeight} onChange={setGoalWeight} min={40} max={weight - 1} unit="kg" />
            <div className="bg-green-100 text-green-700 rounded-full py-2 px-5 text-sm font-semibold">
              Meta: perder {weight - goalWeight} kg 🎯
            </div>
            <ContinueBtn onClick={next} />
          </StepLayout>
        )

      case 16:
        return (
          <StepLayout title="" subtitle="">
            <div className="flex flex-col items-center text-center gap-6 py-4">
              <motion.img src={RESULTADO} alt="Gelatina → Resultado" className="w-[80%] rounded-2xl" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: 'easeOut' }} />
              <div className="bg-gradient-to-br from-[hsla(270,91%,65%,0.1)] via-pink-50 to-purple-50 border rounded-2xl p-6 shadow-lg" style={{ borderColor: 'hsla(270, 91%, 65%, 0.2)' }}>
                <p className="text-xl font-bold leading-relaxed" style={{ color: 'hsl(240, 10%, 4%)' }}>
                  Esse é um ótimo objetivo, <GradientName>{userName}</GradientName>! 💜
                </p>
                <p className="text-sm mt-2" style={{ color: 'hsl(240, 4%, 46%)' }}>Meta: {weight}kg → {goalWeight}kg ({weight - goalWeight}kg)</p>
                <p className="mt-3 text-base leading-relaxed" style={{ color: 'hsl(240, 4%, 46%)' }}>
                  Agora vamos ajustar o próximo passo para você começar a perceber diferença{' '}
                  <span className="font-semibold" style={{ color: 'hsl(270, 91%, 65%)' }}>já nos primeiros dias.</span>
                </p>
              </div>
              <button onClick={next} className="w-full py-4 rounded-full text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 active:scale-95" style={{ background: 'linear-gradient(135deg, hsl(280, 70%, 55%), hsl(330, 80%, 55%))' }}>
                Ok, Vamos lá! 🚀
              </button>
            </div>
          </StepLayout>
        )

      case 17:
        return (
          <StepLayout title={<><span style={{ color: 'hsl(270, 91%, 65%)' }}>Quantas gestações</span> você já teve?</>} subtitle="Isso ajuda a personalizar seu plano.">
            <div className="flex flex-col gap-3 w-full">
              {['Nunca estive grávida', '1 gestação', '2 gestações', '3 ou mais gestações'].map(g => (
                <RadioOption key={g} emoji={g.startsWith('Nunca') ? '🚫' : g.startsWith('1') ? '1️⃣' : g.startsWith('2') ? '2️⃣' : '3️⃣'} label={g} onClick={() => selectSingle('pregnancies', g)} />
              ))}
            </div>
          </StepLayout>
        )

      case 18:
        return (
          <StepLayout title={<>Como é sua <span style={{ color: 'hsl(270, 91%, 65%)' }}>rotina diária?</span></>} subtitle="Selecione todas as que se encaixam.">
            <div className="flex flex-col gap-3 w-full">
              {[{ emoji: '🏢', label: 'Trabalho fora de casa' }, { emoji: '🏠', label: 'Trabalho em home office' }, { emoji: '👨‍👩‍👧', label: 'Cuido da casa/família' }, { emoji: '📚', label: 'Estudo' }].map(o => (
                <CheckOption key={o.label} emoji={o.emoji} label={o.label} selected={(answers.routine || []).includes(o.label)} onClick={() => selectMultiple('routine', o.label)} />
              ))}
            </div>
            {answers._routineError && <p className="text-red-500 text-sm text-center">Selecione pelo menos uma opção.</p>}
            <ContinueBtn onClick={() => {
              if (!answers.routine || answers.routine.length === 0) { setAnswers(a => ({ ...a, _routineError: true })); return }
              setAnswers(a => { const { _routineError, ...rest } = a; return rest })
              next()
            }} />
          </StepLayout>
        )

      case 19:
        return (
          <StepLayout title={<>Quantas horas <span style={{ color: 'hsl(270, 91%, 65%)' }}>você dorme por noite?</span></>} subtitle="O sono é essencial para o emagrecimento.">
            <div className="flex flex-col gap-3 w-full">
              {[{ emoji: '😴', label: 'Menos de 5 horas' }, { emoji: '🛏️', label: '5 a 7 horas' }, { emoji: '😊', label: '7 a 9 horas' }, { emoji: '💤', label: 'Mais de 9 horas' }].map(o => (
                <RadioOption key={o.label} emoji={o.emoji} label={o.label} onClick={() => selectSingle('sleep', o.label)} />
              ))}
            </div>
          </StepLayout>
        )

      case 20:
        return (
          <StepLayout title={<>Quanta água você <span style={{ color: 'hsl(270, 91%, 65%)' }}>bebe por dia?</span></>} subtitle="A hidratação acelera resultados.">
            <div className="flex flex-col gap-3 w-full">
              {[{ emoji: '🏜️', label: 'Quase nada' }, { emoji: '💧', label: 'Menos de 1 litro' }, { emoji: '💦', label: '1 a 2 litros' }, { emoji: '🌊', label: 'Mais de 2 litros' }].map(o => (
                <RadioOption key={o.label} emoji={o.emoji} label={o.label} onClick={() => selectSingle('water', o.label)} />
              ))}
            </div>
          </StepLayout>
        )

      case 21: {
        const bmiNum = parseFloat(bmi)
        return (
          <StepLayout title={<>Resultado da sua <span style={{ color: 'hsl(270, 91%, 65%)' }}>análise</span>, <GradientName>{userName}</GradientName></>} subtitle="">
            <div className="w-full bg-white rounded-2xl p-5 border" style={{ borderColor: 'hsl(240, 6%, 90%)' }}>
              <div className="text-center mb-3">
                <p className="text-5xl font-bold" style={{ color: 'hsl(270, 91%, 65%)' }}>{bmi}</p>
                <p className="text-sm mt-1" style={{ color: 'hsl(240, 4%, 46%)' }}>
                  Seu IMC: <span className={`font-bold ${bmiNum >= 25 ? 'text-red-500' : 'text-green-500'}`}>{bmiCategory}</span>
                </p>
              </div>
              <div className="h-px mb-3" style={{ background: 'hsl(240, 6%, 90%)' }} />
              <p className="font-bold text-red-600 text-sm mb-2">⚠️ Sinais de alerta identificados:</p>
              {['Metabolismo desacelerado', 'Risco de acúmulo de gordura visceral', 'Hormônios de saciedade desregulados'].map(a => (
                <div key={a} className="flex items-center gap-2.5 py-1">
                  <span className="w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0 text-[10px] font-bold">✕</span>
                  <span className="text-sm font-medium" style={{ color: 'hsl(240, 10%, 4%)' }}>{a}</span>
                </div>
              ))}
            </div>
            <div className="w-full rounded-xl p-4 border-2" style={{ background: 'linear-gradient(135deg, hsl(142, 60%, 95%), hsl(152, 50%, 90%))', borderColor: 'hsla(142, 60%, 45%, 0.4)' }}>
              <p className="text-sm text-center font-semibold leading-snug" style={{ color: 'hsl(152, 60%, 30%)' }}>
                🌿 O segredo para secar: <strong>ativar o GLP-1</strong>. A <strong>Gelatina Mounjaro</strong> é o "interruptor" hormonal natural!
              </p>
            </div>
            <h3 className="text-lg font-bold text-center" style={{ color: 'hsl(240, 10%, 4%)' }}>
              Benefícios da <span style={{ color: 'hsl(270, 91%, 65%)' }}>Gelatina Mounjaro👇</span>
            </h3>
            <div className="w-full space-y-1.5">
              {['Receita 100% Natural', 'Ativa o GLP-1 do seu corpo', 'Queima de Gordura localizada', 'Regula o seu Metabolismo', 'Leveza e corpo Desinchado', 'Menos impulsos por doces', 'Fácil de fazer e seguir'].map(b => (
                <div key={b} className="flex items-center gap-2.5 bg-green-50 rounded-lg px-3 py-2 border border-green-200">
                  <span className="w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 text-[10px] font-bold">✓</span>
                  <span className="text-sm font-semibold" style={{ color: 'hsl(240, 10%, 4%)' }}>{b}</span>
                </div>
              ))}
            </div>
            <div className="w-full rounded-2xl overflow-hidden border-2 shadow-lg" style={{ borderColor: 'hsla(270, 91%, 65%, 0.2)' }}>
              <img src={ANTES_DEPOIS} alt="Antes e depois" className="w-full object-cover" loading="lazy" />
              <div className="text-center py-3">
                <p className="font-bold" style={{ color: 'hsl(240, 10%, 4%)' }}>"Perdi 12kg em 5 semanas!"</p>
                <p className="text-sm" style={{ color: 'hsl(240, 4%, 46%)' }}>Maria, 32 anos - São Paulo</p>
                <p className="text-amber-500 text-sm">⭐⭐⭐⭐⭐</p>
              </div>
            </div>
            <ContinueBtn onClick={next} />
          </StepLayout>
        )
      }

      case 22:
        return (
          <StepLayout title={<>Como usar a <span style={{ color: 'hsl(270, 91%, 65%)' }}>Gelatina Mounjaro</span></>} subtitle="Simples, prático e eficaz">
            <motion.img src={CALENDARIO} alt="Gelatina e calendário de uso" className="w-[85%] mx-auto rounded-2xl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} />
            <div className="w-full bg-white rounded-2xl border p-4 space-y-0" style={{ borderColor: 'hsl(240, 6%, 90%)' }}>
              {[
                { icon: '✨', num: '1', title: 'Prepare a gelatina', desc: 'Receita simples do app', color: 'bg-orange-500' },
                { icon: '🕐', num: '2', title: 'Consuma 2x ao dia', desc: 'Manhã e antes de dormir', color: 'bg-[hsl(270,91%,65%)]' },
                { icon: '📅', num: '3', title: 'Siga por 30 dias', desc: 'Protocolo completo', color: 'bg-green-600' },
              ].map((item, i) => (
                <div key={item.num}>
                  <div className="flex items-center gap-3 py-3">
                    <div className={`w-9 h-9 rounded-full ${item.color} text-white flex items-center justify-center text-sm font-bold shrink-0`}>{item.num}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm" style={{ color: 'hsl(240, 10%, 4%)' }}>{item.title}</p>
                      <p className="text-xs" style={{ color: 'hsl(240, 4%, 46%)' }}>{item.desc}</p>
                    </div>
                    <span className="text-lg shrink-0">{item.icon}</span>
                  </div>
                  {i < 2 && <div className="h-px ml-12" style={{ background: 'hsl(240, 6%, 90%)' }} />}
                </div>
              ))}
            </div>
            <div className="w-full rounded-xl p-4 flex items-center justify-between" style={{ background: 'hsla(270, 91%, 65%, 0.05)' }}>
              {[{ icon: '☀️', label: 'Manhã', sub: 'Em jejum' }, { icon: '✨', label: 'Dia', sub: 'Sem fome' }, { icon: '🌙', label: 'Noite', sub: 'Antes de dormir' }].map((t, i) => (
                <div key={t.label} className="flex flex-col items-center text-xs">
                  {i > 0 && <div className="h-0.5 flex-1 mx-2" style={{ background: 'hsla(270, 91%, 65%, 0.3)' }} />}
                  <span className="text-xl">{t.icon}</span>
                  <span className="font-bold" style={{ color: 'hsl(240, 10%, 4%)' }}>{t.label}</span>
                  <span style={{ color: 'hsl(240, 4%, 46%)' }}>{t.sub}</span>
                </div>
              ))}
            </div>
            <GreenBtn onClick={next} label="✅ Sim, eu me comprometo!" />
          </StepLayout>
        )

      case 23:
        return (
          <StepLayout
            title={<><span style={{ color: 'hsl(270, 91%, 65%)' }}>Você se compromete a aplicar o protocolo</span> por pelo menos 1 semana para poder ver os resultados?</>}
            subtitle=""
            topContent={
              <div className="w-full flex flex-col items-center gap-3">
                <div className="relative w-[70%]">
                  <motion.img src={BEFORE_AFTER} alt="Antes e Depois" className="w-full rounded-xl" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} />
                </div>
                <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wide" style={{ background: 'linear-gradient(135deg, hsl(270, 91%, 65%), hsl(330, 82%, 60%))', color: 'white' }}>
                  <span>🔓</span> Para liberar seu plano, preciso saber:
                </div>
              </div>
            }
          >
            <div className="flex flex-col gap-3 w-full">
              {[{ emoji: '😍', label: 'Sim me comprometo!' }, { emoji: '😎', label: 'Quero começar hoje' }, { emoji: '🧐', label: 'Não sei…' }].map(o => (
                <RadioOption key={o.label} emoji={o.emoji} label={o.label} onClick={() => selectSingle('commitment', o.label)} />
              ))}
            </div>
          </StepLayout>
        )

      case 24:
        return <AnalysisStep onComplete={next} />

      case 25:
        return (
          <StepLayout title={<><span style={{ color: 'hsl(270, 91%, 65%)' }}>Qual o corpo</span> dos seus sonhos?</>} subtitle="Escolha sua meta.">
            <div className="flex flex-col gap-3 w-full">
              {[{ emoji: '🏋️‍♀️', label: 'Em forma e definida' }, { emoji: '🌿', label: 'Natural e saudável' }].map(o => (
                <RadioOption key={o.label} emoji={o.emoji} label={o.label} onClick={() => selectSingle('dreamBody', o.label)} />
              ))}
            </div>
          </StepLayout>
        )

      case 26: {
        const minLoss = Math.max(8, Math.round(0.6 * (weight - goalWeight)))
        const maxLoss = Math.min(14, Math.round(1.1 * (weight - goalWeight)))
        return (
          <div className="flex flex-col items-center gap-5 text-center py-8">
            <span className="text-5xl">🎯</span>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight" style={{ color: 'hsl(240, 10%, 4%)' }}>
              <GradientName>{userName.toLowerCase()}</GradientName>, você gostaria de perder entre{' '}
              <span style={{ color: 'hsl(270, 91%, 65%)' }}>{minLoss}</span> e{' '}
              <span style={{ color: 'hsl(330, 82%, 60%)' }}>{maxLoss} kilos</span> em poucas semanas?
            </h2>
            <p style={{ color: 'hsl(240, 4%, 46%)' }}>Baseado no seu perfil, esse resultado é totalmente alcançável com a Gelatina Mounjaro!</p>
            <GreenBtn onClick={next} label="SIM! Quero muito começar! 🔥" />
          </div>
        )
      }

      case 27:
        return (
          <StepLayout title="Histórias de Transformação" subtitle="Veja quem já transformou o corpo com a Gelatina Mounjaro">
            <div className="w-full space-y-5">
              {[
                { img: TRANSF_GIOVANNA, quote: 'Bizarro... Perdi 7kg em 3 semanas!', name: 'Giovanna, 34 - São Paulo' },
                { img: TRANSF_SANDRA, quote: 'Minha barriga sumiu! Não acredito!', name: 'Sandra, 39 - Rio de Janeiro' },
                { img: TRANSF_CLAUDIA, quote: 'Voltei a usar minhas roupas antigas!', name: 'Cláudia, 35 - Belo Horizonte' },
                { img: TRANSF_EXTRA, quote: 'Quem usa tem resultado 😍🙌', name: 'Patrícia, 31 - Curitiba' },
              ].map((t, i) => (
                <div key={i} className="bg-white rounded-2xl border overflow-hidden shadow-sm" style={{ borderColor: 'hsl(240, 6%, 90%)' }}>
                  <img src={t.img} alt={t.name} className="w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <p className="font-bold" style={{ color: 'hsl(240, 10%, 4%)' }}>"{t.quote}"</p>
                    <p className="text-sm mt-1" style={{ color: 'hsl(240, 4%, 46%)' }}>{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
            <ContinueBtn onClick={next} label="Pegar meu protocolo ✨" />
          </StepLayout>
        )

      case 28:
        return <LoadingStep onComplete={next} />

      case 29:
        return <VideoStep onComplete={next} videoId="69e24b67ed35062270c7d588" lockText="🔒 Assista para pegar seu plano." btnLabel="Pegar meu Plano! 🥰" duration={131} />

      case 30:
        return <FinalLoadingStep onComplete={next} />

      case 31:
        return (
          <div className="flex flex-col items-center gap-6 text-center">
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.2 }} className="flex items-center justify-center w-14 h-14 rounded-full" style={{ background: 'rgba(39, 178, 53, 0.1)', border: '1.5px solid rgba(39, 178, 53, 0.3)' }}>
              <svg className="w-7 h-7" style={{ color: '#27b235' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
            </motion.div>
            <div>
              <h2 className="text-2xl font-bold leading-snug" style={{ color: 'hsl(240, 10%, 4%)' }}>
                <span className="font-bold gradient-text">{userName.toLowerCase()}</span>, seu{' '}
                <span className="inline-block px-2 py-0.5 rounded-md font-extrabold" style={{ color: '#27b235', background: 'rgba(39, 178, 53, 0.08)', border: '1px solid rgba(39, 178, 53, 0.2)' }}>
                  Plano da Gelatina de 30 dias foi Gerado com Sucesso!
                </span>
              </h2>
              <p className="mt-2" style={{ color: 'hsl(240, 4%, 46%)', fontSize: '0.96rem' }}>
                Ele é exclusivo e gerado só uma vez, não saia dessa página para não perdê-lo
              </p>
            </div>
            <div className="relative w-full max-w-[320px] mx-auto">
              <motion.img src={ANTES_DEPOIS_REAL} alt="Transformação antes e depois de 30 dias" className="w-full" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }} />
              <div className="absolute bottom-3 left-4 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: 'hsl(240, 5%, 92%)' }}>Antes</div>
              <div className="absolute bottom-3 right-4 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: 'hsl(142, 71%, 45%)' }}>Depois ✨</div>
            </div>
            <div className="w-full rounded-2xl overflow-hidden" style={{ border: '2px solid hsl(270, 50%, 88%)' }}>
              <div className="px-5 py-4 text-center" style={{ background: 'linear-gradient(135deg, hsl(270, 91%, 65%), hsl(330, 82%, 60%))' }}>
                <p className="text-white/80 text-xs font-semibold tracking-widest uppercase">Seu plano exclusivo</p>
                <p className="text-white font-extrabold text-lg mt-0.5">1 Mês de Tratamento 🎯</p>
              </div>
              <div className="bg-white p-5 space-y-5">
                <p className="text-sm text-center leading-relaxed" style={{ color: 'hsl(240, 4%, 46%)' }}>
                  <span className="font-bold gradient-text">{userName.toLowerCase()}</span>, seguindo o protocolo certinho, veja o que vai acontecer:
                </p>
                <div className="space-y-1">
                  {[
                    { week: 'Semana 1', label: 'Desincha e primeiros resultados', icon: '✨', color: 'hsl(270, 91%, 65%)', bg: 'rgba(139, 92, 246, 0.08)' },
                    { week: 'Semana 2', label: 'Perda de até 3 kg', icon: '📉', color: 'hsl(300, 70%, 55%)', bg: 'rgba(186, 85, 211, 0.08)' },
                    { week: 'Semana 3', label: 'Perda de 5 a 7 kg', icon: '⚡', color: 'hsl(330, 82%, 60%)', bg: 'rgba(219, 68, 119, 0.08)' },
                    { week: 'Semana 4', label: 'Perda de 9 a 12 kg', icon: '🔥', color: 'hsl(142, 71%, 45%)', bg: 'rgba(39, 178, 53, 0.08)' },
                  ].map((w, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all" style={{ background: w.bg }}>
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0" style={{ background: `${w.color}20`, border: `2px solid ${w.color}` }}>{w.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider leading-none" style={{ color: w.color }}>{w.week}</p>
                        <p className="text-sm font-semibold mt-0.5 leading-snug" style={{ color: 'hsl(240, 10%, 4%)' }}>{w.label}</p>
                      </div>
                      {i === 3 && <span className="text-xs font-extrabold px-2 py-0.5 rounded-full text-white shrink-0" style={{ background: 'hsl(142, 71%, 45%)' }}>META</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <motion.a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[400px] text-white text-sm sm:text-base font-bold py-3 px-4 rounded-xl shadow-lg cursor-pointer text-center block whitespace-nowrap"
              style={{ background: 'linear-gradient(135deg, hsl(142, 71%, 45%), hsl(142, 71%, 35%))' }}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', times: [0, 0.5, 1] }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.98 }}
            >
              QUERO COMEÇAR 🥰
            </motion.a>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'hsl(0, 0%, 100%)' }}>
      {/* Header */}
      <div className={`sticky top-0 z-50 backdrop-blur-sm border-b px-4 ${step === 1 ? 'py-1' : 'py-2'}`} style={{ background: 'hsla(0, 0%, 100%, 0.95)', borderColor: 'hsl(240, 6%, 90%)' }}>
        <div className="max-w-sm sm:max-w-md mx-auto flex flex-col items-center gap-1.5 relative">
          {(step > 1 || true) && step !== 30 && step !== 31 && (
            <button
              onClick={() => step === 1 ? setShowQuiz(false) : setStep(s => s - 1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-1.5 rounded-full cursor-pointer transition-colors"
              style={{ color: 'hsl(270, 91%, 65%)' }}
              aria-label="Voltar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
          )}
          <img src={LOGO} alt="Mounjaro Gelatina" className="w-[6.3rem] h-auto" loading="eager" />
          {step !== 31 ? (
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'hsl(240, 6%, 90%)' }}>
              <motion.div className="h-full rounded-full" style={{ background: 'hsl(270, 91%, 65%)' }} initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.4, ease: 'easeOut' }} />
            </div>
          ) : (
            <div className="w-full rounded-lg py-1.5 px-3 flex items-center justify-center gap-2 text-sm" style={{ background: 'linear-gradient(135deg, hsl(330, 82%, 60%), hsl(300, 70%, 55%))' }}>
              <span className="text-white">⏰</span>
              <span className="text-white/90 font-medium">Seu protocolo expira em:</span>
              <span className="font-extrabold text-white text-base">
                {String(Math.floor(countdown / 60)).padStart(2, '0')}:{String(countdown % 60).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`flex-1 flex items-start justify-center overflow-y-auto ${step === 1 ? '-mt-2' : ''}`} style={{ paddingTop: step === 1 ? 0 : 24 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full"
            style={{ padding: '0 12px 32px', maxWidth: '480px' }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
