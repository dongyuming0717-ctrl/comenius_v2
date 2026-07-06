"use client";

import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import type { TMUAPaper } from "@/data/tmua-papers";
import { letterToIndex } from "@/data/tmua-papers";

export const TMUA_EXAM_DURATION = 75 * 60;

interface TMUAExamState {
  paper: TMUAPaper | null;
  view: "select" | "intro" | "exam" | "results";
  currentQ: number;
  answers: Record<number, number | null>;
  flagged: Record<number, boolean>;
  timeRemaining: number;
  score: number | null;
  totalAnswered: number;
  correctCount: number;

  selectPaper: (paper: TMUAPaper) => void;
  startExam: () => void;
  setAnswer: (q: number, a: number) => void;
  clearAnswer: (q: number) => void;
  toggleFlag: (q: number) => void;
  tick: () => void;
  submitExam: () => void;
  goToQuestion: (q: number) => void;
  resetExam: () => void;
}

export function computeTMUAScale(rawScore: number): number {
  if (rawScore >= 19) return 9.0;
  if (rawScore >= 17) return 8.0;
  if (rawScore >= 15) return 7.0;
  if (rawScore >= 13) return 6.5;
  if (rawScore >= 11) return 6.0;
  if (rawScore >= 9) return 5.0;
  if (rawScore >= 7) return 4.0;
  if (rawScore >= 5) return 3.0;
  if (rawScore >= 3) return 2.0;
  return 1.0;
}

export const useTMUAExamStore = create<TMUAExamState>()(
  devtools(
    persist(
      (set, get) => ({
        paper: null,
        view: "select",
        currentQ: 0,
        answers: {},
        flagged: {},
        timeRemaining: TMUA_EXAM_DURATION,
        score: null,
        totalAnswered: 0,
        correctCount: 0,

        selectPaper: (paper) =>
          set({
            paper,
            view: "intro",
            timeRemaining: TMUA_EXAM_DURATION,
            answers: {},
            flagged: {},
            score: null,
            totalAnswered: 0,
            correctCount: 0,
            currentQ: 0,
          }),

        startExam: () => set({ view: "exam", timeRemaining: TMUA_EXAM_DURATION }),

        setAnswer: (q, a) =>
          set((s) => ({ answers: { ...s.answers, [q]: a } })),

        clearAnswer: (q) =>
          set((s) => {
            const ans = { ...s.answers };
            delete ans[q];
            return { answers: ans };
          }),

        toggleFlag: (q) =>
          set((s) => ({ flagged: { ...s.flagged, [q]: !s.flagged[q] } })),

        tick: () =>
          set((s) => {
            const t = s.timeRemaining - 1;
            if (t <= 0) { get().submitExam(); return { timeRemaining: 0 }; }
            return { timeRemaining: t };
          }),

        submitExam: () => {
          const { answers, paper } = get();
          if (!paper) return;
          let correct = 0;
          let answered = 0;
          for (let i = 0; i < paper.questionCount; i++) {
            if (answers[i] !== undefined && answers[i] !== null) {
              answered++;
              const correctIdx = letterToIndex(paper.answers[i] || "?");
              if (answers[i] === correctIdx && correctIdx >= 0) correct++;
            }
          }
          set({ view: "results", score: correct, totalAnswered: answered, correctCount: correct });
        },

        goToQuestion: (q) => set({ currentQ: q }),
        resetExam: () =>
          set({
            view: "select", paper: null, answers: {}, flagged: {},
            score: null, totalAnswered: 0, correctCount: 0, currentQ: 0,
          }),
      }),
      {
        name: "tmua-exam-storage",
        partialize: (state) => ({
          answers: state.answers, flagged: state.flagged,
          view: state.view, paper: state.paper,
          currentQ: state.currentQ, timeRemaining: state.timeRemaining,
        }),
      }
    ),
    { name: "TMUAExamStore" }
  )
);
