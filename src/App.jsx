import React, { useEffect, useState } from 'react';
import { initialLessons, generateRandomTask, generateAdaptiveLesson } from './data/lessons';
import { useSpacedRepetition } from './hooks/useSpacedRepetition';
import LessonView from './components/LessonView';
import Quiz from './components/Quiz';
import ProgressTracker from './components/ProgressTracker';
import './App.css';

function App() {
  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem('customLessons');
    return saved ? JSON.parse(saved) : initialLessons;
  });
  const [currentView, setCurrentView] = useState('lessons');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [currentTask, setCurrentTask] = useState(null);
  const [score, setScore] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const { progress, recordAnswer, getDueForReview, getWeakAreas, getSupportFocus } = useSpacedRepetition();

  useEffect(() => {
    localStorage.setItem('customLessons', JSON.stringify(lessons));
  }, [lessons]);

  const handleSelectLesson = (lesson) => {
    setSelectedLesson(lesson);
    setCurrentTask(generateRandomTask(lesson));
    setCurrentView('quiz');
    setScore(0);
    setTotalTasks(0);
  };

  const handleAnswered = (isCorrect, difficulty) => {
    const nextTotalTasks = totalTasks + 1;
    recordAnswer(selectedLesson.id, isCorrect, difficulty);
    setTotalTasks(nextTotalTasks);

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    if (nextTotalTasks >= 5) {
      setTimeout(() => {
        setCurrentView('lessons');
      }, 2000);
    } else {
      setTimeout(() => {
        setCurrentTask(generateRandomTask(selectedLesson));
      }, 1500);
    }
  };

  const addAdaptiveLesson = () => {
    const subject = ['Mathe', 'Deutsch', 'Sachkunde'][Math.floor(Math.random() * 3)];
    const grade = Math.random() > 0.5 ? 2 : 5;
    const newLesson = generateAdaptiveLesson(progress, subject, grade);
    setLessons(prev => [newLesson, ...prev]);
    setCurrentView('lessons');
  };

  const dueForReview = getDueForReview(lessons.map(l => l.id));
  const weakAreas = getWeakAreas(lessons);
  const supportFocus = getSupportFocus(lessons);

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>📘 Lern-App Sachsen</h1>
        <p style={styles.headerSubtitle}>Für Kinder der Klassen 2 und 5 in Mathe, Deutsch und Sachkunde – mit lehrplan- und klassenarbeitsnahen Aufgaben</p>
        {weakAreas.length > 0 && (
          <div style={styles.supportBanner}>
            <strong>Förderhinweis:</strong> Wir empfehlen besonders Inhalte für {supportFocus} und wiederholen schwache Bereiche wie {weakAreas.map(area => area.title).join(', ')}.
          </div>
        )}
        <div style={styles.navButtons}>
          <button
            onClick={() => setCurrentView('lessons')}
            style={{ ...styles.navBtn, ...(currentView === 'lessons' ? styles.navBtnActive : {}) }}
          >
            📚 Lektionen
          </button>
          <button
            onClick={() => setCurrentView('progress')}
            style={{ ...styles.navBtn, ...(currentView === 'progress' ? styles.navBtnActive : {}) }}
          >
            📊 Fortschritt
          </button>
          <button
            onClick={addAdaptiveLesson}
            style={styles.navBtn}
          >
            ✨ Neue Inhalte
          </button>
        </div>
      </header>

      <main style={styles.main}>
        {currentView === 'lessons' && (
          <LessonView
            lessons={lessons}
            onSelectLesson={handleSelectLesson}
            dueForReview={dueForReview}
          />
        )}

        {currentView === 'quiz' && selectedLesson && currentTask && (
          <div>
            <div style={styles.quizHeader}>
              <button
                onClick={() => setCurrentView('lessons')}
                style={styles.backBtn}
              >
                ← Zurück
              </button>
              <h2 style={styles.quizTitle}>{selectedLesson.title}</h2>
              <div style={styles.scoreDisplay}>
                {score}/{totalTasks}
              </div>
            </div>
            <Quiz
              key={`${selectedLesson.id}-${currentTask.id}`}
              task={currentTask}
              onAnswered={handleAnswered}
              showExplanation={true}
            />
          </div>
        )}

        {currentView === 'progress' && (
          <ProgressTracker
            progress={progress}
            lessons={lessons}
          />
        )}
      </main>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f4f8ff',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    background: 'linear-gradient(135deg, #2f80ed 0%, #56ccf2 100%)',
    color: '#fff',
    padding: '24px 20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
  },
  headerTitle: {
    margin: '0 0 8px 0',
    fontSize: '36px',
    textAlign: 'center'
  },
  headerSubtitle: {
    margin: '0 0 12px 0',
    textAlign: 'center',
    fontSize: '18px',
    opacity: 0.95
  },
  supportBanner: {
    maxWidth: '900px',
    margin: '0 auto 8px auto',
    padding: '10px 14px',
    borderRadius: '999px',
    backgroundColor: 'rgba(255,255,255,0.18)',
    textAlign: 'center',
    fontSize: '15px'
  },
  navButtons: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  navBtn: {
    padding: '10px 20px',
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: '#fff',
    border: 'none',
    borderRadius: '999px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'all 0.3s ease'
  },
  navBtnActive: {
    backgroundColor: '#fff',
    color: '#2f80ed'
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  },
  quizHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '10px',
    gap: '12px',
    flexWrap: 'wrap'
  },
  backBtn: {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  quizTitle: {
    margin: 0,
    color: '#2c3e50'
  },
  scoreDisplay: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2f80ed',
    backgroundColor: '#eef6ff',
    padding: '10px 20px',
    borderRadius: '5px'
  },
  createCard: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
  },
  createTitle: {
    marginBottom: '8px',
    color: '#2c3e50'
  },
  createText: {
    marginBottom: '20px',
    color: '#7f8c8d'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  row: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #dfe6e9',
    fontSize: '16px'
  },
  select: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #dfe6e9',
    fontSize: '16px',
    flex: 1,
    minWidth: '140px'
  },
  submitBtn: {
    marginTop: '8px',
    padding: '12px 16px',
    backgroundColor: '#2f80ed',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  }
};

export default App;
