import { useState, useEffect } from 'react';

const STORAGE_KEY = 'mathProgress';
const REVIEW_INTERVALS = {
  easy: 7,
  medium: 3,
  hard: 1
};

export const useSpacedRepetition = () => {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const calculateNextReview = (difficulty) => {
    const days = REVIEW_INTERVALS[difficulty] || REVIEW_INTERVALS.medium;
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + days);
    return nextDate.toISOString();
  };

  const recordAnswer = (lessonId, correct, difficulty = 'medium') => {
    setProgress(prev => {
      const previousEntry = prev[lessonId] || {};
      const attempts = (previousEntry.attempts || 0) + 1;
      const correctAnswers = (previousEntry.correct || 0) + (correct ? 1 : 0);

      return {
        ...prev,
        [lessonId]: {
          attempts,
          correct: correctAnswers,
          lastAttempt: new Date().toISOString(),
          nextReview: calculateNextReview(difficulty),
          successRate: Math.round((correctAnswers / attempts) * 100)
        }
      };
    });
  };

  // Gibt Lektionen zurück, die wiederholt werden müssen
  const getDueForReview = (lessonIds) => {
    const now = new Date();
    return lessonIds.filter(id => {
      const lesson = progress[id];
      if (!lesson) return true; // Neue Lektion
      return new Date(lesson.nextReview) <= now;
    });
  };

  const getWeakAreas = (lessons) => {
    const entries = lessons
      .map(lesson => ({
        lesson,
        data: progress[lesson.id]
      }))
      .filter(entry => entry.data);

    const weakAreas = entries
      .map(entry => ({
        id: entry.lesson.id,
        title: entry.lesson.title,
        subject: entry.lesson.subject,
        successRate: entry.data.successRate || 0,
        attempts: entry.data.attempts || 0
      }))
      .sort((a, b) => a.successRate - b.successRate)
      .slice(0, 3);

    return weakAreas;
  };

  const getSupportFocus = (lessons) => {
    const weakAreas = getWeakAreas(lessons);
    if (!weakAreas.length) return 'Mathe';

    const weakest = weakAreas[0];
    if (weakest.subject === 'Deutsch') return 'Deutsch';
    if (weakest.subject === 'Sachkunde') return 'Sachkunde';
    if (weakest.subject === 'Englisch') return 'Englisch';
    return 'Mathe';
  };

  const resetProgress = () => {
    setProgress({});
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    progress,
    recordAnswer,
    getDueForReview,
    getSuccessRate: (lessonId) => progress[lessonId]?.successRate || 0,
    getWeakAreas,
    getSupportFocus,
    resetProgress
  };
};
