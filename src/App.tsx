/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  ChevronRight,
  ArrowLeft,
  Download,
  Share2,
  RefreshCw,
  HeartHandshake,
  Lock,
  ShieldAlert,
  Users,
  Gamepad2,
  Flame,
  Briefcase,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  TrendingUp
} from 'lucide-react';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import { LoveStyle, Page } from './types';
import { QUESTIONS, STYLE_DETAILS } from './constants';

const IconMap: Record<string, React.ElementType> = {
  HeartHandshake,
  Lock,
  ShieldAlert,
  Users,
  Gamepad2,
  Flame,
  Briefcase,
  Sparkles
};

export default function App() {
  const [page, setPage] = useState<Page>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<LoveStyle | null>(null);
  const resultCardRef = useRef<HTMLDivElement>(null);

  const handleStart = () => setPage('quiz');

  const handleAnswer = (score: number) => {
    const questionId = QUESTIONS[currentQuestionIndex].id;
    setAnswers(prev => ({ ...prev, [questionId]: score }));

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
      }, 300);
    } else {
      setPage('loading');
    }
  };

  useEffect(() => {
    if (page === 'loading') {
      const timer = setTimeout(() => {
        calculateResult();
        setPage('result');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#fb7185', '#f472b6', '#818cf8']
        });
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [page]);

  const calculateResult = () => {
    const scores: Record<LoveStyle, number> = {
      [LoveStyle.DEVOTED]: 0,
      [LoveStyle.POSSESSIVE]: 0,
      [LoveStyle.PESSIMISTIC]: 0,
      [LoveStyle.GENUINE]: 0,
      [LoveStyle.GAME_PLAYING]: 0,
      [LoveStyle.SENSUAL]: 0,
      [LoveStyle.PRAGMATIC]: 0,
      [LoveStyle.ROMANTIC]: 0,
    };

    QUESTIONS.forEach(q => {
      scores[q.style] += answers[q.id] || 0;
    });

    let maxScore = -1;
    let winner: LoveStyle = LoveStyle.GENUINE;

    // Randomize order of keys to handle ties randomly
    const styles = Object.keys(scores) as LoveStyle[];
    styles.sort(() => Math.random() - 0.5);

    styles.forEach(style => {
      if (scores[style] > maxScore) {
        maxScore = scores[style];
        winner = style;
      }
    });

    setResult(winner);
  };

  const handleReset = () => {
    setPage('landing');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResult(null);
  };

  const downloadResult = async () => {
    if (resultCardRef.current) {
      const canvas = await html2canvas(resultCardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      const link = document.createElement('a');
      link.download = `love-style-${result}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  const shareToLine = () => {
    const url = window.location.href;
    const text = `我測出了我的愛情風格是「${result ? STYLE_DETAILS[result].name : ''}」！快來測測看你的戀愛體質吧：${url}`;
    window.open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
  };

  return (
    <div className="min-h-screen bg-[#fdf8f6] font-sans text-slate-800 selection:bg-rose-100">
      <AnimatePresence mode="wait">
        {page === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex flex-col items-center justify-center min-h-screen p-6 overflow-hidden"
          >
            {/* Animated Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{
                    x: Math.random() * 100 - 50 + '%',
                    y: '110%',
                    opacity: 0.1 + Math.random() * 0.2,
                    scale: 0.5 + Math.random() * 1
                  }}
                  animate={{
                    y: '-10%',
                    rotate: 360,
                  }}
                  transition={{
                    duration: 15 + Math.random() * 20,
                    repeat: Infinity,
                    ease: "linear",
                    delay: Math.random() * 10
                  }}
                  className="absolute text-rose-300"
                  style={{ left: `${Math.random() * 100}%` }}
                >
                  <Heart fill="currentColor" size={20 + Math.random() * 60} />
                </motion.div>
              ))}
              <div className="absolute top-1/4 -left-20 w-80 h-80 bg-rose-200/20 rounded-full blur-[100px] animate-pulse-slow" />
              <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-rose-100/30 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
              <div className="mb-8 relative">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] shadow-premium border border-rose-50"
                >
                  <Heart className="w-16 h-16 text-rose-500 fill-rose-500" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -top-3 -right-3 bg-rose-500 text-white px-4 py-1.5 rounded-full shadow-lg text-xs font-black tracking-widest"
                >
                  心理測驗
                </motion.div>
              </div>

              <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight text-slate-900 leading-[1.1]">
                在愛情裡，<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
                  你長成了什麼模樣？
                </span>
              </h1>
              <p className="text-xl text-slate-500 mb-12 leading-relaxed font-medium">
                探索深藏在潛意識中的 8 大愛情體質<br className="hidden md:block" />
                基於本土心理學『台灣人愛情風格量表』
              </p>

              <button
                onClick={handleStart}
                className="group relative flex items-center gap-3 bg-slate-900 text-white px-12 py-5 rounded-full text-2xl font-black shadow-2xl hover:bg-rose-600 transition-all duration-500 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10">開始探索之旅</span>
                <ChevronRight className="w-7 h-7 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>

              <div className="mt-12 flex items-center gap-4 text-slate-400">
                <div className="h-[1px] w-8 bg-slate-200" />
                <p className="text-sm font-bold tracking-widest uppercase">
                  預計 3 分鐘 • 24 題 • 科學量表
                </p>
                <div className="h-[1px] w-8 bg-slate-200" />
              </div>
            </div>
          </motion.div>
        )}

        {page === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col min-h-screen p-6 max-w-2xl mx-auto"
          >
            <div className="mt-8 mb-16">
              <div className="flex justify-between items-end mb-4">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest font-black text-rose-500 mb-1">Progress</span>
                  <span className="text-3xl font-black text-slate-900">
                    {currentQuestionIndex + 1}<span className="text-slate-200 mx-1">/</span>{QUESTIONS.length}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-slate-400">
                    {Math.round(((currentQuestionIndex + 1) / QUESTIONS.length) * 100)}%
                  </span>
                </div>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                  className="h-full bg-gradient-to-r from-rose-400 to-rose-600"
                />
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="mb-12"
                >
                  <div className="inline-block px-4 py-1 rounded-full bg-rose-50 text-rose-500 text-xs font-bold mb-6 border border-rose-100">
                    Question {currentQuestionIndex + 1}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">
                    {QUESTIONS[currentQuestionIndex].text}
                  </h2>
                </motion.div>
              </AnimatePresence>

              <div className="grid gap-4">
                {[
                  { label: '非常同意', score: 6, color: 'bg-rose-500 text-white hover:bg-rose-600' },
                  { label: '同意', score: 5, color: 'bg-rose-400 text-white hover:bg-rose-500' },
                  { label: '有點同意', score: 4, color: 'bg-rose-300 text-white hover:bg-rose-400' },
                  { label: '有點不同意', score: 3, color: 'bg-white border-2 border-slate-100 text-slate-500 hover:border-slate-300 hover:text-slate-700' },
                  { label: '不同意', score: 2, color: 'bg-white border-2 border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-800' },
                  { label: '非常不同意', score: 1, color: 'bg-white border-2 border-slate-300 text-slate-700 hover:border-slate-500 hover:text-slate-900' },
                ].map((option, idx) => (
                  <motion.button
                    key={option.score}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleAnswer(option.score)}
                    className={`group w-full py-5 px-8 rounded-3xl font-black text-xl text-left flex justify-between items-center transition-all duration-300 active:scale-[0.98] ${option.color} shadow-sm hover:shadow-xl`}
                  >
                    {option.label}
                    <ChevronRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mt-12 flex justify-between items-center">
              <button
                onClick={() => currentQuestionIndex > 0 && setCurrentQuestionIndex(prev => prev - 1)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 text-slate-500 font-black hover:bg-slate-200 transition-all ${currentQuestionIndex === 0 ? 'invisible' : ''}`}
              >
                <ArrowLeft className="w-5 h-5" />
                PREV
              </button>

              <div className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                Taiwanese Love Style Scale
              </div>
            </div>
          </motion.div>
        )}

        {page === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-white"
          >
            <div className="relative w-40 h-40 mb-12">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: 360
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 border-[6px] border-rose-50 border-t-rose-500 rounded-[3rem]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="w-16 h-16 text-rose-500 fill-rose-500" />
                </motion.div>
              </div>
            </div>

            <div className="space-y-4">
              <motion.h3
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-3xl font-black text-slate-900 tracking-tight"
              >
                正在解析你的愛情風格...
              </motion.h3>
              <p className="text-xl text-slate-400 font-medium">
                我們正在比對數千種情感特質，請稍候
              </p>
            </div>

            <div className="mt-16 flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -10, 0],
                    backgroundColor: ['#fb7185', '#f43f5e', '#fb7185']
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                  className="w-3 h-3 rounded-full"
                />
              ))}
            </div>
          </motion.div>
        )}

        {page === 'result' && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen pb-20 bg-slate-50"
          >
            <div className="max-w-3xl mx-auto p-4 md:p-8">
              {/* Result Preview Header */}
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-block p-3 rounded-2xl bg-white shadow-xl mb-6"
                >
                  <Heart className="w-8 h-8 text-rose-500" />
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                  測驗分析完成
                </h2>
                <p className="text-slate-400 mt-2 font-medium">這是專屬於你的愛情原力</p>
              </div>

              {/* Result Card for Sharing */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                ref={resultCardRef}
                className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 mb-12"
              >
                <div className={`p-10 md:p-20 ${STYLE_DETAILS[result].color.split(' ')[0]} text-center relative overflow-hidden`}>
                  {/* Decorative background elements */}
                  <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                    <div className="absolute -top-20 -left-20 w-80 h-80 bg-white rounded-full blur-[100px]" />
                    <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white rounded-full blur-[100px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-[40px] border-white/10 rounded-full scale-150" />
                  </div>

                  <div className="relative z-10">
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5, type: "spring" }}
                      className="inline-flex p-8 bg-white/90 backdrop-blur-md rounded-[2.5rem] mb-10 shadow-2xl"
                    >
                      {(() => {
                        const Icon = IconMap[STYLE_DETAILS[result].icon];
                        return <Icon className="w-16 h-16" />;
                      })()}
                    </motion.div>
                    <h3 className="text-lg font-black uppercase tracking-[0.3em] mb-4 opacity-70">
                      LOVE STYLE ANALYTICS
                    </h3>
                    <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none">
                      {STYLE_DETAILS[result].name}
                    </h2>
                    <div className="inline-block px-8 py-3 bg-black/5 backdrop-blur-sm rounded-full">
                      <p className="text-2xl md:text-3xl font-bold italic">
                        「{STYLE_DETAILS[result].summary}」
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-10 md:p-16 space-y-16">
                  <section>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-500">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="text-3xl font-black text-slate-900 italic tracking-tight">個人特質解析</h4>
                    </div>
                    <p className="text-slate-600 leading-relaxed mb-10 text-xl font-medium">
                      {STYLE_DETAILS[result].description}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-emerald-50/50 p-8 rounded-[2rem] border border-emerald-100 flex flex-col">
                        <h5 className="font-black text-emerald-700 text-xl mb-4 flex items-center gap-2">
                          <Sparkles className="w-5 h-5" /> 核心優勢
                        </h5>
                        <ul className="space-y-3 text-emerald-900/70 font-medium">
                          {STYLE_DETAILS[result].pros.map((p, i) => (
                            <li key={i} className="flex items-start gap-4">
                              <span className="mt-2 w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-rose-50/50 p-8 rounded-[2rem] border border-rose-100 flex flex-col">
                        <h5 className="font-black text-rose-700 text-xl mb-4 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5" /> 注意事項
                        </h5>
                        <ul className="space-y-3 text-rose-900/70 font-medium">
                          {STYLE_DETAILS[result].cons.map((c, i) => (
                            <li key={i} className="flex items-start gap-4">
                              <span className="mt-2 w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section className="relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 opacity-10 group-hover:opacity-20 transition-opacity rounded-[2.5rem]" />
                    <div className="relative p-10 md:p-14 rounded-[2.5rem] border border-amber-200">
                      <div className="flex items-center gap-4 mb-6 text-amber-900">
                        <div className="p-3 rounded-2xl bg-amber-500 text-white shadow-lg">
                          <Lightbulb className="w-8 h-8" />
                        </div>
                        <h4 className="text-3xl font-black italic tracking-tight">成長金句</h4>
                      </div>
                      <p className="text-amber-900/80 leading-relaxed text-2xl font-black italic">
                        {STYLE_DETAILS[result].advice}
                      </p>
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-4 mb-8 text-slate-900">
                      <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-500">
                        <TrendingUp className="w-8 h-8" />
                      </div>
                      <h4 className="text-3xl font-black italic tracking-tight">{STYLE_DETAILS[result].future.title}</h4>
                    </div>
                    <div className="grid gap-6">
                      {STYLE_DETAILS[result].future.items.map((item, i) => (
                        <motion.div
                          whileHover={{ x: 10 }}
                          key={i}
                          className="flex items-center gap-6 p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
                        >
                          <div className="bg-slate-950 w-12 h-12 rounded-2xl flex items-center justify-center font-black text-2xl text-white shrink-0 shadow-lg rotate-3">
                            {i + 1}
                          </div>
                          <p className="text-slate-600 font-bold text-lg">
                            {item}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  <div className="pt-12 border-t border-slate-100 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5 text-rose-300" />
                      <span className="text-slate-400 font-bold tracking-widest uppercase text-xs">
                        Authentic Taiwanese Love Project
                      </span>
                      <Heart className="w-5 h-5 text-rose-300" />
                    </div>
                    <p className="text-slate-300 text-xs font-medium">
                      © 2024 基於卓紋君教授理論開發 • 尊重專業版權
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.button
                  whileHover={{ y: -5 }}
                  onClick={downloadResult}
                  className="flex items-center justify-center gap-3 bg-white text-slate-900 shadow-xl border border-slate-200 py-6 rounded-[2rem] font-black text-xl hover:bg-slate-50 transition-all active:scale-95"
                >
                  <Download className="w-6 h-6" />
                  保存解析
                </motion.button>
                <motion.button
                  whileHover={{ y: -5 }}
                  onClick={shareToLine}
                  className="flex items-center justify-center gap-3 bg-[#06C755] text-white shadow-xl py-6 rounded-[2rem] font-black text-xl hover:opacity-90 transition-all active:scale-95"
                >
                  <Share2 className="w-6 h-6" />
                  分享好友
                </motion.button>
                <motion.button
                  whileHover={{ y: -5 }}
                  onClick={handleReset}
                  className="flex items-center justify-center gap-3 bg-slate-900 text-white shadow-xl py-6 rounded-[2rem] font-black text-xl hover:bg-black transition-all active:scale-95"
                >
                  <RefreshCw className="w-6 h-6" />
                  再測一次
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
