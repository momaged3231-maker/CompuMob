import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  Bot,
  Languages,
  Loader2,
  Mic,
  MicOff,
  Send,
  Trash2,
  Volume2,
  Zap,
} from 'lucide-react';
import { SUPPORTED_LOCALES, type Locale, type UiCopy } from '../i18n/types';
import {
  base64Pcm16ToFloat32,
  float32ToInt16PcmBase64,
  getLiveTranslateWsUrl,
} from '../utils/audioPcm';

interface AiAssistantHubProps {
  locale: Locale;
  copy: UiCopy;
}

interface ChatTurn {
  id: string;
  role: 'user' | 'model';
  text: string;
}

type HubTab = 'chat' | 'translate';
type ChatMode = 'standard' | 'fast';
type TranslateStatus = 'idle' | 'connecting' | 'listening';

const PRESET_VOICES = [
  { id: '', labelKey: 'mirror' as const },
  { id: 'Kore', label: 'Kore' },
  { id: 'Zephyr', label: 'Zephyr' },
  { id: 'Puck', label: 'Puck' },
];

export function AiAssistantHub({ locale, copy }: AiAssistantHubProps) {
  const [activeTab, setActiveTab] = useState<HubTab>('chat');

  // --- Tab 1: Multi-Turn Gemini Technical Chatbot ---
  const [chatMode, setChatMode] = useState<ChatMode>('standard');
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      id: 'welcome',
      role: 'model',
      text: copy.aiHub.chat.welcomeMessage,
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  // Keep initial welcome message synced when user changes site language before chatting
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            id: 'welcome',
            role: 'model',
            text: copy.aiHub.chat.welcomeMessage,
          },
        ];
      }
      return prev;
    });
  }, [copy.aiHub.chat.welcomeMessage]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, chatLoading]);

  const sendChatMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || chatLoading) return;

    const userTurn: ChatTurn = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userTurn];
    setMessages(nextMessages);
    setChatInput('');
    setChatError(null);
    setChatLoading(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          locale,
          mode: chatMode,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || copy.aiHub.chat.errorFallback);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err) {
      setChatError(
        err instanceof Error && err.message
          ? err.message
          : copy.aiHub.chat.errorFallback,
      );
    } finally {
      setChatLoading(false);
    }
  };

  const handleChatSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendChatMessage(chatInput);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: copy.aiHub.chat.welcomeMessage,
      },
    ]);
    setChatError(null);
  };

  // --- Tab 2: Live Speech-to-Speech Translation (gemini-4-live-translate) ---
  const [targetLang, setTargetLang] = useState<Locale>(() =>
    locale === 'ar' ? 'en' : 'ar',
  );
  const [voice, setVoice] = useState<string>('');
  const [translateStatus, setTranslateStatus] = useState<TranslateStatus>('idle');
  const [translateError, setTranslateError] = useState<string | null>(null);
  const [inputTranscript, setInputTranscript] = useState('');
  const [outputTranscript, setOutputTranscript] = useState('');

  const wsRef = useRef<WebSocket | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const readyRef = useRef<boolean>(false);

  const stopPlaybackQueue = useCallback(() => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // already stopped
      }
    });
    activeSourcesRef.current.clear();
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  }, []);

  const stopLiveTranslate = useCallback(() => {
    readyRef.current = false;

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // ignore
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      void inputAudioCtxRef.current.close().catch(() => undefined);
      inputAudioCtxRef.current = null;
    }

    stopPlaybackQueue();

    if (outputAudioCtxRef.current) {
      void outputAudioCtxRef.current.close().catch(() => undefined);
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }

    setTranslateStatus('idle');
  }, [stopPlaybackQueue]);

  useEffect(() => {
    return () => {
      stopLiveTranslate();
    };
  }, [stopLiveTranslate]);

  const scheduleTranslatedPcm24k = useCallback((base64Audio: string) => {
    const ctx = outputAudioCtxRef.current;
    if (!ctx) return;

    const float32 = base64Pcm16ToFloat32(base64Audio);
    if (float32.length === 0) return;

    const buffer = ctx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const startTime = Math.max(ctx.currentTime, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + buffer.duration;

    activeSourcesRef.current.add(source);
    source.onended = () => {
      activeSourcesRef.current.delete(source);
    };
  }, []);

  const startLiveTranslate = async () => {
    if (translateStatus !== 'idle') return;
    setTranslateError(null);
    setTranslateStatus('connecting');

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: 16000,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
    } catch {
      setTranslateError(copy.aiHub.translate.micError);
      setTranslateStatus('idle');
      return;
    }

    mediaStreamRef.current = stream;

    try {
      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      await inputCtx.resume();
      await outputCtx.resume();
      inputAudioCtxRef.current = inputCtx;
      outputAudioCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const wsUrl = getLiveTranslateWsUrl(
        window.location.origin,
        targetLang,
        voice,
      );
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(String(event.data)) as {
            ready?: boolean;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            turnComplete?: boolean;
            interrupted?: boolean;
            error?: string;
          };

          if (data.error) {
            setTranslateError(data.error);
            stopLiveTranslate();
            return;
          }

          if (data.ready) {
            readyRef.current = true;
            setTranslateStatus('listening');
          }

          if (data.interrupted) {
            stopPlaybackQueue();
          }

          if (data.inputTranscript) {
            setInputTranscript((prev) => `${prev}${data.inputTranscript}`);
          }

          if (data.outputTranscript) {
            setOutputTranscript((prev) => `${prev}${data.outputTranscript}`);
          }

          if (data.turnComplete) {
            setInputTranscript((prev) => (prev ? `${prev}\n` : prev));
            setOutputTranscript((prev) => (prev ? `${prev}\n` : prev));
          }

          if (data.audio) {
            scheduleTranslatedPcm24k(data.audio);
          }
        } catch {
          // Ignore unparseable WS frames
        }
      };

      ws.onerror = () => {
        setTranslateError(copy.aiHub.translate.wsError);
        stopLiveTranslate();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          stopLiveTranslate();
        }
      };

      const sourceNode = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      const silentGain = inputCtx.createGain();
      silentGain.gain.value = 0;

      processor.onaudioprocess = (audioEvent) => {
        if (!readyRef.current || ws.readyState !== WebSocket.OPEN) return;
        const inputSamples = audioEvent.inputBuffer.getChannelData(0);
        const base64Pcm = float32ToInt16PcmBase64(inputSamples);
        ws.send(JSON.stringify({ audio: base64Pcm }));
      };

      sourceNode.connect(processor);
      processor.connect(silentGain);
      silentGain.connect(inputCtx.destination);
      processorRef.current = processor;
    } catch {
      setTranslateError(copy.aiHub.translate.wsError);
      stopLiveTranslate();
    }
  };

  return (
    <section
      id="ai-hub"
      className="scroll-mt-20 py-16 lg:py-24 bg-white dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
              {copy.aiHub.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {copy.aiHub.heading}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {copy.aiHub.subtitle}
            </p>
          </div>

          {/* Segmented Mode Switcher */}
          <div
            role="tablist"
            aria-label={copy.aiHub.heading}
            className="flex flex-wrap rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 self-start lg:self-auto max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'chat'}
              data-testid="ai-tab-chat"
              onClick={() => {
                if (translateStatus !== 'idle') stopLiveTranslate();
                setActiveTab('chat');
              }}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-[#0052cc] text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.aiHub.tabChat}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'translate'}
              data-testid="ai-tab-translate"
              onClick={() => setActiveTab('translate')}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'translate'
                  ? 'bg-[#0052cc] text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.aiHub.tabTranslate}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Multi-Turn Gemini Chatbot */}
        {activeTab === 'chat' && (
          <div
            role="tabpanel"
            data-testid="ai-chat-panel"
            className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden"
          >
            {/* Chat Header Controls */}
            <div className="px-5 sm:px-6 py-4 bg-white dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {copy.aiHub.chat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {copy.aiHub.chat.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-0.5">
                  <button
                    type="button"
                    onClick={() => setChatMode('standard')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      chatMode === 'standard'
                        ? 'bg-[#0052cc] text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {copy.aiHub.chat.modeStandard}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChatMode('fast')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      chatMode === 'fast'
                        ? 'bg-[#0052cc] text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <Zap className="w-3 h-3" aria-hidden="true" />
                    <span>{copy.aiHub.chat.modeFast}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClearChat}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.aiHub.chat.clear}</span>
                </button>
              </div>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="px-5 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
              {copy.aiHub.chat.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={chatLoading}
                  onClick={() => void sendChatMessage(prompt)}
                  className="text-start px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#0052cc] hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Scrollable Conversation Thread */}
            <div
              ref={chatScrollRef}
              data-testid="ai-chat-messages"
              className="h-[340px] overflow-y-auto px-5 sm:px-6 py-5 space-y-4"
            >
              {messages.map((turn) => (
                <div
                  key={turn.id}
                  className={`flex ${
                    turn.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      turn.role === 'user'
                        ? 'bg-[#0052cc] text-white'
                        : 'bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {turn.text}
                  </div>
                </div>
              ))}

              {chatLoading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    <Loader2
                      className="w-4 h-4 animate-spin text-[#0052cc]"
                      aria-hidden="true"
                    />
                    <span>{copy.aiHub.chat.thinking}</span>
                  </div>
                </div>
              )}
            </div>

            {chatError && (
              <div
                role="alert"
                className="mx-5 sm:mx-6 mb-4 flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 px-4 py-2.5 text-xs sm:text-sm text-red-700 dark:text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{chatError}</span>
              </div>
            )}

            {/* Chat Input Bar */}
            <form
              onSubmit={handleChatSubmit}
              className="p-4 sm:p-5 bg-white dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2.5 sm:gap-3"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={copy.aiHub.chat.placeholder}
                aria-label={copy.aiHub.chat.placeholder}
                disabled={chatLoading}
                className="min-w-0 flex-1 rounded-lg bg-slate-50 dark:bg-slate-900 px-3.5 sm:px-4 py-3 text-sm text-slate-950 dark:text-white border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{copy.aiHub.chat.send}</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: Live Speech-to-Speech Translation */}
        {activeTab === 'translate' && (
          <div
            role="tabpanel"
            data-testid="ai-translate-panel"
            className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                  {copy.aiHub.translate.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {copy.aiHub.translate.subtitle}
                </p>
              </div>

              <button
                type="button"
                data-testid="live-translate-toggle"
                onClick={() => {
                  if (translateStatus === 'idle') {
                    void startLiveTranslate();
                  } else {
                    stopLiveTranslate();
                  }
                }}
                className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  translateStatus === 'idle'
                    ? 'bg-[#0052cc] hover:bg-[#003d99] text-white'
                    : 'bg-red-600 hover:bg-red-700 text-white'
                }`}
              >
                {translateStatus === 'connecting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>{copy.aiHub.translate.connecting}</span>
                  </>
                ) : translateStatus === 'listening' ? (
                  <>
                    <MicOff className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.aiHub.translate.stopButton}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.aiHub.translate.startButton}</span>
                  </>
                )}
              </button>
            </div>

            {/* Target Language & Voice Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="live-target-lang"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {copy.aiHub.translate.targetLanguageLabel}
                </label>
                <select
                  id="live-target-lang"
                  value={targetLang}
                  disabled={translateStatus !== 'idle'}
                  onChange={(e) => setTargetLang(e.target.value as Locale)}
                  className="w-full rounded-lg bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-950 dark:text-white border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-60"
                >
                  {SUPPORTED_LOCALES.map((loc) => (
                    <option key={loc.code} value={loc.code}>
                      {loc.nativeName} ({loc.shortLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="live-voice-select"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  {copy.aiHub.translate.voiceLabel}
                </label>
                <select
                  id="live-voice-select"
                  value={voice}
                  disabled={translateStatus !== 'idle'}
                  onChange={(e) => setVoice(e.target.value)}
                  className="w-full rounded-lg bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-950 dark:text-white border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-60"
                >
                  {PRESET_VOICES.map((v) => (
                    <option key={v.id || 'mirror'} value={v.id}>
                      {v.id === '' ? copy.aiHub.translate.voiceMirror : v.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {translateError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 px-4 py-3 text-sm text-red-700 dark:text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{translateError}</span>
              </div>
            )}

            {/* Side-by-Side Live Transcript Panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 min-h-[180px] flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5 text-[#0052cc] dark:text-blue-400" aria-hidden="true" />
                    <span>{copy.aiHub.translate.inputHeading}</span>
                  </span>
                  <span className="font-medium">
                    {translateStatus === 'listening'
                      ? copy.aiHub.translate.listening
                      : copy.aiHub.translate.idle}
                  </span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap flex-1">
                  {inputTranscript || (
                    <span className="text-slate-400 dark:text-slate-500">
                      {copy.aiHub.translate.emptyTranscript}
                    </span>
                  )}
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 min-h-[180px] flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{copy.aiHub.translate.outputHeading}</span>
                  </span>
                  <span className="uppercase">{targetLang}</span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap flex-1">
                  {outputTranscript || (
                    <span className="text-slate-400 dark:text-slate-500">
                      {copy.aiHub.translate.emptyTranscript}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
