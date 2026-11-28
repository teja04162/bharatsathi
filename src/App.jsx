import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, AudioLines, Check, CheckCircle2, ChevronDown, CircleHelp,
  Clock3, CreditCard, Headphones, History, Lightbulb, LockKeyhole, Mic, MicOff, Moon, RotateCcw,
  Send, Settings2, ShieldCheck, Sun, Volume2, X, Zap
} from "lucide-react";
import { copy, isElectricityIntent, isNo, isYes, languages, normalizeDigits } from "./assistant";

const LOCAL_BILLS = [
  { consumerNumber: "1234567890", customerName: "Ravi Kumar", amount: 850, dueDate: "2026-12-05", status: "Unpaid", provider: "Demo Electricity Board" },
  { consumerNumber: "2345678901", customerName: "Lakshmi Devi", amount: 1240, dueDate: "2026-12-12", status: "Unpaid", provider: "Demo Electricity Board" },
  { consumerNumber: "3456789012", customerName: "Mohammed Irfan", amount: 675, dueDate: "2026-12-18", status: "Unpaid", provider: "Demo Electricity Board" },
  { consumerNumber: "4567890123", customerName: "Meena Srinivasan", amount: 2100, dueDate: "2026-12-22", status: "Paid", provider: "Demo Electricity Board" },
  { consumerNumber: "5678901234", customerName: "Suresh Gowda", amount: 990, dueDate: "2026-12-28", status: "Unpaid", provider: "Demo Electricity Board" }
];
const PAYMENT_KEY = "bharatsathi-demo-payments";
const LANG_KEY = "bharatsathi-language";

function readLocalPayments() {
  try {
    return JSON.parse(localStorage.getItem(PAYMENT_KEY) || "[]");
  } catch {
    return [];
  }
}

function formatDate(value, locale) {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" })
    .format(new Date(`${value}T00:00:00`));
}

function getEnglishSpeech(language, text) {
  const selectedCopy = copy[language] || copy["en-IN"];
  const key = Object.keys(selectedCopy).find(
    (candidate) => typeof selectedCopy[candidate] === "string"
      && selectedCopy[candidate] === text
      && typeof copy["en-IN"][candidate] === "string"
  );
  return key ? copy["en-IN"][key] : text;
}

export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem(LANG_KEY) || "te-IN");
  const [step, setStep] = useState("welcome");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [consumerNumber, setConsumerNumber] = useState("");
  const [bill, setBill] = useState(null);
  const [payment, setPayment] = useState(null);
  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [connectionOnline, setConnectionOnline] = useState(navigator.onLine);
  const [apiAvailable, setApiAvailable] = useState(true);
  const [micAvailable, setMicAvailable] = useState(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
  const [darkMode, setDarkMode] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [lastAssistantText, setLastAssistantText] = useState("");
  const [lastAssistantSpeech, setLastAssistantSpeech] = useState("");
  const [lastTranscript, setLastTranscript] = useState("");
  const [voiceFeedback, setVoiceFeedback] = useState("");
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);
  const t = copy[language] || copy["en-IN"];
  const locale = language;

  const speak = useCallback((text, englishFallbackText = text) => {
    setLastAssistantText(text);
    setLastAssistantSpeech(englishFallbackText);
    if (!("speechSynthesis" in window)) {
      setVoiceFeedback(copy[language]?.speechUnavailable || copy["en-IN"].speechUnavailable);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    const languagePrefix = language.split("-")[0].toLowerCase();
    const voice = voices.find((item) => item.lang.toLowerCase() === language.toLowerCase())
      || voices.find((item) => item.lang.split("-")[0].toLowerCase() === languagePrefix);
    let spokenText = text;
    let selectedVoice = voice;

    if (!selectedVoice) {
      setVoiceFeedback(copy[language]?.speechUnavailable || copy["en-IN"].speechUnavailable);
      const englishVoice = voices.find((item) => item.lang.toLowerCase() === "en-in")
        || voices.find((item) => item.lang.split("-")[0].toLowerCase() === "en")
        || voices.find((item) => item.default);
      const languageName = languages.find((item) => item.code === language)?.english || language;
      if (!englishVoice) return;
      selectedVoice = englishVoice;
      spokenText = englishFallbackText !== text
        ? englishFallbackText
        : `This device has no ${languageName} speech voice. Choose English to hear spoken replies, or install a ${languageName} speech voice in your system settings.`;
    } else {
      setVoiceFeedback("");
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = selectedVoice?.lang || language;
    utterance.voice = selectedVoice || null;
    utterance.rate = 0.9;
    utterance.onerror = () => {
      setVoiceFeedback(copy[language]?.speechPlaybackError || copy["en-IN"].speechPlaybackError);
    };
    window.speechSynthesis.speak(utterance);
  }, [language]);

  const say = useCallback((text, extra = {}, englishSpeech) => {
    setMessages((current) => [...current, {
      id: `${Date.now()}-${Math.random()}`,
      role: "assistant",
      text,
      time: new Date(),
      ...extra
    }]);
    speak(text, englishSpeech || getEnglishSpeech(language, text));
  }, [language, speak]);

  useEffect(() => {
    const online = () => setConnectionOnline(true);
    const offline = () => setConnectionOnline(false);
    window.addEventListener("online", online);
    window.addEventListener("offline", offline);
    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("offline", offline);
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    if (!messages.length) {
      const greeting = copy[language]?.welcome || copy["en-IN"].welcome;
      setMessages([{ id: "welcome", role: "assistant", text: greeting, time: new Date() }]);
      setLastAssistantText(greeting);
    }
  }, [language, messages.length]);

  const addUserMessage = (text) => {
    setLastTranscript(text);
    setMessages((current) => [...current, {
      id: `${Date.now()}-${Math.random()}`,
      role: "user",
      text,
      time: new Date()
    }]);
  };

  const localBill = (number) => {
    const found = LOCAL_BILLS.find((record) => record.consumerNumber === number);
    if (!found) return null;
    const localPayment = readLocalPayments().find((record) => record.consumerNumber === number);
    return { ...found, status: localPayment ? "Paid" : found.status, payment: localPayment || null };
  };

  const retrieveBill = async (number) => {
    let result;
    try {
      const response = await fetch(`/api/bills/${number}`);
      if (response.status === 404) {
        setApiAvailable(true);
        return null;
      }
      if (!response.ok) throw new Error("Bill service unavailable");
      setApiAvailable(true);
      result = await response.json();
    } catch {
      setApiAvailable(false);
      result = localBill(number);
    }
    const localPayment = readLocalPayments().find((record) => record.consumerNumber === number);
    if (result && localPayment) {
      result = { ...result, status: "Paid", payment: localPayment };
    }
    return result;
  };

  const getBill = async (number) => {
    setConsumerNumber(number);
    const result = await retrieveBill(number);
    if (!result) {
      setStep("consumer");
      say(t.notFound);
      return;
    }
    setBill(result);
    setStep(result.status === "Paid" ? "already_paid" : "confirmation");
    if (result.status === "Paid") {
      say(t.paidBillIntro(result), {}, copy["en-IN"].paidBillIntro(result));
    } else {
      say(t.billIntro(result), {}, copy["en-IN"].billIntro(result));
    }
  };

  const beginPayment = async () => {
    if (!consumerNumber || !bill) {
      setStep("consumer");
      say(t.needNumber);
      return;
    }
    if (readLocalPayments().some((record) => record.consumerNumber === consumerNumber)) {
      setProcessing(false);
      setStep("already_paid");
      setBill((current) => ({ ...current, status: "Paid" }));
      say(t.alreadyPaid);
      return;
    }
    setStep("processing");
    setProcessing(true);
    say(t.processing);
    await new Promise((resolve) => window.setTimeout(resolve, 1400));
    let paymentResult;
    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consumerNumber })
      });
      const body = await response.json();
      if (response.status === 409) {
        setBill((current) => ({ ...current, status: "Paid" }));
        setProcessing(false);
        setStep("already_paid");
        say(t.alreadyPaid);
        return;
      }
      if (!response.ok) throw new Error(body.error || "Payment service unavailable");
      setApiAvailable(true);
      paymentResult = body;
    } catch {
      setApiAvailable(false);
      const localPayments = readLocalPayments();
      const existing = localPayments.find((record) => record.consumerNumber === consumerNumber);
      if (existing || bill.status === "Paid") {
        setProcessing(false);
        setStep("already_paid");
        say(t.alreadyPaid);
        return;
      }
      paymentResult = {
        transactionId: `BS${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        consumerNumber,
        customerName: bill.customerName,
        amount: bill.amount,
        provider: bill.provider,
        paidAt: new Date().toISOString(),
        status: "Simulated"
      };
    }
    const localPayments = readLocalPayments();
    localStorage.setItem(
      PAYMENT_KEY,
      JSON.stringify([...localPayments, paymentResult])
    );
    setPayment(paymentResult);
    setBill((current) => ({ ...current, status: "Paid" }));
    setProcessing(false);
    setStep("paid");
    say(
      t.success(paymentResult.transactionId),
      { transactionId: paymentResult.transactionId },
      copy["en-IN"].success(paymentResult.transactionId)
    );
  };

  const handleInput = async (rawText) => {
    const text = rawText.trim();
    if (!text || processing) return;
    setInput("");
    setVoiceFeedback("");
    addUserMessage(text);

    if (step === "consumer") {
      const number = normalizeDigits(text);
      if (!/^\d{10}$/.test(number)) {
        say(t.invalidNumber);
        return;
      }
      await getBill(number);
      return;
    }

    if (step === "confirmation") {
      if (isYes(text)) {
        await beginPayment();
      } else if (isNo(text)) {
        setStep("declined");
        say(t.declined);
      } else {
        say(t.yesNo);
      }
      return;
    }

    if (step === "intent_confirmation") {
      if (isYes(text)) {
        setStep("consumer");
        say(t.intentYes);
      } else if (isNo(text)) {
        setStep("welcome");
        say(t.intentNo);
      } else {
        say(t.yesNo);
      }
      return;
    }

    if (step === "paid" || step === "declined" || step === "already_paid") {
      if (isElectricityIntent(text)) {
        setBill(null);
        setPayment(null);
        setConsumerNumber("");
        setStep("consumer");
        say(t.askNumber);
      } else {
        setStep("welcome");
        say(t.welcome);
      }
      return;
    }

    const number = normalizeDigits(text);
    if (isElectricityIntent(text)) {
      if (/^\d{10}$/.test(number)) {
        await getBill(number);
      } else {
        setStep("consumer");
        say(t.askNumber);
      }
    } else {
      setStep("intent_confirmation");
      say(t.confirm);
    }
  };

  const startListening = () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setMicAvailable(false);
      setVoiceFeedback(t.micDenied);
      say(t.micDenied);
      inputRef.current?.focus();
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const recognition = new Recognition();
    recognition.lang = language;
    recognition.interimResults = true;
    recognition.continuous = false;
    recognitionRef.current = recognition;
    setListening(true);
    setLastTranscript("");
    setVoiceFeedback("");
    let gotResult = false;
    let errorHandled = false;
    let latestTranscript = "";

    recognition.onresult = (event) => {
      let transcript = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        transcript += event.results[index][0].transcript;
      }
      latestTranscript = transcript;
      setLastTranscript(transcript);
      if (event.results[event.results.length - 1].isFinal) {
        gotResult = true;
        setVoiceFeedback("");
        handleInput(transcript);
      }
    };
    recognition.onerror = (event) => {
      errorHandled = true;
      setListening(false);
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setMicAvailable(false);
        setVoiceFeedback(t.micDenied);
        say(t.micDenied);
        inputRef.current?.focus();
      } else if (event.error === "audio-capture") {
        setMicAvailable(false);
        setVoiceFeedback(t.micDenied);
        say(t.micDenied);
        inputRef.current?.focus();
      } else if (event.error === "network") {
        setVoiceFeedback(t.voiceNetwork);
        say(t.voiceNetwork);
        inputRef.current?.focus();
      } else if (event.error === "no-speech") {
        setVoiceFeedback(t.unclear);
        say(t.unclear);
      } else if (event.error !== "aborted") {
        setVoiceFeedback(t.unclear);
        say(t.unclear);
      }
    };
    recognition.onend = () => {
      setListening(false);
      if (!gotResult && latestTranscript && !errorHandled) {
        setVoiceFeedback(t.unclear);
        say(t.unclear);
      }
    };
    try {
      recognition.start();
    } catch {
      setListening(false);
      setVoiceFeedback(t.micDenied);
      say(t.micDenied);
      inputRef.current?.focus();
    }
  };

  const resetConversation = () => {
    recognitionRef.current?.stop();
    setListening(false);
    setStep("welcome");
    setBill(null);
    setPayment(null);
    setConsumerNumber("");
    setLastTranscript("");
    setLastAssistantSpeech("");
    setVoiceFeedback("");
    setMessages([]);
    window.speechSynthesis?.cancel();
  };

  const changeLanguage = (event) => {
    setLanguage(event.target.value);
    localStorage.setItem(LANG_KEY, event.target.value);
    window.speechSynthesis?.cancel();
  };

  const insertDigit = (digit) => setInput((value) => `${value}${digit}`.slice(0, 10));
  const microphoneHint = micAvailable
    ? (listening ? "Listening now" : "Tap to speak")
    : "Microphone unavailable · typing works";
  const historyList = messages.filter((message) => message.role === "user").slice(-3).reverse();

  return (
    <div className={`app-shell ${darkMode ? "theme-dark" : ""} ${largeText ? "large-text" : ""}`}>
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => event.preventDefault()} aria-label="BharatSathi home">
          <span className="brand-mark"><AudioLines size={22} strokeWidth={2.5} /></span>
          <span className="brand-name">Bharat<span>Sathi</span><small>YOUR VOICE. YOUR SERVICES.</small></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#home">Home</a>
          <a className="nav-link" href="#services">Services</a>
          <a className="nav-link" href="#conversation">My activity</a>
        </nav>
        <div className="header-controls">
          <div className="language-control">
            <span className="language-globe">अ</span>
            <select aria-label="Choose language" value={language} onChange={changeLanguage}>
              {languages.map((option) => <option value={option.code} key={option.code}>{option.label}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </div>
          <button className="icon-button settings-button" aria-label="Toggle accessibility settings" onClick={() => setLargeText((value) => !value)}>
            <Settings2 size={19} />
          </button>
          <button className="icon-button theme-toggle" aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`} onClick={() => setDarkMode((value) => !value)}>
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <span className="profile-avatar" aria-label="Guest profile">S</span>
        </div>
      </header>

      <main className="dashboard" id="home">
        <section className="main-column">
          <div className="welcome-line">
            <div>
              <div className="eyebrow"><span className="sparkle">✳</span> YOUR EVERYDAY HELPER</div>
              <h1>Your day, <span>made easier.</span></h1>
              <p className="welcome-subtitle">Say hello to simpler services. Just ask, and we’ll take it one step at a time.</p>
            </div>
            <div className="date-pill"><span className="date-dot" /> Here to help</div>
          </div>

          <section className="voice-card" aria-label="Voice assistant">
            <div className="voice-card-top">
              <div className="assistant-identity">
                <div className="assistant-avatar"><AudioLines size={21} /></div>
                <div><strong>Talk to BharatSathi</strong><span><i className="online-dot" /> {listening ? "Listening to you" : "Ready when you are"}</span></div>
              </div>
              <button className="text-button repeat-button" onClick={() => speak(lastAssistantText || t.welcome, lastAssistantSpeech || getEnglishSpeech(language, lastAssistantText || t.welcome))} aria-label="Repeat assistant response">
                <Volume2 size={17} /> <span>Repeat</span>
              </button>
            </div>

            <div className={`mic-stage ${listening ? "is-listening" : ""}`}>
              <div className="mic-halo halo-one" />
              <div className="mic-halo halo-two" />
              {listening && <div className="sound-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>}
              <button className="mic-button" onClick={startListening} aria-label={listening ? "Stop listening" : "Start speaking"} aria-pressed={listening} disabled={processing}>
                {listening ? <MicOff size={31} strokeWidth={2.2} /> : <Mic size={34} strokeWidth={2.1} />}
              </button>
            </div>
            <p className="mic-hint">{listening ? "I’m listening… speak naturally" : "Tap the microphone and tell me what you need"}</p>
            <span className="voice-language-note">{microphoneHint} <span>·</span> {languages.find((item) => item.code === language)?.english}</span>
            {voiceFeedback && <div className="voice-notice" role="status">{voiceFeedback}</div>}

            <div className="transcript-panel" aria-live="polite">
              <span className="transcript-label">YOU SAID</span>
              <span className={`transcript-text ${lastTranscript ? "" : "transcript-placeholder"}`}>
                {lastTranscript || "Your words will appear here"}
              </span>
              <span className="transcript-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
            </div>

            <form className="text-entry" onSubmit={(event) => { event.preventDefault(); handleInput(input); }}>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={step === "consumer" ? "Type your 10-digit consumer number" : "Or type a message…"}
                aria-label="Type your message or consumer number"
                inputMode={step === "consumer" ? "numeric" : "text"}
                disabled={processing}
              />
              <button type="submit" className="send-button" aria-label="Send message" disabled={!input.trim() || processing}><Send size={18} /></button>
            </form>

            {step === "consumer" && (
              <div className="keypad" aria-label="Number keypad">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "⌫"].map((key) => (
                  <button type="button" key={key} aria-label={key === "clear" ? "Clear number" : key === "⌫" ? "Delete last digit" : key} onClick={() => key === "clear" ? setInput("") : key === "⌫" ? setInput((value) => value.slice(0, -1)) : insertDigit(key)}>
                    {key === "clear" ? "Clear" : key}
                  </button>
                ))}
                <button type="button" className="keypad-submit" onClick={() => handleInput(input)} disabled={input.length !== 10}>Check my bill <ArrowRight size={16} /></button>
              </div>
            )}

            {step === "confirmation" && (
              <div className="confirmation-actions">
                <button className="primary-action" onClick={beginPayment}><Check size={18} /> Yes, pay my bill</button>
                <button className="secondary-action" onClick={() => handleInput("No")}><X size={17} /> Not now</button>
              </div>
            )}
            {step === "intent_confirmation" && (
              <div className="confirmation-actions">
                <button className="primary-action" onClick={() => handleInput("Yes")}><Check size={18} /> Yes, that’s right</button>
                <button className="secondary-action" onClick={() => handleInput("No")}><X size={17} /> No</button>
              </div>
            )}
            {processing && <div className="processing-note"><span className="spinner" /> Processing your simulated payment securely…</div>}
            {step === "declined" && <button className="reset-inline" onClick={resetConversation}><RotateCcw size={15} /> Start over</button>}
          </section>

          {step === "paid" && payment && (
            <section className="receipt-card" aria-live="polite">
              <div className="receipt-check"><CheckCircle2 size={24} /></div>
              <div className="receipt-copy"><span>PAYMENT SIMULATED SUCCESSFULLY</span><strong>₹{payment.amount.toLocaleString("en-IN")}</strong><small>Transaction ID · {payment.transactionId}</small></div>
              <span className="simulated-tag">DEMO ONLY</span>
            </section>
          )}

          <div className="service-heading" id="services"><div><span className="section-kicker">MADE FOR EVERYDAY</span><h2>What would you like to do?</h2></div><button className="see-all" onClick={() => { setStep("consumer"); say(t.askNumber); }}>All services <ArrowRight size={15} /></button></div>
          <button className="service-card" onClick={() => { setStep("consumer"); setBill(null); setPayment(null); say(t.askNumber); }}>
            <span className="service-icon"><Zap size={24} fill="currentColor" /></span>
            <span className="service-info"><strong>Electricity bill</strong><small>Check your bill and due date</small><span className="service-tag"><span /> QUICK & EASY</span></span>
            <span className="service-arrow"><ArrowRight size={19} /></span>
          </button>
          <p className="more-services"><Lightbulb size={15} /> More helpful services are coming soon</p>
        </section>

        <aside className="side-column">
          <section className="conversation-card" id="conversation">
            <div className="side-card-heading"><div className="side-icon"><History size={17} /></div><h2>Our conversation</h2><button aria-label="Reset conversation" onClick={resetConversation}><RotateCcw size={16} /></button></div>
            <div className="conversation-scroll" aria-live="polite">
              {messages.slice(-5).map((message) => (
                <div className={`message-row ${message.role}`} key={message.id}>
                  {message.role === "assistant" && <span className="mini-avatar"><AudioLines size={13} /></span>}
                  <div className="message-bubble">
                    <p>{message.text}</p>
                    <time>{message.time.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })}</time>
                    {message.transactionId && <span className="bubble-demo-label">SIMULATED TRANSACTION</span>}
                  </div>
                  {message.role === "user" && <span className="user-mini">S</span>}
                </div>
              ))}
              {processing && <div className="typing-indicator"><i /><i /><i /> BharatSathi is helping…</div>}
              <div className="conversation-end" aria-hidden="true"><ArrowDown size={13} /> MOST RECENT</div>
            </div>
            <div className="conversation-footer"><span className="secure-dot" /><span>Your conversation stays on this device</span><button aria-label="Privacy information" onClick={() => setShowPrivacy(true)}><CircleHelp size={15} /></button></div>
          </section>

          <section className="bill-card">
            <div className="bill-card-top">
              <div className="bill-icon"><Zap size={18} /></div>
              <span className={bill?.status === "Paid" ? "status-paid" : "status-demo"}><i />{bill?.status === "Paid" ? "PAID" : bill ? "UNPAID · DEMO" : "EXAMPLE RECORD"}</span>
            </div>
            <h2>{bill ? `${bill.customerName}’s bill` : "Example consumer record"}</h2>
            <p>{bill ? `Consumer number · ${bill.consumerNumber}` : `Consumer number · ${LOCAL_BILLS[0].consumerNumber}`}</p>
            <div className="bill-amount-row"><span>{bill ? "Amount due" : "Customer name"}</span><strong>{bill ? `₹${bill.amount.toLocaleString("en-IN")}` : LOCAL_BILLS[0].customerName}</strong></div>
            {!bill && <div className="bill-amount-row example-amount"><span>Billing amount</span><strong>₹{LOCAL_BILLS[0].amount.toLocaleString("en-IN")}</strong></div>}
            <div className="bill-date"><Clock3 size={15} /> Due {formatDate((bill || LOCAL_BILLS[0]).dueDate, locale)}</div>
            {!bill && <div className="example-status"><span className="status-unpaid-dot" /> Initial demo status · {LOCAL_BILLS[0].status}</div>}
            <div className="provider-line"><span /> {(bill || LOCAL_BILLS[0]).provider} <span className="mock-label">MOCK DATA</span></div>
            {!bill && (
              <button
                className="example-cta"
                onClick={() => {
                  addUserMessage(LOCAL_BILLS[0].consumerNumber);
                  getBill(LOCAL_BILLS[0].consumerNumber);
                }}
              >
                Retrieve this example <ArrowRight size={15} />
              </button>
            )}
          </section>

          <section className="privacy-card">
            <span className="privacy-icon"><ShieldCheck size={18} /></span>
            <div><strong>Your privacy matters</strong><p>We never save your voice recordings. Your words stay on this device.</p></div>
            <button onClick={() => setShowPrivacy(true)} aria-label="Read privacy notice"><ArrowRight size={16} /></button>
          </section>

          <div className="connection-status">
            <span className={`connection-indicator ${connectionOnline ? "" : "offline"}`} />
            <span>{connectionOnline ? "You’re connected" : "Offline mode"}</span>
            <span className="connection-divider" />
            <Headphones size={14} />
            <span>{micAvailable ? "Microphone ready" : "Text mode"}</span>
          </div>
          {(!connectionOnline || !apiAvailable) && <div className="offline-warning" role="status"><LockKeyhole size={15} /> {t.connection}</div>}
          {historyList.length > 0 && <div className="history-summary"><Clock3 size={14} /> Recent: {historyList[0].text}</div>}
        </aside>
      </main>

      <footer className="page-footer"><span>Made with care, for everyone. <span className="footer-heart">♥</span></span><button onClick={() => setShowPrivacy(true)}>Privacy & safety</button><span>Prototype · No real payments</span></footer>

      {showPrivacy && (
        <div className="modal-backdrop" role="presentation" onClick={() => setShowPrivacy(false)}>
          <section className="privacy-modal" role="dialog" aria-modal="true" aria-labelledby="privacy-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="Close privacy information" onClick={() => setShowPrivacy(false)}><X size={19} /></button>
            <div className="privacy-icon modal-shield"><ShieldCheck size={23} /></div>
            <h2 id="privacy-title">Your voice. Your privacy.</h2>
            <p>BharatSathi does not record or store your microphone audio. Speech recognition is provided by your browser. This prototype uses fictional demo bills and simulates payments only—no electricity board or bank is connected, and no money is moved.</p>
            <p>Conversation messages stay in this browser session. Offline payment receipts are saved locally on this device to prevent duplicate simulated payments.</p>
            <button className="primary-action modal-done" onClick={() => setShowPrivacy(false)}>Got it</button>
          </section>
        </div>
      )}
    </div>
  );
}
