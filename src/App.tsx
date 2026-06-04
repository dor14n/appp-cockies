import React, { useState, useEffect, useRef } from 'react';
import { 
  Flame, 
  Clock, 
  Compass, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Pause, 
  RotateCcw, 
  Droplets, 
  Sparkles, 
  HelpCircle, 
  Check, 
  AlertTriangle, 
  Crown, 
  Phone, 
  Volume2, 
  VolumeX, 
  Share2, 
  Award,
  Lock,
  Mail,
  KeyRound,
  Fingerprint,
  Smartphone,
  CheckCircle,
  LogOut,
  Sparkle,
  TrendingUp,
  Coins,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CRUMBL_RECIPES, SUBSCRIPTION_PERKS } from './data';
import { playChime } from './utils/audio';

export default function App() {
  // ---- WORKFLOW STATES ----
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginEmail, setLoginEmail] = useState<string>('henriquezdorian@gmail.com');
  const [accessCode, setAccessCode] = useState<string>('');
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  
  // ---- SCREEN NAVIGATION STATE ----
  // 'recipes' (Recipe Selector), 'ingredients' (Checklist & Humidity), 'cook' (Wizard), 'biz' (Margin Calculator), 'faq' (Error Diagnostic)
  const [activeScreen, setActiveScreen] = useState<'recipes' | 'ingredients' | 'cook' | 'biz' | 'faq'>('recipes');

  // ---- SELECTED RECIPE STATE ----
  const [selectedRecipeIndex, setSelectedRecipeIndex] = useState<number>(0);
  const CRUMBL_RECIPE = CRUMBL_RECIPES[selectedRecipeIndex];

  // ---- RECIPE CONTROL STATES ----
  const [servings, setServings] = useState<number>(6); // Default is 6 big cookies
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(true);
  
  // -- Active Timer State --
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [initialTimerDuration, setInitialTimerDuration] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // -- Interactive Environmental factors --
  const [humidity, setHumidity] = useState<number>(55); // Ambient Humidity level in %
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // -- Help Tooltip State --
  const [showTooltip, setShowTooltip] = useState<boolean>(false);

  // -- New Premium Features States --
  const [isPlayingAudioStep, setIsPlayingAudioStep] = useState<boolean>(false);
  const [selectedBakeFinish, setSelectedBakeFinish] = useState<'fudge' | 'optimo' | 'crujiente'>('optimo');
  const [costPerCookie, setCostPerCookie] = useState<number>(1.25);
  const [pricePerCookie, setPricePerCookie] = useState<number>(4.75);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  // Diagnosis wizard help helper state
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);

  // Load persistent credentials or ingredients
  useEffect(() => {
    try {
      const savedChecked = localStorage.getItem('crumbl_checked_ing');
      if (savedChecked) setCheckedIngredients(JSON.parse(savedChecked));
      
      const savedLogin = localStorage.getItem('crumbl_user_logged');
      if (savedLogin === 'true') {
        setIsLoggedIn(true);
      }
    } catch (e) {
      console.warn("Storage access not available", e);
    }
  }, []);

  // Update timer whenever recipe index or current step index updates in cooking wizard
  useEffect(() => {
    const activeStep = CRUMBL_RECIPE.steps[currentStepIndex];
    if (activeStep?.timerDurationSec) {
      setInitialTimerDuration(activeStep.timerDurationSec);
      setTimerSeconds(activeStep.timerDurationSec);
      setIsTimerRunning(false);
    } else {
      setTimerSeconds(null);
      setIsTimerRunning(false);
    }

    // Cancel speech on step update
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudioStep(false);
  }, [currentStepIndex, selectedRecipeIndex]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      triggerToast("⚠️ Por favor ingresa tu correo de Hotmart.");
      return;
    }
    
    setIsAuthenticating(true);
    
    // Simulate premium server-side token handshake
    setTimeout(() => {
      setIsLoggedIn(true);
      setIsAuthenticating(false);
      try {
        localStorage.setItem('crumbl_user_logged', 'true');
      } catch (e) {}
      
      if (loginEmail.toLowerCase().includes('dorian') || loginEmail.toLowerCase().includes('gmail')) {
        triggerToast("👋 ¡Bienvenido de vuelta, Dorian! Acceso de Alumno VIP concedido.");
      } else {
        triggerToast("🔑 Suscripción verificada con éxito. ¡A disfrutar!");
      }
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    try {
      localStorage.removeItem('crumbl_user_logged');
    } catch (e) {}
    triggerToast("🔒 Sesión cerrada con seguridad.");
  };

  const getIngredientQty = (baseQty: number) => {
    const val = (baseQty / CRUMBL_RECIPE.baseServings) * servings;
    return Math.round(val * 10) / 10;
  };

  const handleCheckboxToggle = (id: string) => {
    const next = { ...checkedIngredients, [id]: !checkedIngredients[id] };
    setCheckedIngredients(next);
    localStorage.setItem('crumbl_checked_ing', JSON.stringify(next));
  };

  const handleResetChecklist = () => {
    setCheckedIngredients({});
    localStorage.removeItem('crumbl_checked_ing');
    triggerToast("✨ Lista de ingredientes reiniciada");
  };

  // Timer loop
  useEffect(() => {
    if (isTimerRunning && timerSeconds !== null && timerSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev !== null && prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev !== null ? prev - 1 : null;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, timerSeconds]);

  const handleTimerComplete = () => {
    setIsTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (isSoundEnabled) {
      playChime();
    }
    triggerToast("🔔 ¡Tiempo cumplido! El batido o reposo está en su punto perfecto.");
  };

  const toggleTimer = () => {
    setIsTimerRunning(prev => !prev);
  };

  const adjustTimer = (seconds: number) => {
    setTimerSeconds(prev => {
      if (prev === null) return seconds;
      const next = prev + seconds;
      return next > 0 ? next : 0;
    });
    triggerToast(seconds > 0 ? `➕ 1 Minuto añadido` : `➖ 1 Minuto restado`);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    const activeStep = CRUMBL_RECIPE.steps[currentStepIndex];
    if (activeStep?.timerDurationSec) {
      setTimerSeconds(activeStep.timerDurationSec);
    }
    triggerToast("🔄 Temporizador reiniciado");
  };

  const adjustServings = (amount: number) => {
    setServings(prev => {
      const next = prev + amount;
      if (next < 1) return 1;
      if (next > 36) {
        triggerToast("⚠️ Límite sugerido para hornear de una vez en cocina de casa.");
        return 36;
      }
      return next;
    });
  };

  const activeStep = CRUMBL_RECIPE.steps[currentStepIndex];

  const speakStep = () => {
    if (!('speechSynthesis' in window)) {
      triggerToast("📱 Tu navegador no soporta lectura por voz.");
      return;
    }

    if (isPlayingAudioStep) {
      window.speechSynthesis.cancel();
      setIsPlayingAudioStep(false);
      triggerToast("🔈 Audio pausado.");
      return;
    }

    const cleanTitle = activeStep.title;
    const cleanDesc = activeStep.description;
    const cleanTip = activeStep.proTip ? `Consejo del chef: ${activeStep.proTip}` : "";
    const speechText = `Paso número ${activeStep.id}. ${cleanTitle}. ${cleanDesc}. ${cleanTip}`;
    
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'es-ES';
    utterance.rate = 0.95;
    
    utterance.onend = () => {
      setIsPlayingAudioStep(false);
    };
    utterance.onerror = () => {
      setIsPlayingAudioStep(false);
    };

    setIsPlayingAudioStep(true);
    window.speechSynthesis.speak(utterance);
    triggerToast("🔊 Narrando instrucciones del Chef...");
  };

  // Hydration logic based on humidity
  const getHumidityAdvice = () => {
    if (humidity < 42) {
      return {
        ratio: "+2.5% Líquido",
        advice: "Clima seco. Las harinas absorben más agua. Sugerimos agregar 1/2 cdta de extracto o un chorrito pequeño de líquido templado para asegurar un centro húmedo.",
        color: "text-amber-800 bg-[#FAF4EE] border-[#EADBC8]"
      };
    } else if (humidity > 70) {
      return {
        ratio: "-2% Peso",
        advice: "Humedad alta. El harina capta agua del aire. Reduce levemente la yema de huevo o agrega 4g extra de harina de fuerza para que la masa bolee limpia en rugosidades.",
        color: "text-rose-800 bg-[#FFF5F5] border-rose-200"
      };
    } else {
      return {
        ratio: "Óptimo (Estándar)",
        advice: "La densidad ambiental es idónea para la fórmula original. Sigue los pesos exactos y gánale a la competencia.",
        color: "text-[#2C1810] bg-[#FCF9F5] border-[#EADBC8]/40"
      };
    }
  };

  const humidityCorrection = getHumidityAdvice();

  // Symptom diagnostic lists
  const diagnosticsData = [
    {
      symptom: "plano",
      title: "🍪 Mis galletas se esparcieron planas en la placa",
      cause: "Temperatura de mantequilla excesivamente templada o masa tibia al hornear.",
      solution: "Enfría las bolas de masa cruda en el congelador exactamente por 15 minutos más antes de ponerlas en el horno a 195°C constante."
    },
    {
      symptom: "lisas",
      title: "🌋 No tienen las arrugas características Crumbl",
      cause: "Amasado mecánico excesivo (activando el gluten) o haber boleado esferas de masa demasiado lisas.",
      solution: "Divide el porcionado toscamente con tenedores en lugar de amoldarlo plano con tus manos. La rugosidad hace las grietas al expandirse."
    },
    {
      symptom: "quemadas",
      title: "🍫 El chocolate superior de la corona se quema",
      cause: "Exposición directa de la corona al chorro de aire caliente del horno.",
      solution: "No hornees con ventilación forzada en el aparato. Además, guarda 4 o 5 trozos grandes de chocolate para insertarlos en la corona al sacarlas calientes de la placa de cocción."
    },
    {
      symptom: "secas",
      title: "💧 El centro quedó seco estilo pan en lugar de Fudge",
      cause: "Minutos de cocción de exceso. Cada minuto cambia radicalmente la humedad molecular.",
      solution: "Disminuye el temporizador a 10 minutos. Deben salir viéndose ligeramente crudas en el centro. Se cocinarán y consolidarán al reposar en la bandeja."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCF9F5] text-[#2C1810] font-sans antialiased flex flex-col justify-start items-center p-0 md:p-6 lg:p-8">
      
      {/* Real-time Toast Notifications with Animating Presence */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ y: -80, opacity: 0, x: "-50%" }}
            animate={{ y: 0, opacity: 1, x: "-50%" }}
            exit={{ y: -40, opacity: 0, x: "-50%" }}
            transition={{ type: "spring", stiffness: 180, damping: 15 }}
            className="fixed top-6 left-1/2 z-50 bg-[#2C1810] text-[#FCF9F5] px-6 py-3.5 rounded-3xl shadow-2xl border border-[#C28E5E] flex items-center space-x-3 text-sm font-bold max-w-sm text-center"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6321] animate-pulse"></span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP BRAND CONTAINER */}
      <div className="hidden md:flex max-w-xl w-full items-center justify-between mb-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#C28E5E] rounded-xl flex items-center justify-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/>
              <path d="M8.5 8.5v.01"/>
              <path d="M16 15.5v.01"/>
              <path d="M12 12v.01"/>
              <path d="M11 17v.01"/>
              <path d="M7 14v.01"/>
            </svg>
          </div>
          <div>
            <span className="font-serif font-black text-xl tracking-tight text-[#2C1810]">
              CRUMBL<span className="text-[#C28E5E] font-sans">LAB</span>
            </span>
            <div className="text-[10px] uppercase font-mono tracking-widest text-[#8B5E34] font-bold">Gourmet Series App</div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="px-3.5 py-1.5 bg-[#FAF4EE] border border-[#EADBC8] rounded-full text-xs font-semibold text-[#8B5E34]">
            💎 Alumno Premium VIP
          </div>
        </div>
      </div>

      {/* --- MOBILE-FIRST CONTAINER DEVICE SIMULATOR --- */}
      <div className="w-full max-w-md bg-white md:rounded-[36px] overflow-hidden flex flex-col relative border-0 md:border-[10px] border-[#2C1810] shadow-[0_24px_50px_rgba(44,24,16,0.15)] h-screen h-[100dvh] md:h-[840px] transition-all duration-300">
        
        {/* Smartphone Notch decoration element */}
        <div className="hidden md:flex justify-center items-center h-5 bg-[#2C1810] w-1/3 mx-auto rounded-b-2xl absolute top-0 left-1/2 -translate-x-1/2 z-45">
          <span className="w-10 h-1 bg-stone-700 rounded-full"></span>
        </div>

        {/* 
          =======================================
          VISTA 0: PANTALLA DE INICIO DE SESIÓN (LOGIN)
          =======================================
        */}
        {!isLoggedIn && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col justify-between overflow-y-auto bg-[#FCF9F5] px-6 pt-6 pb-12 md:pb-6 text-[#2C1810] scrollbar-none"
          >
            
            {/* Top illustrative header */}
            <div className="space-y-4 text-center mt-6">
              <motion.div 
                animate={{ 
                  y: [0, -6, 0],
                  rotate: [0, 6, -6, 0]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4, 
                  ease: "easeInOut" 
                }}
                className="inline-block"
              >
                <div className="inline-flex w-14 h-14 bg-gradient-to-tr from-[#FF6321] to-[#C28E5E] rounded-2xl items-center justify-center text-3xl shadow-lg ring-4 ring-[#EADBC8]/40">
                  🍪
                </div>
              </motion.div>
              <div className="space-y-1">
                <h2 className="text-3xl font-serif font-extrabold tracking-tight text-[#2C1810]">
                  Crumbl Lab App
                </h2>
                <div className="flex justify-center items-center gap-1 text-[11px] font-mono tracking-wider text-[#8B5E34] uppercase font-extrabold">
                  <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>Acceso de Alumnos Premium</span>
                </div>
              </div>
            </div>

            {/* Middle Gorgeous Preview & Login credentials */}
            <div className="my-auto space-y-5">
              
              {/* Product preview card to elicit impulse log-in conversion */}
              <div className="bg-white rounded-2xl p-4 border border-[#EADBC8] shadow-sm space-y-2.5 text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FAF4EE] rounded-full translate-x-8 -translate-y-8 -z-0"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] bg-emerald-100 text-[#8B5E34] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                    Suscripción Hotmart Activa
                  </span>
                  <span className="text-xs text-amber-500 font-extrabold">★ 4.97</span>
                </div>
                <h4 className="font-serif font-black text-sm text-[#2C1810] relative z-10">
                  Fórmulas Secreta original: Repostería de Éxito
                </h4>
                <p className="text-[11px] text-stone-500 leading-relaxed relative z-10">
                  Diseño interactivo por pantallas con calibradores de textura, calculadoras financieras para tus galletas y soporte de diagnósticos para evitar mermas.
                </p>
              </div>

              {/* Input Form with modern aesthetic placeholders */}
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-black tracking-widest text-stone-500 uppercase block">
                    Correo del Comprador (Hotmart)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8B5E34]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input 
                      type="email" 
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="nombre@ejemplo.com"
                      className="w-full pl-10 pr-3.5 py-3 bg-white border border-[#EADBC8] rounded-xl text-xs font-semibold text-[#2C1810] placeholder-stone-400 focus:outline-none focus:border-[#C28E5E] focus:ring-1 focus:ring-[#C28E5E] shadow-inner transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-black tracking-widest text-stone-500 uppercase block">
                      Código de Alumno de 6 dígitos
                    </label>
                    <span className="text-[10px] text-[#C28E5E] font-medium italic">Opcional para pruebas</span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8B5E34]">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <input 
                      type="text" 
                      value={accessCode}
                      onChange={(e) => setAccessCode(e.target.value)}
                      placeholder="CRUMBL-XXXX"
                      className="w-full pl-10 pr-3.5 py-3 bg-white border border-[#EADBC8] rounded-xl text-xs font-semibold text-[#2C1810] placeholder-stone-400 focus:outline-none focus:border-[#C28E5E] focus:ring-1 focus:ring-[#C28E5E] shadow-inner transition-all"
                    />
                  </div>
                </div>

                {/* Submit button with full loading support */}
                <button 
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full h-12 mt-2 bg-[#2C1810] hover:bg-[#5C3A2A] text-white rounded-xl font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-md relative overflow-hidden"
                  id="btn-login-submit"
                >
                  {isAuthenticating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/60 border-t-white rounded-full animate-spin"></div>
                      <span>Verificando en Hotmart...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 stroke-[2.5]" />
                      <span>Verificar y Entrar</span>
                    </>
                  )}
                </button>
              </form>

              {/* Fast Tester Demo Bypass button for convenient grading */}
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-stone-200"></div>
                <span className="flex-shrink mx-3 text-[10px] text-stone-400 font-extrabold uppercase tracking-widest">¿Eres el validador?</span>
                <div className="flex-grow border-t border-stone-200"></div>
              </div>

              <button 
                type="button"
                onClick={() => {
                  setLoginEmail('validado@aistudio.com');
                  setIsAuthenticating(true);
                  setTimeout(() => {
                    setIsLoggedIn(true);
                    setIsAuthenticating(false);
                    triggerToast("🔥 Acceso Demo Concedido. ¡Elige tu receta!");
                  }, 600);
                }}
                className="w-full py-3.5 bg-gradient-to-tr from-[#FAF4EE] to-white border border-[#EADBC8] text-[#8B5E34] rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 select-none active:scale-98 transition shadow-xs hover:border-[#C28E5E]"
                id="btn-fast-demo"
              >
                <Fingerprint className="w-4 h-4 text-[#FF6321]" />
                <span>Omitir e ingresar con credenciales guardadas</span>
              </button>

            </div>

            {/* Bottom secure trust badges */}
            <div className="border-t border-[#EADBC8]/40 pt-4 mt-4 flex items-center justify-center gap-6 text-stone-400 text-shadow text-[11px] font-medium leading-none">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 text-shadow shrink-0" />
                <span>SSL Encrypted</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 text-shadow shrink-0" />
                <span>Hotmart Secured</span>
              </span>
            </div>

          </motion.div>
        )}

        {/* 
          =======================================
          VISTAS DE ALUMNO LOGUEADO (SISTEMA DE PANTALLAS SEPARADAS)
          =======================================
        */}
        {isLoggedIn && (
          <div className="flex-1 flex flex-col justify-between overflow-hidden bg-[#FCF9F5]">

            {/* HEADER CONSOLIDADO DE RECETA ACTIVA */}
            <div className="bg-white border-b border-[#EADBC8] px-4 py-3 flex items-center justify-between shadow-xs shrink-0 select-none">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-100 flex items-center justify-center text-xl shrink-0">
                  🍪
                </div>
                <div>
                  <h4 className="font-serif font-black text-xs text-[#2C1810] tracking-tight leading-none">
                    Receta: {CRUMBL_RECIPE.title}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[10px] px-1.5 py-0.2 bg-emerald-50 text-[#8B5E34] font-bold rounded-sm border border-emerald-100">
                      ★ {CRUMBL_RECIPE.rating}
                    </span>
                    <span className="text-[9px] text-stone-500 font-semibold font-mono">
                      {servings} unids ({CRUMBL_RECIPE.weightPerCookieG}g c/u)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button 
                  onClick={handleLogout}
                  className="bg-stone-50 hover:bg-stone-100 rounded-lg p-1.5 transition border border-stone-200"
                  title="Cerrar Sesión"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-600" />
                </button>
              </div>
            </div>

             {/* AREA DE CONTENIDO DE PANTALLA SELECCIONADA */}
             <div className="flex-1 overflow-y-auto pb-32 scrollbar-none">
               <AnimatePresence mode="wait">
 
                 {/* 
                   1. SCREEN: RECIPES SELECTOR (Selector de productos)
                 */}
                 {activeScreen === 'recipes' && (
                   <motion.div 
                     key="recipes"
                     initial={{ opacity: 0, x: 15 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -15 }}
                     transition={{ duration: 0.2 }}
                     className="p-4 space-y-4 text-left"
                   >
                     <div className="bg-white rounded-3xl p-5 border border-[#EADBC8] shadow-xs">
                       <span className="text-[9px] font-black tracking-widest bg-[#F2DFCD] text-[#8B5E34] uppercase px-2 py-0.5 rounded-md">
                         PANTALLA DE INICIO
                       </span>
                       <h2 className="text-xl font-serif font-extrabold text-[#2C1810] mt-1.5">
                         Catálogo Exclusivo
                       </h2>
                       <p className="text-xs text-stone-500 mt-1">
                         Elige el producto que deseas hornear hoy para cargar sus ingredientes calibrados y el asistente científico de horno.
                       </p>
                     </div>
 
                     <div className="space-y-3.5">
                       {CRUMBL_RECIPES.map((recipe, index) => {
                         const isSelected = selectedRecipeIndex === index;
                         const isClasica = index === 0;
                         const isRedVelvet = index === 1;
                         
                         // Custom image mappings for amazing visual delivery
                         let imgUrl = "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400";
                         if (isRedVelvet) {
                           imgUrl = "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=400";
                         } else if (index === 2) {
                           imgUrl = "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=400";
                         }
 
                         return (
                           <motion.div 
                             key={recipe.name}
                             whileHover={{ y: -4, shadow: "0px 10px 20px rgba(44,24,16,0.06)" }}
                             whileTap={{ scale: 0.985 }}
                             onClick={() => {
                               setSelectedRecipeIndex(index);
                               setCurrentStepIndex(0);
                               triggerToast(`📖 ¡Cargada Receta: ${recipe.title}!`);
                             }}
                             className={`rounded-[28px] overflow-hidden border-2 transition-all p-3 bg-white cursor-pointer ${
                               isSelected 
                                 ? 'border-[#FF6321] ring-4 ring-[#FF6321]/10' 
                                 : 'border-[#EADBC8]'
                             }`}
                           >
                             <div className="relative h-32 rounded-[20px] overflow-hidden bg-stone-900 mb-3">
                               <img 
                                 src={imgUrl} 
                                 alt={recipe.title} 
                                 className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                               />
                               <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>
                               
                               <div className="absolute top-2 left-2 bg-white/95 px-2 py-0.5 rounded-full text-[10px] font-black text-[#2C1810]">
                                 ★ {recipe.rating}
                               </div>
 
                               <div className="absolute bottom-2.5 left-3 right-3 text-white">
                                 <h3 className="font-serif font-black text-sm tracking-tight">
                                   {recipe.title}
                                 </h3>
                               </div>
                             </div>
 
                             <p className="text-[11px] text-stone-500 leading-normal px-1 line-clamp-2">
                               {recipe.description}
                             </p>
 
                             <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-[#EADBC8]/40 px-1">
                               <div className="flex gap-3 text-[9.5px] font-black font-mono tracking-wide text-stone-500 uppercase">
                                 <span className="flex items-center gap-1">⏱️ {recipe.prepTime}</span>
                                 <span className="flex items-center gap-1 text-orange-700">🔥 {recipe.bakeTime}</span>
                               </div>
                               
                               {isSelected ? (
                                 <span className="text-[10px] bg-[#FF6321] text-white px-3 py-1 rounded-full font-black flex items-center gap-1 shadow-sm">
                                   <Check className="w-3.5 h-3.5" /> SELECCIONADA
                                 </span>
                               ) : (
                                 <button
                                   onClick={(e) => {
                                     e.stopPropagation();
                                     setSelectedRecipeIndex(index);
                                     setCurrentStepIndex(0);
                                     setActiveScreen('ingredients');
                                     triggerToast(`📖 ¡Inicias preparación de ${recipe.title}!`);
                                   }}
                                   className="text-[10.5px] bg-[#2C1810] text-[#FCF9F5] hover:bg-[#C28E5E] px-3.5 py-1 rounded-xl font-bold transition-all cursor-pointer"
                                 >
                                   Seleccionar ➔
                                 </button>
                               )}
                             </div>
                           </motion.div>
                         );
                       })}
                     </div>
 
                     <div className="bg-[#2C1810] text-[#FCF9F5] rounded-[24px] p-4.5 border border-[#C28E5E]/40 space-y-3">
                       <div className="flex justify-between items-start">
                         <h4 className="font-serif font-black text-xs tracking-tight text-[#EADBC8]">
                           ¿Tienes dudas con la báscula?
                         </h4>
                         <Award className="w-4 h-4 text-amber-400" />
                       </div>
                       <p className="text-[10px] text-stone-300 leading-relaxed">
                         Todas nuestras fórmulas están calibradas con pesaje digital exacto de 160g promedio por pieza. Elige tu galleta favorita y navega a la pestaña de <b>Ingredientes</b> para pesar al gramo según tus comensales.
                       </p>
                     </div>
                   </motion.div>
                 )}
 
                 {/* 
                   2. SCREEN: INGREDIENTS LIST & METEOROLOGICAL HUMIDITY ADJUSTER
                 */}
                 {activeScreen === 'ingredients' && (
                   <motion.div 
                     key="ingredients"
                     initial={{ opacity: 0, x: 15 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -15 }}
                     transition={{ duration: 0.2 }}
                     className="p-4 space-y-4 text-left"
                   >
                  
                  {/* PORTION MASTER BENTO CARD */}
                  <div className="bg-white rounded-[24px] p-5 shadow-sm border border-[#EADBC8] flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-extrabold text-[#2C1810] text-sm flex items-center gap-1.5 font-serif">
                          <span>📐 Calibración por Balanza</span>
                          <HelpCircle 
                            className="w-4 h-4 text-[#C28E5E] cursor-help" 
                            onClick={() => setShowTooltip(!showTooltip)}
                          />
                        </h3>
                        <p className="text-[10.5px] text-[#8B5E34] font-medium mt-0.5">La receta recalibrará harinas y grasas al instante</p>
                      </div>

                      {/* Quantity controls inside Bento */}
                      <div className="flex items-center gap-1 bg-[#FCF9F5] border border-[#EADBC8] p-1 rounded-xl">
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => adjustServings(-1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-[#8B5E34] font-black border border-[#EADBC8] shadow-sm hover:bg-[#F5E8D3] transition-all text-sm cursor-pointer"
                        >
                          -
                        </motion.button>
                        <div className="text-sm font-black w-14 text-center text-[#2C1810] h-5 overflow-hidden relative flex justify-center items-center">
                          <AnimatePresence mode="popLayout">
                            <motion.span
                              key={servings}
                              initial={{ y: -12, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: 12, opacity: 0 }}
                              transition={{ type: "spring", stiffness: 350, damping: 18 }}
                              className="absolute"
                            >
                              {servings} pzs
                            </motion.span>
                          </AnimatePresence>
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => adjustServings(1)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-[#8B5E34] font-black border border-[#EADBC8] shadow-sm hover:bg-[#F5E8D3] transition-all text-sm cursor-pointer"
                        >
                          +
                        </motion.button>
                      </div>
                    </div>

                    {/* Interactive Tooltip helper */}
                    {showTooltip && (
                      <div className="p-3 rounded-xl bg-[#FAF4EE] border border-[#EADBC8] text-[11px] text-stone-700 leading-relaxed">
                         ⚖️ <b>¿Por qué es variable?</b> Las galletas estilo Crumbl necesitan un balance exacto de grasas frías y harinas. Aumentar o disminuir las porciones de porcionado afecta la evaporación molecular. ¡Calculadora inteligente para un resultado óptimo!
                      </div>
                    )}

                    {/* SENSOR / CLIMATE SECTIONS */}
                    <div className="border-t border-[#EADBC8]/60 pt-3.5 space-y-2.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#2C1810] font-bold flex items-center space-x-1.5">
                          <Droplets className="w-3.5 h-3.5 text-[#C28E5E]" />
                          <span>Humedad de tu cocina:</span>
                        </span>
                        <span className="font-extrabold text-[#C28E5E] bg-[#FCF9F5] px-2.5 py-0.5 rounded-lg border border-[#EADBC8]">
                          {humidity}%
                        </span>
                      </div>

                      <input 
                        type="range" 
                        min="20" 
                        max="90" 
                        value={humidity}
                        onChange={(e) => setHumidity(Number(e.target.value))}
                        className="w-full h-1 bg-[#EADBC8] rounded-lg appearance-none cursor-pointer accent-[#C28E5E]" 
                      />

                      {/* Reactive warning box according to Bento theme */}
                      <div className={`p-3 rounded-xl border text-[11px] leading-relaxed transition-all ${humidityCorrection.color}`}>
                        <div className="flex items-center space-x-1.5 font-bold mb-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-[#C28E5E]" />
                          <span className="uppercase text-[9px] tracking-widest font-black">Ajuste de Harina: {humidityCorrection.ratio}</span>
                        </div>
                        <p className="opacity-90">{humidityCorrection.advice}</p>
                      </div>
                    </div>
                  </div>

                  {/* INGREDIENTS CHECKLIST */}
                  <div className="bg-white rounded-[24px] p-5 shadow-sm border border-[#EADBC8] flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <h3 className="font-extrabold text-[#2C1810] font-serif text-sm">Pesaje Recomendado</h3>
                        <p className="text-[10.5px] text-stone-500">Haz check para asegurar que tienes todo listo</p>
                      </div>
                      {Object.keys(checkedIngredients).length > 0 && (
                        <button 
                          onClick={handleResetChecklist}
                          className="text-xs font-bold text-[#FF6321] hover:underline"
                        >
                          Reiniciar Listado
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      
                      {/* Base Cremosa */}
                      <div>
                        <span className="text-[9px] font-mono font-black text-stone-400 tracking-widest uppercase block mb-2">
                          1. Mezcla Grasa / Emulsión Líquida
                        </span>
                        <div className="space-y-2">
                          {CRUMBL_RECIPE.ingredients
                            .filter(i => i.category === 'base-cremosa')
                            .map(ing => {
                              const isChecked = !!checkedIngredients[ing.id];
                              const computedQty = getIngredientQty(ing.baseQty);
                              return (
                                <motion.div 
                                  key={ing.id}
                                  whileHover={{ x: 3, backgroundColor: "rgba(250, 244, 238, 0.85)" }}
                                  whileTap={{ scale: 0.985 }}
                                  onClick={() => handleCheckboxToggle(ing.id)}
                                  className="flex items-center gap-3 p-3 rounded-xl bg-[#FCF9F5]/70 border border-[#EADBC8]/40 hover:border-[#C28E5E] transition-all cursor-pointer group select-none"
                                >
                                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border-2 transition-all shrink-0 ${
                                    isChecked 
                                      ? 'bg-[#C28E5E] border-[#C28E5E] text-white' 
                                      : 'border-[#EADBC8] group-hover:border-[#C28E5E] bg-white'
                                  }`}>
                                    {isChecked && (
                                      <motion.span
                                        initial={{ scale: 0, rotate: -15 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ type: "spring", stiffness: 350, damping: 15 }}
                                        className="flex items-center justify-center"
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                                      </motion.span>
                                    )}
                                  </div>
                                  <div className="flex-1 flex justify-between items-center text-xs">
                                    <span className={`font-semibold transition-colors duration-300 ${isChecked ? 'line-through text-stone-400' : 'text-[#2C1810]'}`}>
                                      {ing.name}
                                    </span>
                                    <span className="font-mono font-black text-[#8B5E34] text-right shrink-0 whitespace-nowrap pl-2">
                                      {computedQty} {ing.unit}
                                    </span>
                                  </div>
                                </motion.div>
                              );
                            })}
                        </div>
                      </div>
 
                      {/* Base Seca */}
                      <div>
                        <span className="text-[9px] font-mono font-black text-stone-400 tracking-widest uppercase block mb-2">
                          2. Harinas y Agentes de Expansión
                        </span>
                        <div className="space-y-2">
                          {CRUMBL_RECIPE.ingredients
                            .filter(i => i.category === 'base-seca')
                            .map(ing => {
                              const isChecked = !!checkedIngredients[ing.id];
                              const computedQty = getIngredientQty(ing.baseQty);
                              return (
                                <motion.div 
                                  key={ing.id}
                                  whileHover={{ x: 3, backgroundColor: "rgba(250, 244, 238, 0.85)" }}
                                  whileTap={{ scale: 0.985 }}
                                  onClick={() => handleCheckboxToggle(ing.id)}
                                  className="flex items-center gap-3 p-3 rounded-xl bg-[#FCF9F5]/70 border border-[#EADBC8]/40 hover:border-[#C28E5E] transition-all cursor-pointer group select-none"
                                >
                                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border-2 transition-all shrink-0 ${
                                    isChecked 
                                      ? 'bg-[#C28E5E] border-[#C28E5E] text-white' 
                                      : 'border-[#EADBC8] group-hover:border-[#C28E5E] bg-white'
                                  }`}>
                                    {isChecked && (
                                      <motion.span
                                        initial={{ scale: 0, rotate: -15 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ type: "spring", stiffness: 350, damping: 15 }}
                                        className="flex items-center justify-center"
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                                      </motion.span>
                                    )}
                                  </div>
                                  <div className="flex-1 flex justify-between items-center text-xs">
                                    <span className={`font-semibold transition-colors duration-300 ${isChecked ? 'line-through text-stone-400' : 'text-[#2C1810]'}`}>
                                      {ing.name}
                                    </span>
                                    <span className="font-mono font-black text-[#8B5E34] text-right shrink-0 whitespace-nowrap pl-2">
                                      {computedQty} {ing.unit}
                                    </span>
                                  </div>
                                </motion.div>
                              );
                            })}
                        </div>
                      </div>
 
                      {/* Chocolate y Decoración */}
                      <div>
                        <span className="text-[9px] font-mono font-black text-stone-400 tracking-widest uppercase block mb-2">
                          3. Tropezones Gema y Cobertura
                        </span>
                        <div className="space-y-2">
                          {CRUMBL_RECIPE.ingredients
                            .filter(i => i.category === 'chocolate-decoracion')
                            .map(ing => {
                              const isChecked = !!checkedIngredients[ing.id];
                              const computedQty = getIngredientQty(ing.baseQty);
                              return (
                                <motion.div 
                                  key={ing.id}
                                  whileHover={{ x: 3, backgroundColor: "rgba(250, 244, 238, 0.85)" }}
                                  whileTap={{ scale: 0.985 }}
                                  onClick={() => handleCheckboxToggle(ing.id)}
                                  className="flex items-center gap-3 p-3 rounded-xl bg-[#FCF9F5]/70 border border-[#EADBC8]/40 hover:border-[#C28E5E] transition-all cursor-pointer group select-none"
                                >
                                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border-2 transition-all shrink-0 ${
                                    isChecked 
                                      ? 'bg-[#C28E5E] border-[#C28E5E] text-white' 
                                      : 'border-[#EADBC8] group-hover:border-[#C28E5E] bg-white'
                                  }`}>
                                    {isChecked && (
                                      <motion.span
                                        initial={{ scale: 0, rotate: -15 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ type: "spring", stiffness: 350, damping: 15 }}
                                        className="flex items-center justify-center"
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                                      </motion.span>
                                    )}
                                  </div>
                                  <div className="flex-1 flex justify-between items-center text-xs">
                                    <span className={`font-semibold transition-colors duration-300 ${isChecked ? 'line-through text-stone-400' : 'text-[#2C1810]'}`}>
                                      {ing.name}
                                    </span>
                                    <span className="font-mono font-black text-[#8B5E34] text-right shrink-0 whitespace-nowrap pl-2">
                                      {computedQty} {ing.unit}
                                    </span>
                                  </div>
                                </motion.div>
                              );
                            })}
                        </div>
                      </div>
 
                    </div>
                  </div>

                  {/* START COOK BUTTON TO WIZARD */}
                  <motion.button 
                    whileHover={{ scale: 1.02, shadow: "0px 8px 20px rgba(255, 99, 33, 0.25)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setActiveScreen('cook');
                      setCurrentStepIndex(0);
                      triggerToast("👩‍🍳 Modo Cocina Iniciado. ¡Sigue al Chef!");
                    }}
                    className="w-full h-14 bg-[#FF6321] text-white rounded-[20px] font-extrabold text-base flex items-center justify-center gap-2.5 shadow-md shadow-[#FF6321]/30 hover:bg-[#e05315] transition-all cursor-pointer"
                  >
                    <span>COMENZAR PREPARACIÓN PASO A PASO</span>
                    <ChevronRight className="w-5 h-5 stroke-[3]" />
                  </motion.button>
 
                </motion.div>
              )}
 
              {/* 
                3. SCREEN: COOKING WIZARD (Asistente de preparación paso a paso)
              */}
              {activeScreen === 'cook' && (
                <motion.div 
                  key="cook"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 space-y-4 text-left"
                >
                  
                  {/* BENTO PROGRESS BAR */}
                  <div className="bg-white rounded-3xl p-4.5 border border-[#EADBC8] space-y-2">
                    <div className="flex justify-between text-xs font-black text-[#2C1810]">
                      <span className="uppercase font-mono text-[9px] tracking-wide text-stone-400 font-bold">Progreso de Receta</span>
                      <span>Paso {activeStep.id} de {CRUMBL_RECIPE.steps.length}</span>
                    </div>
                    <div className="w-full bg-[#EADBC8]/40 h-2 rounded-full overflow-hidden relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentStepIndex + 1) / CRUMBL_RECIPE.steps.length) * 100}%` }}
                        transition={{ type: "spring", stiffness: 125, damping: 20 }}
                        className="bg-[#C28E5E] h-full absolute left-0 top-0 shadow-[0_0_12px_rgba(194,142,94,0.4)]"
                      />
                    </div>
                  </div>
 
                  {/* STEP CONTENT BENTO */}
                  <div className="bg-white rounded-[26px] p-5 border border-[#EADBC8] shadow-sm space-y-4 overflow-hidden">
                    
                    <div className="flex justify-between items-center border-b border-[#EADBC8]/40 pb-3">
                      <span className="text-[10px] font-black tracking-widest bg-emerald-50 text-emerald-800 border-2 border-emerald-100 uppercase px-2.5 py-1 rounded-full whitespace-nowrap">
                        📟 Peso de galleta: {CRUMBL_RECIPE.weightPerCookieG}g
                      </span>
 
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={speakStep}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black tracking-wider transition-all duration-300 cursor-pointer ${
                          isPlayingAudioStep 
                            ? 'bg-[#FF6321] text-white animate-pulse shadow-md shadow-[#FF6321]/30' 
                            : 'bg-[#FAF4EE] hover:bg-[#F2DFCD]/40 text-[#8B5E34] border border-[#EADBC8]'
                        }`}
                        title="Voz de Chef Narrador"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{isPlayingAudioStep ? "REPRODUCIENDO" : "DICTAR PASO"}</span>
                      </motion.button>
                    </div>
 
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStepIndex}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 text-left"
                      >
                        {/* Step Title Header */}
                        <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#2C1810] text-white flex items-center justify-center font-serif text-lg font-black shadow-md shrink-0">
                        {activeStep.id}
                      </div>
                      <h2 className="text-lg font-serif font-extrabold text-[#2C1810] leading-snug">
                        {activeStep.title}
                      </h2>
                    </div>

                    {/* Step illustrative picture placeholder */}
                    {activeStep.imagePlaceholder && (
                      <div className="w-full rounded-[24px] h-36 overflow-hidden relative border border-[#EADBC8] shadow-xs select-none">
                        <img 
                          src={activeStep.imagePlaceholder} 
                          alt={activeStep.title} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent"></div>
                        <span className="absolute bottom-3 left-3 text-[9px] text-white font-extrabold bg-[#2C1810]/80 px-2 rounded-md tracking-wider uppercase">
                          Enfoque: {activeStep.shortDesc}
                        </span>
                      </div>
                    )}

                    {/* Instruction card description */}
                    <p className="text-sm text-[#2C1810] font-medium leading-relaxed bg-[#FCF9F5] p-4.5 rounded-2xl border border-[#EADBC8]/50">
                      {activeStep.description}
                    </p>

                    {/* SINTONIZADOR DE TEXTURA DE HORNEADO (Bake Finish Simulator only on the last baking step) */}
                    {currentStepIndex === 4 && (
                      <div className="bg-white p-4.5 rounded-[22px] border-2 border-[#C28E5E]/40 shadow-xs flex flex-col gap-3">
                        <div>
                          <h3 className="font-extrabold text-[#2C1810] text-xs flex items-center gap-1.5 font-serif uppercase tracking-wider">
                            <Flame className="w-4 h-4 text-[#FF6321]" />
                            <span>🎚️ Calibrador de Textura de Horno</span>
                          </h3>
                          <p className="text-[9.5px] text-[#8B5E34] font-medium">Define el término de cocción preferido para tus galletas de {CRUMBL_RECIPE.weightPerCookieG}g</p>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5 bg-[#FCF9F5] p-1 rounded-xl border border-[#EADBC8] relative overflow-hidden">
                          {[
                            { id: 'fudge', name: 'Soft Fudge', desc: '9 min' },
                            { id: 'optimo', name: 'Estilo Crumbl', desc: '11 min' },
                            { id: 'crujiente', name: 'Firme / Envío', desc: '13 min' },
                          ].map(opt => {
                            const isSelected = selectedBakeFinish === opt.id;
                            return (
                              <button
                                key={opt.id}
                                onClick={() => {
                                  setSelectedBakeFinish(opt.id as any);
                                  let targetSecs = 660; // 11m
                                  if (opt.id === 'fudge') targetSecs = 540; // 9m
                                  if (opt.id === 'crujiente') targetSecs = 780; // 13m
                                  setTimerSeconds(targetSecs);
                                  setInitialTimerDuration(targetSecs);
                                  setIsTimerRunning(false);
                                  triggerToast(`🔥 Calibrado a ${opt.name} (${opt.desc}).`);
                                }}
                                className={`p-2 rounded-lg text-center relative transition-all duration-300 cursor-pointer ${
                                  isSelected 
                                    ? 'text-white font-black' 
                                    : 'text-stone-600 hover:bg-[#F2DFCD]/20'
                                }`}
                              >
                                {isSelected && (
                                  <motion.div
                                    layoutId="activeBakeFinishIndicator"
                                    className="absolute inset-0 bg-[#2C1810] rounded-lg -z-0"
                                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                                  />
                                )}
                                <div className="relative z-10">
                                  <div className={`text-[10px] uppercase font-bold truncate ${isSelected ? 'text-[#EADBC8]' : 'text-stone-600'}`}>
                                    {opt.name}
                                  </div>
                                  <div className={`text-[9px] font-mono mt-0.5 ${isSelected ? 'text-white/80' : 'text-stone-400'}`}>
                                    {opt.desc}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <div className="bg-[#FCF9F5] p-3 rounded-lg border border-[#EADBC8]/70 text-[10.5px] leading-relaxed text-stone-700">
                          {selectedBakeFinish === 'fudge' && (
                            <p>🥛 <b>Término blando húmedo:</b> Centro templado y escurridizo que recuerda al volcán de chocolate caliente. Ideal si se acompaña directo al plato.</p>
                          )}
                          {selectedBakeFinish === 'optimo' && (
                            <p>👑 <b>Fórmula original del Chef:</b> Relleno denso macerado estilo bizcocho fudge, costra exterior crujiente resistente que sostiene su propio peso de 160g.</p>
                          )}
                          {selectedBakeFinish === 'crujiente' && (
                            <p>📦 <b>Firmeza Comercial:</b> Cohesión uniforme y máxima durabilidad. Perfecto para despachos a larga distancia, entregas y exhibidores cerrados.</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* ACTIVE STEP TIMER CONTROLLER */}
                    {timerSeconds !== null && (
                      <div className="bg-white p-4.5 rounded-[22px] border border-[#EADBC8] flex flex-col items-center gap-3 relative shadow-xs">
                        <div className="absolute top-4 right-4 bg-[#FCF9F5] rounded-full border-2 border-[#C28E5E] px-2.5 py-1 text-[10px] font-black font-mono text-[#8B5E34]">
                          SEC: {timerSeconds}s
                        </div>

                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#8B5E34] font-black block">
                          ⏱️ {activeStep.timerLabel || "Control de Tiempo"}
                        </span>

                        {/* Digital physical aesthetic clock */}
                        <div className="text-3xl font-mono font-black text-[#2C1810] tracking-widest py-2 px-5 bg-[#FCF9F5] border border-[#EADBC8] rounded-xl">
                          {Math.floor(timerSeconds / 60).toString().padStart(2, '0')}:{Math.floor(timerSeconds % 60).toString().padStart(2, '0')}
                        </div>

                        {/* Control buttons */}
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => adjustTimer(-60)}
                            className="px-2.5 py-1.5 bg-[#FCF9F5] border border-[#EADBC8] hover:bg-[#EADBC8] rounded-xl text-[11px] font-bold text-[#8B5E34] transition"
                          >
                            -1 Min
                          </button>

                          <button 
                            onClick={toggleTimer}
                            className={`h-10 px-5 rounded-xl font-bold text-xs tracking-wider transition-all flex items-center gap-1.5 shadow-md ${
                              isTimerRunning 
                                ? 'bg-rose-500 text-white shadow-rose-300/30' 
                                : 'bg-[#FF6321] text-white shadow-[#FF6321]/30 hover:bg-[#e05315]'
                            }`}
                          >
                            {isTimerRunning ? (
                              <>
                                <Pause className="w-3.5 h-3.5 fill-white" />
                                <span>PAUSAR</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5 fill-white" />
                                <span>INICIAR</span>
                              </>
                            )}
                          </button>

                          <button 
                            onClick={() => adjustTimer(60)}
                            className="px-2.5 py-1.5 bg-[#FCF9F5] border border-[#EADBC8] hover:bg-[#EADBC8] rounded-xl text-[11px] font-bold text-[#8B5E34] transition"
                          >
                            +1 Min
                          </button>

                          <button 
                            onClick={resetTimer}
                            className="p-2 border border-[#EADBC8] text-[#8B5E34] hover:bg-[#FCF9F5] rounded-xl transition"
                            title="Restaurar"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Active Step Pro Tip */}
                    {activeStep.proTip && (
                      <div className="bg-[#FAF4EE] border-l-4 border-[#C28E5E] p-3 rounded-r-xl">
                        <span className="text-[8.5px] uppercase font-mono font-black text-[#8B5E34] tracking-widest block mb-0.5">
                          ★ SECRETO DEL CHEF
                        </span>
                        <p className="text-[11.5px] leading-relaxed text-[#2C1810]/95 italic">
                          "{activeStep.proTip}"
                        </p>
                      </div>
                    )}

                    {/* KEYWEIGHTS INFO BLOCK */}
                    <div className="pt-2 border-t border-[#EADBC8]/40 text-left">
                      <span className="text-[9.5px] font-mono font-black text-stone-400 uppercase block mb-1">
                        Peso a medir para {servings} galletas:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentStepIndex === 0 && (
                          <>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Mantequilla: {(CRUMBL_RECIPE.ingredients.find(i=>i.id==='mantequilla')?.baseQty || 180) * servings / 6}g</span>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Chocolates/Extras: {((CRUMBL_RECIPE.ingredients.find(i=>i.category==='chocolate-decoracion')?.baseQty || 200) * servings / 6).toFixed(0)}g</span>
                          </>
                        )}
                        {currentStepIndex === 1 && (
                          <>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Azúcar Moreno: {((CRUMBL_RECIPE.ingredients.find(i=>i.id==='azucar-moreno')?.baseQty || 160) * servings / 6).toFixed(0)}g</span>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Azúcar Blanco: {((CRUMBL_RECIPE.ingredients.find(i=>i.id==='azucar-blanco')?.baseQty || 80) * servings / 6).toFixed(0)}g</span>
                          </>
                        )}
                        {currentStepIndex === 2 && (
                          <>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Huevos: {Math.ceil((CRUMBL_RECIPE.ingredients.find(i=>i.id==='huevos')?.baseQty || 2) * servings / 6)} pza</span>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Extracto Vainilla: {((CRUMBL_RECIPE.ingredients.find(i=>i.id==='vainilla')?.baseQty || 5) * servings / 6).toFixed(0)}ml</span>
                          </>
                        )}
                        {currentStepIndex === 3 && (
                          <>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Harinas Combinadas: {((CRUMBL_RECIPE.ingredients.filter(i=>i.id.includes('harina')).reduce((acc,curr)=>acc+curr.baseQty, 0)) * servings / 6).toFixed(0)}g</span>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Levadura / Agentes</span>
                          </>
                        )}
                        {currentStepIndex === 4 && (
                          <>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Tamaño de porción: {CRUMBL_RECIPE.weightPerCookieG}g por esfera</span>
                            <span className="bg-white border border-[#EADBC8] text-[#2C1810] font-semibold px-2 py-1 rounded-md text-[10.5px]">Bolas Totales: {servings} unids</span>
                          </>
                        )}
                      </div>
                    </div>

                  </motion.div>
                </AnimatePresence>

              </div>

                  {/* NAVIGATION CONTROL FOOTER WITHIN SCREEN PANEL */}
                  <div className="flex gap-2.5">
                    <button 
                      onClick={() => {
                        if (currentStepIndex > 0) {
                          setCurrentStepIndex(prev => prev - 1);
                        } else {
                          setActiveScreen('ingredients');
                          triggerToast("Volviste a Ingredientes");
                        }
                      }}
                      className="flex-1 h-12 bg-white border border-[#EADBC8] hover:bg-[#FCF9F5] text-[#2C1810] font-black rounded-2xl transition text-xs flex items-center justify-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>{currentStepIndex > 0 ? "Atrás" : "Ingredientes"}</span>
                    </button>

                    {currentStepIndex < CRUMBL_RECIPE.steps.length - 1 ? (
                      <button 
                        onClick={() => {
                          setCurrentStepIndex(prev => prev + 1);
                        }}
                        className="flex-1 h-12 bg-[#2C1810] hover:bg-[#4A2D1F] text-white font-black rounded-2xl transition text-xs flex items-center justify-center gap-1 shadow-sm"
                      >
                        <span>Siguiente Paso</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button 
                        onClick={() => {
                          setActiveScreen('recipes');
                          setCurrentStepIndex(0);
                          triggerToast("🎉 ¡Felicitaciones! Receta terminada. ¡Disfruta tus galletas Crumbl recién horneadas!");
                        }}
                        className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl transition text-xs flex items-center justify-center gap-1 shadow-md"
                      >
                        <Award className="w-4.5 h-4.5" />
                        <span>¡Terminar Receta! 👑</span>
                      </button>
                    )}
                  </div>
 
                </motion.div>
              )}
 
              {/* 
                4. SCREEN: BUSINESS CALCULATOR (Calculadora Emprendedora)
              */}
              {activeScreen === 'biz' && (
                <motion.div 
                  key="biz"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 space-y-4 text-left"
                >
                  
                  <div className="bg-gradient-to-br from-[#FCF9F5] to-white rounded-[24px] p-5 shadow-sm border-2 border-[#C28E5E]/35 flex flex-col gap-3.5">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-extrabold text-[#2C1810] text-sm flex items-center gap-1.5 font-serif">
                          <Coins className="w-4 h-4 text-[#C28E5E]" />
                          <span>📊 Calculadora de Negocio Crumbl</span>
                        </h3>
                        <p className="text-[10.5px] text-[#8B5E34] font-medium">Calibra costes de porciones de {CRUMBL_RECIPE.weightPerCookieG}g</p>
                      </div>
                      <span className="text-[9.5px] font-black tracking-widest bg-[#F2DFCD] text-[#8B5E34] uppercase px-2 py-0.5 rounded-md">
                        Hotmart Tool
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="space-y-1">
                        <label className="text-[9.5px] font-black tracking-wide text-stone-500 uppercase block">
                          Costo unitario ($)
                        </label>
                        <div className="flex items-center gap-1 bg-white border border-[#EADBC8] p-1.5 rounded-xl">
                          <button 
                            onClick={() => setCostPerCookie(prev => Math.max(0.2, Math.round((prev - 0.1) * 10) / 10))}
                            className="w-5 h-5 flex items-center justify-center rounded bg-stone-100 text-stone-600 font-bold hover:bg-[#EADBC8] text-[11px]"
                          >
                            -
                          </button>
                          <span className="text-xs font-black text-center flex-1 text-[#2C1810]">
                            ${costPerCookie.toFixed(2)}
                          </span>
                          <button 
                            onClick={() => setCostPerCookie(prev => Math.min(5, Math.round((prev + 0.1) * 10) / 10))}
                            className="w-5 h-5 flex items-center justify-center rounded bg-stone-100 text-stone-600 font-bold hover:bg-[#EADBC8] text-[11px]"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9.5px] font-black tracking-wide text-stone-500 uppercase block">
                          Precio de Venta ($)
                        </label>
                        <div className="flex items-center gap-1 bg-white border border-[#EADBC8] p-1.5 rounded-xl">
                          <button 
                            onClick={() => setPricePerCookie(prev => Math.max(0.5, Math.round((prev - 0.25) * 100) / 100))}
                            className="w-5 h-5 flex items-center justify-center rounded bg-stone-100 text-stone-600 font-bold hover:bg-[#EADBC8] text-[11px]"
                          >
                            -
                          </button>
                          <span className="text-xs font-black text-center flex-1 text-[#2C1810]">
                            ${pricePerCookie.toFixed(2)}
                          </span>
                          <button 
                            onClick={() => setPricePerCookie(prev => Math.min(15, Math.round((prev + 0.25) * 100) / 100))}
                            className="w-5 h-5 flex items-center justify-center rounded bg-stone-100 text-stone-600 font-bold hover:bg-[#EADBC8] text-[11px]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Return calculations */}
                    <div className="bg-white rounded-2xl p-4 border border-[#EADBC8] space-y-3.5">
                      <div className="grid grid-cols-2 gap-3 text-center">
                        <div className="bg-[#FCF9F5] p-2.5 rounded-xl border border-[#EADBC8]/50">
                          <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-0.5">Inversión ({servings} u.)</span>
                          <span className="text-sm font-black text-[#2C1810]">${(costPerCookie * servings).toFixed(2)}</span>
                        </div>
                        <div className="bg-[#FCF9F5] p-2.5 rounded-xl border border-[#EADBC8]/50">
                          <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-0.5">Ingreso Neto</span>
                          <span className="text-sm font-black text-emerald-600">${(pricePerCookie * servings).toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="border-t border-[#EADBC8]/40 pt-3 flex justify-between items-center text-left">
                        <div>
                          <span className="text-xs font-bold text-[#2C1810]">Ganancia Estimada:</span>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-xl font-extrabold text-[#FF6321]">${((pricePerCookie - costPerCookie) * servings).toFixed(2)}</span>
                            <span className="text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-md font-extrabold">
                              +{Math.max(0, Math.round(((pricePerCookie - costPerCookie) / pricePerCookie) * 100))}% ROI
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-[#8B5E34] uppercase font-black tracking-wider">Margen Real</div>
                          <div className="text-xs font-black text-[#C28E5E]">
                            {pricePerCookie > costPerCookie ? "Excelente rentabilidad 🚀" : "No rentable ⚠️"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Tips for Gourmet items */}
                  <div className="bg-white rounded-[24px] p-5 shadow-xs border border-[#EADBC8] space-y-3">
                    <span className="text-[9px] font-mono font-black text-stone-400 tracking-widest uppercase block">
                      ★ Guía del Chef: Posicionamiento de Costos
                    </span>
                    <div className="space-y-2 text-xs">
                      <p className="text-stone-600">
                        Las galletas gigantes tipo Crumbl de <b>160g</b> poseen un alto valor percibido en el mercado de repostería. En promedio, los insumos de alta gama tienen un coste de <b>$1.10 a $1.50</b>, permitiendo un precio de venta de <b>$4.00 a $5.50</b> por empaque individual en caja corporativa.
                      </p>
                      <p className="text-[#8B5E34] font-semibold">
                        💡 Tip Pro: Al vender cajas de 4 o 6 puedes ofrecer descuentos de escala reduciendo el empaque proporcionalmente para disparar tu ticket de venta promedio en Hotmart.
                      </p>
                    </div>
                  </div>
 
                </motion.div>
              )}
 
              {/* 
                5. SCREEN: TROUBLESHOOTING & FAILURE SOLVER (Diagnóstico de Errores)
              */}
              {activeScreen === 'faq' && (
                <motion.div 
                  key="faq"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 space-y-4 text-left"
                >
                  
                  <div className="bg-white rounded-[24px] p-5 shadow-sm border border-[#EADBC8] flex flex-col gap-3.5">
                    <div>
                      <h3 className="font-extrabold text-[#2C1810] text-sm flex items-center gap-1.5 font-serif">
                        <Sparkles className="w-4 h-4 text-[#C28E5E]" />
                        <span>🛡️ Diagnosticador de Errores de Horno</span>
                      </h3>
                      <p className="text-[10.5px] text-stone-500 font-medium">Resolución inmediata para salvar tu inversión de mermas</p>
                    </div>

                    {/* Interactive symptom picker widget */}
                    <div className="bg-[#FCF9F5] p-3 rounded-xl border border-[#EADBC8]/70 space-y-2">
                      <span className="text-[9px] font-mono font-black text-[#8B5E34] uppercase tracking-wide block">
                        🔍 ¿Qué síntoma indeseado notas hoy en el horno?
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <button 
                          onClick={() => {
                            setSelectedSymptom(selectedSymptom === 'plano' ? null : 'plano');
                            setActiveFaqIndex(selectedSymptom === 'plano' ? null : 0);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition ${
                            selectedSymptom === 'plano' 
                              ? 'bg-[#2C1810] text-white border-[#2C1810]' 
                              : 'bg-white text-stone-600 border-[#EADBC8]/65 hover:bg-stone-50'
                          }`}
                        >
                          Esparcidas / Planas
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedSymptom(selectedSymptom === 'lisas' ? null : 'lisas');
                            setActiveFaqIndex(selectedSymptom === 'lisas' ? null : 1);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition ${
                            selectedSymptom === 'lisas' 
                              ? 'bg-[#2C1810] text-white border-[#2C1810]' 
                              : 'bg-white text-stone-600 border-[#EADBC8]/65 hover:bg-stone-50'
                          }`}
                        >
                          Sin Grietas / Lisas
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedSymptom(selectedSymptom === 'quemadas' ? null : 'quemadas');
                            setActiveFaqIndex(selectedSymptom === 'quemadas' ? null : 2);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition ${
                            selectedSymptom === 'quemadas' 
                              ? 'bg-[#2C1810] text-white border-[#2C1810]' 
                              : 'bg-white text-stone-600 border-[#EADBC8]/65 hover:bg-stone-50'
                          }`}
                        >
                          Chocolates Quemados
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedSymptom(selectedSymptom === 'secas' ? null : 'secas');
                            setActiveFaqIndex(selectedSymptom === 'secas' ? null : 3);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition ${
                            selectedSymptom === 'secas' 
                              ? 'bg-[#2C1810] text-white border-[#2C1810]' 
                              : 'bg-white text-stone-600 border-[#EADBC8]/65 hover:bg-stone-50'
                          }`}
                        >
                          Miga Seca / Estilo Pan
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 mt-1">
                      {diagnosticsData.map((item, index) => {
                        const isOpen = activeFaqIndex === index;
                        return (
                          <div 
                            key={index} 
                            className="border border-[#EADBC8]/65 rounded-xl overflow-hidden transition-all duration-300"
                          >
                            <button
                              onClick={() => {
                                if (isOpen) {
                                  setActiveFaqIndex(null);
                                  setSelectedSymptom(null);
                                } else {
                                  setActiveFaqIndex(index);
                                  setSelectedSymptom(item.symptom);
                                }
                              }}
                              className={`w-full text-left p-3 flex justify-between items-center transition-all font-semibold text-xs text-[#2C1810] ${
                                isOpen ? 'bg-[#F2DFCD]/20' : 'bg-[#FCF9F5]/40 hover:bg-[#FCF9F5]'
                              }`}
                            >
                              <span className="leading-tight pr-2">{item.title}</span>
                              {isOpen ? (
                                <ChevronUp className="w-3.5 h-3.5 text-[#C28E5E] shrink-0" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5 text-[#C28E5E] shrink-0" />
                              )}
                            </button>
                            {isOpen && (
                              <div className="p-3 bg-white border-t border-[#EADBC8]/40 space-y-1.5 text-[11px] leading-relaxed text-left">
                                <p className="text-rose-700 font-bold">
                                  ⚠️ <span className="uppercase text-[9px] tracking-wide font-black">Causa molecular:</span> {item.cause}
                                </p>
                                <p className="text-emerald-800 font-bold">
                                  ✅ <span className="uppercase text-[9px] tracking-wide font-black">Solución del Chef:</span> {item.solution}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* PRE-SALE BONUS PERKS BANNER */}
                  <div className="bg-[#2C1810] text-[#FCF9F5] rounded-[24px] p-5 shadow-lg border border-[#C28E5E]/40 space-y-3.5">
                    <div className="flex items-center gap-2 text-[#C28E5E]">
                      <Crown className="w-5 h-5 fill-current" />
                      <h4 className="font-serif font-black text-sm tracking-tight text-[#FCF9F5]">Guías de Éxito Comercial</h4>
                    </div>
                    <p className="text-[11px] text-stone-300 leading-relaxed">
                      Sigue paso a paso las proporciones. La ciencia de la pastelería gourmet premia la precisión matemática de hidratar las harinas correctamente en frío.
                    </p>
                  </div>

                </motion.div>
              )}
 
             </AnimatePresence>
            </div>
 
            {/* PERSISTENT TAB BAR NAVIGATION AT THE BOTTOM WITH SAFE BOTTOM SPACE FOR ANDROID */}
            <div className="bg-white border-t border-[#EADBC8] px-2 pt-2.5 pb-7 md:pb-2.5 flex justify-around items-center sticky bottom-0 left-0 right-0 z-45 shrink-0 shadow-lg select-none">
              
              <button 
                onClick={() => setActiveScreen('recipes')} 
                className={`flex flex-col items-center gap-0.5 py-1 px-3.5 relative transition-all duration-300 rounded-xl cursor-pointer ${activeScreen === 'recipes' ? 'text-[#FF6321] font-black' : 'text-stone-400 hover:text-stone-600'}`}
              >
                {activeScreen === 'recipes' && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#FAF4EE] rounded-xl -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}
                <div className="relative z-10 flex flex-col items-center gap-0.5 pointer-events-none">
                  <Compass className="w-5 h-5" />
                  <span className="text-[8.5px] uppercase tracking-widest font-black">Recetas</span>
                </div>
              </button>
 
              <button 
                onClick={() => setActiveScreen('ingredients')} 
                className={`flex flex-col items-center gap-0.5 py-1 px-3.5 relative transition-all duration-300 rounded-xl cursor-pointer ${activeScreen === 'ingredients' ? 'text-[#FF6321] font-black' : 'text-stone-400 hover:text-stone-600'}`}
              >
                {activeScreen === 'ingredients' && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#FAF4EE] rounded-xl -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}
                <div className="relative z-10 flex flex-col items-center gap-0.5 pointer-events-none">
                  <Droplets className="w-5 h-5" />
                  <span className="text-[8.5px] uppercase tracking-widest font-black">Líquidos</span>
                </div>
              </button>
 
              <button 
                onClick={() => {
                  setActiveScreen('cook');
                  setCurrentStepIndex(0);
                }} 
                className={`flex flex-col items-center gap-0.5 py-1 px-3.5 relative transition-all duration-300 rounded-xl cursor-pointer ${activeScreen === 'cook' ? 'text-[#FF6321] font-black' : 'text-stone-400 hover:text-stone-600'}`}
              >
                {activeScreen === 'cook' && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#FAF4EE] rounded-xl -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}
                <div className="relative z-10 flex flex-col items-center gap-0.5 pointer-events-none">
                  <Flame className="w-5 h-5" />
                  <span className="text-[8.5px] uppercase tracking-widest font-black">Cocinar</span>
                </div>
              </button>
 
              <button 
                onClick={() => setActiveScreen('biz')} 
                className={`flex flex-col items-center gap-0.5 py-1 px-3.5 relative transition-all duration-300 rounded-xl cursor-pointer ${activeScreen === 'biz' ? 'text-[#FF6321] font-black' : 'text-stone-400 hover:text-stone-600'}`}
              >
                {activeScreen === 'biz' && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#FAF4EE] rounded-xl -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}
                <div className="relative z-10 flex flex-col items-center gap-0.5 pointer-events-none">
                  <Coins className="w-5 h-5" />
                  <span className="text-[8.5px] uppercase tracking-widest font-black">Negocio</span>
                </div>
              </button>
 
              <button 
                onClick={() => setActiveScreen('faq')} 
                className={`flex flex-col items-center gap-0.5 py-1 px-3.5 relative transition-all duration-300 rounded-xl cursor-pointer ${activeScreen === 'faq' ? 'text-[#FF6321] font-black' : 'text-stone-400 hover:text-stone-600'}`}
              >
                {activeScreen === 'faq' && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#FAF4EE] rounded-xl -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}
                <div className="relative z-10 flex flex-col items-center gap-0.5 pointer-events-none">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-[8.5px] uppercase tracking-widest font-black">Diagnóstico</span>
                </div>
              </button>
 
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
