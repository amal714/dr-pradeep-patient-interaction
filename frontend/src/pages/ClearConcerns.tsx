import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  AlertTriangle,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  RotateCcw,
  Stethoscope,
  Info,
  CheckCircle2,
  PhoneCall
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import type { AiChatMessage, AiConcernRequest, AiConcernResponse, ApiResponse } from '../types';

interface Props {
  setActiveTab: (tab: string) => void;
  onEscalateToDoctor?: (subject: string, description: string) => void;
}

const QUICK_PROMPTS = [
  {
    label: "Creatinine Levels",
    prompt: "What does an elevated serum creatinine level mean, and what tests confirm kidney function?"
  },
  {
    label: "CKD & Potassium Diet",
    prompt: "What foods are safe and what high-potassium foods should be avoided in Chronic Kidney Disease?"
  },
  {
    label: "Leg Swelling (Edema)",
    prompt: "Why do my legs and ankles swell in the evening, and when should I see a kidney doctor?"
  },
  {
    label: "Dialysis & Fistula Care",
    prompt: "What daily precautions should a hemodialysis patient take to care for an AV Fistula?"
  },
  {
    label: "Blood Pressure & Kidneys",
    prompt: "What is the recommended blood pressure target to protect kidney health?"
  }
];

export const ClearConcerns: React.FC<Props> = ({ setActiveTab, onEscalateToDoctor }) => {
  const { user, isPatient } = useAuth();
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (promptToSend?: string) => {
    const text = (promptToSend || inputPrompt).trim();
    if (!text || isLoading) return;

    setErrorMessage(null);
    const userMessageId = `user-${Date.now()}`;
    const userMsg: AiChatMessage = {
      id: userMessageId,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptToSend) {
      setInputPrompt('');
    }
    setIsLoading(true);

    try {
      const historyPayload = messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content
      }));

      const requestPayload: AiConcernRequest = {
        prompt: text,
        history: historyPayload,
        patientAge: user?.age,
        patientGender: user?.gender
      };

      // Call public or authenticated endpoint depending on user status
      const endpoint = user && isPatient ? '/queries/ai/clear-concerns' : '/public/ai/clear-concerns';
      const res = await api.post<ApiResponse<AiConcernResponse>>(endpoint, requestPayload);

      if (res.data.success && res.data.data) {
        const data = res.data.data;
        const aiMsg: AiChatMessage = {
          id: `ai-${Date.now()}`,
          role: 'model',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isEmergency: data.emergency,
          emergencyMessage: data.emergencyMessage,
          disclaimer: data.disclaimer,
          suggestedFollowUps: data.suggestedFollowUps
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error(res.data.message || 'Failed to generate guidance');
      }
    } catch (err: any) {
      console.error('Error in AI concern query:', err);
      setErrorMessage(
        err.response?.data?.message || 'Unable to connect to AI Guidance Assistant. Please try again or submit an inquiry directly.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleEscalate = (prompt: string, reply: string) => {
    const subject = prompt.length > 60 ? `${prompt.substring(0, 57)}...` : prompt;
    const description = `Patient Question:\n${prompt}\n\nAI Guidance Summary:\n${reply.substring(0, 300)}...\n\nRequesting Dr. Pradeep V.R.'s clinical review and advice.`;

    if (onEscalateToDoctor) {
      onEscalateToDoctor(subject, description);
    } else {
      setActiveTab('patient');
    }
  };

  const handleClearHistory = () => {
    setMessages([]);
    setErrorMessage(null);
  };

  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        return <div key={idx} className="h-2" />;
      }
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-base font-bold text-emerald-300 mt-2 mb-1 flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 inline shrink-0" />
            <span>{trimmed.replace('### ', '')}</span>
          </h4>
        );
      }
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const cleanItem = trimmed.replace(/^[-*]\s+/, '');
        return (
          <li key={idx} className="ml-4 list-disc text-slate-200 text-sm leading-relaxed my-0.5">
            <span dangerouslySetInnerHTML={{ __html: formatBold(cleanItem) }} />
          </li>
        );
      }
      if (trimmed.startsWith('> ')) {
        return (
          <blockquote key={idx} className="my-2 p-2.5 bg-forest-950/80 border-l-4 border-emerald-400 rounded-r-lg text-xs text-emerald-200 font-medium">
            <span dangerouslySetInnerHTML={{ __html: formatBold(trimmed.replace(/^>\s+/, '')) }} />
          </blockquote>
        );
      }
      return (
        <p key={idx} className="text-sm text-slate-200 leading-relaxed my-1">
          <span dangerouslySetInnerHTML={{ __html: formatBold(line) }} />
        </p>
      );
    });
  };

  const formatBold = (str: string) => {
    return str
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-white">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic text-emerald-300">$1</em>');
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5 sm:space-y-6 pb-28 sm:pb-12">
      
      {/* Header Banner with Doctor Photo */}
      <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-emerald-500/30 backdrop-blur-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-start space-x-4 max-w-2xl">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-emerald-400 shadow-lg shadow-emerald-500/20 bg-forest-950 shrink-0 hidden sm:block">
              <img
                src="/dr-pradeep.jpg"
                alt="Dr. Pradeep V.R."
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                <span>Dr. Pradeep V.R. Practice AI • Powered by Gemini</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Clear Your Concerns Instantly
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Ask any question about symptoms, lab results (Creatinine, eGFR), kidney-friendly diets, dialysis, or medications. Formulated using clinical nephrology protocols.
              </p>
            </div>
          </div>

          <div className="bg-forest-950/80 border border-emerald-500/25 p-4 rounded-2xl backdrop-blur-sm text-xs space-y-2 shrink-0 md:max-w-xs shadow-lg">
            <div className="flex items-center space-x-2 text-rose-400 font-bold">
              <PhoneCall className="w-4 h-4" />
              <span>Acute Emergency?</span>
            </div>
            <p className="text-slate-300 leading-tight">
              For sudden breathlessness, severe chest pain, or complete lack of urination:
            </p>
            <a
              href="tel:+914976621000"
              className="inline-block bg-rose-600 hover:bg-rose-500 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs transition shadow-sm"
            >
              Call Aster MIMS: +91 497 662 1000
            </a>
          </div>
        </div>
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center space-x-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Frequent Questions to Clear Concerns</span>
          </span>
          {messages.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="text-xs text-slate-400 hover:text-emerald-300 flex items-center space-x-1 transition"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset conversation</span>
            </button>
          )}
        </div>

        <div className="flex flex-nowrap overflow-x-auto pb-2 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 scrollbar-none">
          {QUICK_PROMPTS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(item.prompt)}
              disabled={isLoading}
              className="shrink-0 bg-forest-900/80 hover:bg-forest-850 active:scale-95 border border-emerald-500/25 hover:border-emerald-400/50 text-slate-200 hover:text-white text-xs font-medium px-3.5 py-2.5 rounded-xl transition shadow-sm flex items-center space-x-2 disabled:opacity-50 min-h-[40px]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Conversation Area */}
      <div className="bg-forest-900/85 border border-emerald-500/25 rounded-3xl p-4 sm:p-6 shadow-2xl min-h-[380px] flex flex-col justify-between backdrop-blur-xl">
        {messages.length === 0 ? (
          <div className="my-auto py-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 mx-auto flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg">How can we help clear your concerns today?</h3>
              <p className="text-xs sm:text-sm text-emerald-100/70 mt-1 leading-relaxed">
                Type any symptom or question below, or tap one of the suggested topics above to get immediate medical insights.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
              <div className="p-3 bg-forest-950/80 rounded-2xl border border-emerald-500/20 text-xs text-slate-300">
                <span className="font-bold text-white block mb-0.5">🩺 Lab Reports</span>
                Understand Serum Creatinine, eGFR stages, and urine proteinuria.
              </div>
              <div className="p-3 bg-forest-950/80 rounded-2xl border border-emerald-500/20 text-xs text-slate-300">
                <span className="font-bold text-white block mb-0.5">🥗 Renal Diet Care</span>
                Potassium, sodium, and daily fluid titration guidelines.
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 overflow-y-auto max-h-[550px] pr-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center space-x-2 mb-1 px-1">
                  <span className="text-[11px] font-semibold text-emerald-300/80">
                    {msg.role === 'user' ? (user?.name || 'You') : 'Nephrology AI Assistant'}
                  </span>
                  <span className="text-[10px] text-slate-400">• {msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 shadow-lg ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-tr-none font-medium'
                      : 'bg-forest-950/90 border border-emerald-500/30 text-slate-200 rounded-tl-none space-y-3'
                  }`}
                >
                  {/* Emergency Banner if triggered */}
                  {msg.isEmergency && msg.emergencyMessage && (
                    <div className="bg-rose-950/80 border-2 border-rose-500 rounded-2xl p-3.5 text-rose-200 flex items-start space-x-3 mb-2 animate-pulse">
                      <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div className="text-xs space-y-1">
                        <span className="font-bold block uppercase tracking-wide text-rose-300">
                          Urgent Medical Red Flag
                        </span>
                        <p>{msg.emergencyMessage}</p>
                      </div>
                    </div>
                  )}

                  {/* Body Content */}
                  <div>
                    {msg.role === 'user' ? (
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      renderFormattedContent(msg.content)
                    )}
                  </div>

                  {/* Medical Disclaimer on AI answers */}
                  {msg.disclaimer && (
                    <div className="pt-2 border-t border-emerald-900/60 flex items-start space-x-1.5 text-[11px] text-emerald-300/60 italic">
                      <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-400" />
                      <span>{msg.disclaimer}</span>
                    </div>
                  )}

                  {/* Escalate to Dr. Pradeep Button */}
                  {msg.role === 'model' && (
                    <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-900/60">
                      <div className="flex items-center space-x-2 text-xs text-slate-300 font-medium">
                        <Stethoscope className="w-4 h-4 text-emerald-400" />
                        <span>Want Dr. Pradeep V.R.'s personal clinical review?</span>
                      </div>
                      <button
                        onClick={() => {
                          const lastUserPrompt =
                            [...messages].reverse().find((m) => m.role === 'user')?.content || 'Patient Concern';
                          handleEscalate(lastUserPrompt, msg.content);
                        }}
                        className="bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-xl shadow-md flex items-center space-x-1.5 transition"
                      >
                        <span>Submit to Dr. Pradeep</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Suggested follow-up chips from AI */}
                {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-2xl px-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-400/80 mr-1 self-center">
                      Suggested:
                    </span>
                    {msg.suggestedFollowUps.map((question, qIdx) => (
                      <button
                        key={qIdx}
                        onClick={() => handleSend(question)}
                        disabled={isLoading}
                        className="text-[11px] bg-forest-950/80 hover:bg-emerald-600 hover:text-slate-950 border border-emerald-500/25 rounded-xl px-2.5 py-1 text-emerald-200 transition"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start space-x-3 text-slate-300 text-xs">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center animate-spin">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="bg-forest-950/90 border border-emerald-500/30 rounded-2xl rounded-tl-none p-3.5 text-xs text-slate-300">
                  <span className="font-bold text-emerald-300">Analyzing with Clinical Nephrology Guidance...</span>
                  <p className="text-[11px] text-slate-400 mt-0.5">Reviewing renal parameters and clinical guidelines.</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Bar */}
        <div className="mt-4 pt-4 border-t border-emerald-900/50">
          {errorMessage && (
            <div className="mb-3 p-3 bg-rose-950/80 border border-rose-500/50 rounded-2xl text-xs text-rose-200 flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </span>
              <button
                onClick={() => setErrorMessage(null)}
                className="text-rose-400 hover:text-white font-bold ml-2"
              >
                ✕
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="Type your kidney, diet, symptom, or medication question here..."
              disabled={isLoading}
              className="flex-1 bg-forest-950/90 border border-emerald-500/30 rounded-2xl px-4 py-3.5 text-base sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition min-h-[48px]"
            />
            <button
              type="submit"
              disabled={!inputPrompt.trim() || isLoading}
              className="bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold p-3 sm:px-6 sm:py-3 rounded-2xl shadow-lg shadow-emerald-500/25 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition min-h-[48px] min-w-[48px]"
            >
              <Send className="w-5 h-5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline text-xs sm:text-sm">Ask AI</span>
            </button>
          </form>

          <p className="text-[10px] text-center text-slate-400 mt-2">
            AI responses provide educational health guidance. For personalized prescriptions and clinical decisions, consult Dr. Pradeep V.R.
          </p>
        </div>
      </div>
    </div>
  );
};
