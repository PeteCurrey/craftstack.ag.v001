"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Star } from "lucide-react";

interface Step {
  id: number;
  question: string;
  options: { label: string; value: string; icon: string }[];
}

const steps: Step[] = [
  {
    id: 1,
    question: "What's your primary drink of choice?",
    options: [
      { label: "Craft Beer", value: "beer", icon: "🍺" },
      { label: "Craft Spirits", value: "spirits", icon: "🥃" },
      { label: "Wine", value: "wine", icon: "🍷" },
      { label: "Cider", value: "cider", icon: "🍎" },
      { label: "Mead", value: "mead", icon: "🍯" },
      { label: "A bit of everything", value: "all", icon: "✨" },
    ],
  },
  {
    id: 2,
    question: "How would you describe your palate?",
    options: [
      { label: "Bold & intense", value: "bold", icon: "🌶️" },
      { label: "Delicate & floral", value: "delicate", icon: "🌸" },
      { label: "Fruity & refreshing", value: "fruity", icon: "🍑" },
      { label: "Earthy & complex", value: "earthy", icon: "🌿" },
      { label: "Smoky & robust", value: "smoky", icon: "🔥" },
      { label: "Crisp & dry", value: "crisp", icon: "❄️" },
    ],
  },
  {
    id: 3,
    question: "Where do you most enjoy your craft drinks?",
    options: [
      { label: "At home relaxing", value: "home", icon: "🛋️" },
      { label: "With a meal", value: "food", icon: "🍽️" },
      { label: "Out at a pub or bar", value: "pub", icon: "🍻" },
      { label: "At events & festivals", value: "events", icon: "🎪" },
      { label: "Exploring new places", value: "explore", icon: "🗺️" },
    ],
  },
  {
    id: 4,
    question: "What matters most to you?",
    options: [
      { label: "Provenance & story", value: "provenance", icon: "📖" },
      { label: "Awards & ratings", value: "awards", icon: "🏆" },
      { label: "Something unusual", value: "unusual", icon: "🔬" },
      { label: "Local & independent", value: "local", icon: "📍" },
      { label: "Sustainable & organic", value: "sustainable", icon: "♻️" },
    ],
  },
];

export default function TasteQuizPage() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [complete, setComplete] = useState(false);

  const step = steps[current];
  const progress = ((current) / steps.length) * 100;

  const select = (value: string) => {
    const newAnswers = { ...answers, [step.id]: value };
    setAnswers(newAnswers);
    if (current < steps.length - 1) {
      setTimeout(() => setCurrent((c) => c + 1), 300);
    } else {
      setTimeout(() => setComplete(true), 300);
    }
  };

  const reset = () => {
    setAnswers({});
    setCurrent(0);
    setComplete(false);
  };

  return (
    <div className="min-h-screen section-dark flex flex-col">
      {/* Progress Bar */}
      <div className="w-full h-1 bg-cream/10">
        <div
          className="h-full bg-gradient-to-r from-copper to-gold transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-grow flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {!complete ? (
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="text-center mb-10">
                  <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">
                    Step {current + 1} of {steps.length}
                  </p>
                  <h1 className="font-display text-3xl md:text-5xl text-cream leading-tight">
                    {step.question}
                  </h1>
                </div>

                {/* Options */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {step.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => select(opt.value)}
                      className={`group flex flex-col items-center gap-2 p-5 rounded-sm border transition-all duration-150 ${
                        answers[step.id] === opt.value
                          ? "border-gold bg-gold/15 text-cream"
                          : "border-cream/10 bg-cream/5 text-cream/70 hover:border-gold/40 hover:bg-gold/5 hover:text-cream"
                      }`}
                    >
                      <span className="text-2xl">{opt.icon}</span>
                      <span className="font-medium text-sm text-center">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={24} className="text-gold fill-gold" />
                  ))}
                </div>
                <h2 className="font-display text-4xl md:text-5xl text-cream mb-4">
                  Your Taste Profile is Ready
                </h2>
                <p className="text-cream/60 leading-relaxed mb-8 max-w-md mx-auto">
                  Based on your answers, we've built a personalised discovery
                  feed of producers and products perfectly matched to your
                  palate. Create your free account to see them.
                </p>
                <div className="flex flex-wrap gap-3 justify-center mb-10">
                  <Link href="/auth/signup" className="btn-gold">
                    Create Free Account
                    <ChevronRight size={16} />
                  </Link>
                  <Link href="/producers" className="btn-ghost">
                    Browse Producers
                  </Link>
                </div>
                <button
                  onClick={reset}
                  className="text-cream/30 text-sm hover:text-cream/60 transition-colors"
                >
                  Retake the quiz
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
