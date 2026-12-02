'use client';

import { useEffect, useRef, useState } from 'react';
import quizData from '@/data/questions.json';
import { SHOW_TIMER, TIMER_SECONDS } from '@/data/lumeraWheel';
import { OBJECTS, type SkyObject } from '@/data/objects';
import ObjectImage from './ObjectImage';
import ObjectIcon from './ObjectIcon';

type Question = {
  id: string;
  category: string;
  difficulty: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Feedback = {
  isCorrect: boolean;
  correctIndex: number;
  explanation: string;
};

const SEEN_KEY = 'lumera-wheel:seen-v1';
const ar = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);

function randomIndex(length: number) {
  if (length <= 1) return 0;
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  const limit = Math.floor(0x100000000 / length) * length;
  let value = values[0];
  while (value >= limit) {
    crypto.getRandomValues(values);
    value = values[0];
  }
  return value % length;
}

function polarPoint(cx: number, cy: number, radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
}

function segmentPath(startAngle: number, endAngle: number) {
  const start = polarPoint(160, 160, 152, startAngle);
  const end = polarPoint(160, 160, 152, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M160 160 L${start.x} ${start.y} A152 152 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
}

export default function LumeraWheel() {
  const wheel = quizData.wheel;
  const questions = quizData.questions as Question[];
  const step = 360 / wheel.length;
  const spinButtonRef = useRef<HTMLButtonElement>(null);
  const wheelSectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [dialogPhase, setDialogPhase] = useState<'question' | 'retry' | 'discover' | null>(null);
  const [category, setCategory] = useState('');
  const [question, setQuestion] = useState<Question | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(TIMER_SECONDS);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [retryMessage, setRetryMessage] = useState(false);
  const [discoveredObject, setDiscoveredObject] = useState<SkyObject | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      const storedSeen = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');
      if (Array.isArray(storedSeen)) setSeenIds(storedSeen.filter((id) => typeof id === 'string'));
    } catch { /* يتعذر التخزين، ويستمر التحدي في هذه الجلسة. */ }
  }, []);

  useEffect(() => {
    if (dialogPhase && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [dialogPhase, question]);

  useEffect(() => {
    if (!SHOW_TIMER || dialogPhase !== 'question' || !question || feedback) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }
    timerRef.current = setInterval(() => {
      setSecondsLeft((previous) => {
        if (previous <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          timerRef.current = null;
          answerQuestion(-1);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [dialogPhase, question, feedback]);

  const saveSeenIds = (ids: string[]) => {
    setSeenIds(ids);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids)); } catch { /* التخزين غير متاح. */ }
  };

  const pickQuestion = (categoryKey: string, excludeId?: string) => {
    const categoryQuestions = questions.filter((item) => item.category === categoryKey);
    let unseen = categoryQuestions.filter((item) => !seenIds.includes(item.id) && item.id !== excludeId);
    if (!unseen.length) {
      const resetIds = seenIds.filter((id) => !categoryQuestions.some((item) => item.id === id));
      if (categoryQuestions.length) {
        unseen = categoryQuestions.filter((item) => item.id !== excludeId);
        saveSeenIds(resetIds);
      }
    }
    if (!unseen.length) return null;
    const picked = unseen[randomIndex(unseen.length)];
    saveSeenIds([...seenIds.filter((id) => id !== picked.id), picked.id]);
    return picked;
  };

  const openQuestion = (categoryKey: string) => {
    const picked = pickQuestion(categoryKey);
    if (!picked) {
      setRetryMessage(true);
      setDialogPhase(null);
      if (dialogRef.current?.open) dialogRef.current.close();
      return;
    }
    setCategory(categoryKey);
    setQuestion(picked);
    setFeedback(null);
    setSecondsLeft(TIMER_SECONDS);
    setDialogPhase('question');
  };

  const answerQuestion = (selectedIndex: number) => {
    if (!question || feedback?.isCorrect) return;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    const isCorrect = selectedIndex === question.answer;
    if (isCorrect) {
      setFeedback({
        isCorrect: true,
        correctIndex: question.answer,
        explanation: question.explanation,
      });
      return;
    }
    setFeedback({
      isCorrect: false,
      correctIndex: question.answer,
      explanation: question.explanation,
    });
  };

  const closeDialog = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
  };

  const handleDialogClose = () => {
    setDialogPhase(null);
    setQuestion(null);
    setFeedback(null);
    setRetryMessage(false);
    setDiscoveredObject(null);
    requestAnimationFrame(() => spinButtonRef.current?.focus());
  };

  const stopSpinSound = () => {
    if (tickRef.current) clearInterval(tickRef.current);
    tickRef.current = null;
  };

  const playTick = () => {
    const context = audioRef.current;
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = 180;
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.05);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.05);
  };

  const playEndSound = () => {
    const context = audioRef.current;
    if (!context) return;
    [220, 330, 440].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.04, context.currentTime + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.45);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(context.currentTime + index * 0.08);
      oscillator.stop(context.currentTime + 0.5);
    });
  };

  const spin = () => {
    if (spinning) return;
    setRetryMessage(false);
    setFeedback(null);
    setQuestion(null);
    setDialogPhase(null);
    setSpinning(true);
    setAnnouncement('جارٍ تدوير العجلة');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    wheelSectionRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });

    const index = randomIndex(wheel.length);
    const centerAngle = index * step + step / 2;
    const normalizedCurrent = ((rotation % 360) + 360) % 360;
    const target = ((360 - centerAngle) % 360 + 360) % 360;
    let adjustment = target - normalizedCurrent;
    if (adjustment < 0) adjustment += 360;
    const nextRotation = rotation + 5 * 360 + adjustment;

    if (reducedMotion) {
      setRotation(normalizedCurrent);
      setSpinning(false);
      finishSpin(index);
      return;
    }

    try {
      const context = new window.AudioContext();
      audioRef.current = context;
      if (context.state === 'suspended') void context.resume();
      stopSpinSound();
      tickRef.current = setInterval(playTick, 180);
    } catch { /* يبقى الدوران بصريًا إن عُطلت الصوتيات. */ }

    setRotation(nextRotation);
    window.setTimeout(() => {
      stopSpinSound();
      playEndSound();
      setSpinning(false);
      finishSpin(index);
    }, 4000);
  };

  const finishSpin = (index: number) => {
    const item = wheel[index];
    setAnnouncement(`نتيجة العجلة: ${item.labelAr}`);
    if (item.key === 'discover') {
      setDiscoveredObject(OBJECTS[randomIndex(OBJECTS.length)]);
      setDialogPhase('discover');
      return;
    }
    if (item.key === 'retry') {
      setRetryMessage(true);
      setDialogPhase('retry');
      return;
    }
    openQuestion(item.key);
  };

  const categoryLabel = wheel.find((item) => item.key === category)?.labelAr ?? category;

  return (
    <section ref={wheelSectionRef} id="lumera-wheel" className={`section wheel-section${spinning ? ' is-spinning' : ''}`} aria-labelledby="wheel-h">
      <h2 id="wheel-h" className="section-title">عجلة لوميرا</h2>
      <div className="wheel-layout">
        <div className="wheel-wrap">
          <div className="wheel-pointer" aria-hidden="true" />
          <svg
            className="wheel"
            viewBox="0 0 320 320"
            role="img"
            aria-label="عجلة الفئات"
            style={{ transform: `rotate(${rotation}deg)`, transition: spinning ? 'transform 4s cubic-bezier(0.12, 0.72, 0.12, 1)' : 'none' }}
          >
            {wheel.map((item, index) => {
              const start = -90 + index * step;
              const end = start + step;
              const middle = start + step / 2;
              const labelPoint = polarPoint(160, 160, 108, middle);
              return (
                <g key={item.key}>
                  <path d={segmentPath(start, end)} fill={index % 2 ? 'var(--panel)' : 'var(--gold)'} stroke="var(--bg)" strokeWidth="3" />
                  <text
                    x={labelPoint.x}
                    y={labelPoint.y}
                    fill={index % 2 ? 'var(--text)' : 'var(--on-gold)'}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${middle} ${labelPoint.x} ${labelPoint.y})`}
                    className="wheel-label"
                  >
                    {item.labelAr}
                  </text>
                </g>
              );
            })}
            <circle cx="160" cy="160" r="28" fill="var(--bg)" stroke="var(--gold)" strokeWidth="5" />
          </svg>
        </div>
        <button ref={spinButtonRef} className="btn wheel-spin" type="button" onClick={spin} disabled={spinning}>
          {spinning ? 'العجلة تدور…' : 'دوّر العجلة'}
        </button>
        <p className="wheel-live" aria-live="polite" aria-atomic="true">{announcement}</p>
      </div>

      <dialog
        ref={dialogRef}
        className={dialogPhase === 'discover' ? 'wheel-dialog discover-dialog' : 'wheel-dialog'}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={handleDialogClose}
        aria-labelledby="wheel-dialog-title"
      >
        {dialogPhase === 'discover' && discoveredObject ? (
          <article className="discover-content" dir="rtl">
            <button className="discover-close" type="button" onClick={closeDialog} aria-label="إغلاق نافذة الاكتشاف">×</button>
            <ObjectImage obj={discoveredObject} />
            <div className="discover-body">
              <div className="discover-heading">
                <ObjectIcon kind={discoveredObject.icon} size={52} />
                <div>
                  <span className="chip">{discoveredObject.type}</span>
                  <h2 id="wheel-dialog-title">{discoveredObject.name}</h2>
                  <p className="discover-english" dir="ltr">{discoveredObject.englishName}</p>
                </div>
              </div>
              <h3>هل تعلم؟</h3>
              <p>{discoveredObject.fact}</p>
              <h3>كيف تراه من سمائنا؟</h3>
              <p>{discoveredObject.observe}</p>
              <button className="btn" type="button" onClick={closeDialog}>إغلاق</button>
            </div>
          </article>
        ) : retryMessage ? (
          <div className="wheel-dialog-content" dir="rtl">
            <h2 id="wheel-dialog-title">حظًا أوفر في الجولة القادمة!</h2>
            <p>العجلة اختارت «جرّب مرة أخرى». لا تقلق، أدرها مجددًا وحاول فوزًا آخر.</p>
            <button className="btn" type="button" onClick={closeDialog}>دوّر مرة أخرى</button>
          </div>
        ) : question ? (
          <div className="wheel-dialog-content" dir="rtl">
            {feedback?.isCorrect ? (
              <>
                <span className="chip">{categoryLabel}</span>
                <h2 id="wheel-dialog-title">إجابة صحيحة!</h2>
                <p>{feedback.explanation}</p>
                <div className="celebration" role="status">
                  <p className="celebration-title">مبروك! احصل على ملصقك الورقي من أحد أفراد لوميرا</p>
                  <button className="btn" type="button" onClick={closeDialog}>تم</button>
                </div>
              </>
            ) : (
              <>
                <span className="chip">{categoryLabel}</span>
                {SHOW_TIMER && <p className="timer" aria-live="polite">الوقت المتبقي: {ar(secondsLeft)} ثانية</p>}
                <h2 id="wheel-dialog-title">{question.question}</h2>
                <div className="answer-list">
                  {question.options.map((option, index) => (
                    <button
                      key={`${question.id}-${index}`}
                      className="answer-btn"
                      type="button"
                      onClick={() => answerQuestion(index)}
                      disabled={Boolean(feedback)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {feedback && (
                  <div className="answer-feedback" role="status">
                    <p className="feedback-result">الإجابة غير صحيحة.</p>
                    <p><strong>الإجابة الصحيحة:</strong> {question.options[feedback.correctIndex]}</p>
                    <p>{feedback.explanation}</p>
                    <p>حظًا أوفر في الجولة القادمة.</p>
                    <button className="btn" type="button" onClick={closeDialog}>إغلاق</button>
                  </div>
                )}
              </>
            )}
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
