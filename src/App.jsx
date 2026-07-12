import React, { useEffect, useState } from 'react';
import { initialLessons, generateRandomTask, generateAdaptiveLesson } from './data/lessons';
import { useSpacedRepetition } from './hooks/useSpacedRepetition';
import LessonView from './components/LessonView';
import Quiz from './components/Quiz';
import ProgressTracker from './components/ProgressTracker';
import './App.css';

function App() {
  const [selectedGrade, setSelectedGrade] = useState(() => {
    const saved = localStorage.getItem('selectedGrade');
    return saved ? Number(saved) : 2;
  });
  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem('customLessons');
    return saved ? JSON.parse(saved) : initialLessons;
  });
  const [currentView, setCurrentView] = useState('lessons');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [currentTask, setCurrentTask] = useState(null);
  const [score, setScore] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);
  const [rewards, setRewards] = useState(() => {
    const saved = localStorage.getItem('learningRewards');
    return saved ? JSON.parse(saved) : { stars: 0, stickers: 0 };
  });
  const [lastReward, setLastReward] = useState(null);
  const { progress, recordAnswer, getDueForReview, getWeakAreas, getSupportFocus, resetProgress } = useSpacedRepetition();

  useEffect(() => {
    localStorage.setItem('customLessons', JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem('selectedGrade', String(selectedGrade));
  }, [selectedGrade]);

  useEffect(() => {
    localStorage.setItem('learningRewards', JSON.stringify(rewards));
  }, [rewards]);

  const handleSelectLesson = (lesson) => {
    setSelectedLesson(lesson);
    setCurrentTask(generateRandomTask(lesson));
    setCurrentView('quiz');
    setScore(0);
    setTotalTasks(0);
  };

  const handleAnswered = (isCorrect, difficulty) => {
    const nextTotalTasks = totalTasks + 1;
    const nextScore = isCorrect ? score + 1 : score;
    recordAnswer(selectedLesson.id, isCorrect, difficulty);
    setTotalTasks(nextTotalTasks);
    setScore(nextScore);

    if (nextTotalTasks >= 5) {
      const rewardText = nextScore >= 4
        ? '🎉 Super! Du hast einen Sticker verdient!'
        : '⭐ Gut gemacht! Ein neuer Stern ist dein Lohn!';
      setRewards(prev => ({
        stars: prev.stars + 1,
        stickers: prev.stickers + (nextScore >= 4 ? 1 : 0)
      }));
      setLastReward(rewardText);
      setTimeout(() => {
        setCurrentView('lessons');
        setTimeout(() => setLastReward(null), 3500);
      }, 1800);
    } else {
      setTimeout(() => {
        setCurrentTask(generateRandomTask(selectedLesson));
      }, 1500);
    }
  };

  const addAdaptiveLesson = () => {
    const subject = ['Mathe', 'Deutsch', 'Sachkunde', 'Englisch'][Math.floor(Math.random() * 4)];
    const grade = selectedGrade;
    const newLesson = generateAdaptiveLesson(progress, subject, grade);
    setLessons(prev => [newLesson, ...prev]);
    setCurrentView('lessons');
  };

  const gradeFilteredLessons = lessons.filter(lesson => lesson.grade === selectedGrade);
  const dueForReview = getDueForReview(gradeFilteredLessons.map(l => l.id));
  const weakAreas = getWeakAreas(gradeFilteredLessons);
  const supportFocus = getSupportFocus(gradeFilteredLessons);
  const completedLessons = gradeFilteredLessons.filter(lesson => (progress[lesson.id]?.attempts || 0) > 0).length;
  const masteredLessons = gradeFilteredLessons.filter(lesson => (progress[lesson.id]?.successRate || 0) >= 70).length;
  const gradeProgressEntries = gradeFilteredLessons
    .map(lesson => progress[lesson.id])
    .filter(Boolean);
  const correctAnswers = gradeProgressEntries.reduce((sum, entry) => sum + (entry?.correct || 0), 0);
  const totalAttempts = gradeProgressEntries.reduce((sum, entry) => sum + (entry?.attempts || 0), 0);
  const overallProgress = totalAttempts > 0 ? Math.round((correctAnswers / totalAttempts) * 100) : 0;

  const handleResetProgress = () => {
    if (window.confirm('Möchtest du deine Ergebnisse wirklich zurücksetzen?')) {
      resetProgress();
      setCurrentView('lessons');
      setSelectedLesson(null);
      setCurrentTask(null);
      setScore(0);
      setTotalTasks(0);
      setShowCertificate(false);
    }
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>🌈 Lern-App Sachsen</h1>
        <p style={styles.headerSubtitle}>Für Kinder der Klassen 2 und 5 in Mathe, Deutsch, Sachkunde und Englisch – mit bunten, spielerischen Aufgaben</p>
        {weakAreas.length > 0 && (
          <div style={styles.supportBanner}>
            <strong>Förderhinweis:</strong> Wir empfehlen besonders Inhalte für {supportFocus} und wiederholen schwache Bereiche wie {weakAreas.map(area => area.title).join(', ')}.
          </div>
        )}
        <div style={styles.parentAdvice}>
          Eltern-Tipp: Die App mischt einfache, mittlere und schwierige Aufgaben automatisch und baut gezielt an den schwächsten Punkten auf.
        </div>
        <div style={styles.actionRow}>
          <button onClick={() => setShowCertificate(prev => !prev)} style={styles.certificateBtn}>
            🏅 Zertifikat ansehen
          </button>
          <button onClick={handleResetProgress} style={styles.resetBtn}>
            🔄 Ergebnisse zurücksetzen
          </button>
        </div>
        <div style={styles.rewardBar}>
          <span>⭐ Sterne: {rewards.stars}</span>
          <span>🎯 Sticker: {rewards.stickers}</span>
        </div>
        <div style={styles.gradeToggle}>
          <button
            onClick={() => setSelectedGrade(2)}
            style={{ ...styles.gradeBtn, ...(selectedGrade === 2 ? styles.gradeBtnActive : {}) }}
          >
            Klasse 2
          </button>
          <button
            onClick={() => setSelectedGrade(5)}
            style={{ ...styles.gradeBtn, ...(selectedGrade === 5 ? styles.gradeBtnActive : {}) }}
          >
            Klasse 5
          </button>
        </div>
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
          <>
            {lastReward && (
              <div style={styles.rewardBanner}>
                {lastReward}
              </div>
            )}
            {showCertificate && (
              <div style={styles.certificateCard}>
                <div style={styles.certificateBadge}>🏆</div>
                <h3 style={styles.certificateTitle}>Super gemacht, Lernheld!</h3>
                <p style={styles.certificateText}>
                  Für Klasse {selectedGrade} hast du bereits {completedLessons} von {gradeFilteredLessons.length} Lernkarten begonnen und {masteredLessons} davon gut gemeistert.
                </p>
                <div style={styles.certificateStats}>
                  <span>✅ Richtige Antworten: {overallProgress}%</span>
                  <span>⭐ Lernfortschritt: {completedLessons}/{gradeFilteredLessons.length}</span>
                </div>
              </div>
            )}
            <LessonView
              lessons={gradeFilteredLessons}
              onSelectLesson={handleSelectLesson}
              dueForReview={dueForReview}
            />
          </>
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
            lessons={gradeFilteredLessons}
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
    textAlign: 'center',
    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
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
    backgroundColor: 'rgba(255,255,255,0.24)',
    textAlign: 'center',
    fontSize: '15px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.12)'
  },
  parentAdvice: {
    maxWidth: '900px',
    margin: '0 auto 12px auto',
    padding: '10px 14px',
    borderRadius: '10px',
    backgroundColor: 'rgba(255,255,255,0.28)',
    textAlign: 'center',
    fontSize: '14px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.12)'
  },
  actionRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '10px'
  },
  rewardBar: {
    display: 'flex',
    justifyContent: 'center',
    gap: '14px',
    flexWrap: 'wrap',
    marginBottom: '12px',
    fontWeight: 'bold',
    color: '#fff'
  },
  certificateBtn: {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '999px',
    backgroundColor: '#ffd166',
    color: '#5b3c00',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  resetBtn: {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '999px',
    backgroundColor: '#ff6b6b',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  gradeToggle: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '12px',
    flexWrap: 'wrap'
  },
  gradeBtn: {
    padding: '10px 16px',
    border: '2px solid rgba(255,255,255,0.7)',
    borderRadius: '999px',
    backgroundColor: 'rgba(255,255,255,0.16)',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  gradeBtnActive: {
    backgroundColor: '#fff',
    color: '#2f80ed',
    borderColor: '#fff'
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
  rewardBanner: {
    background: 'linear-gradient(135deg, #ffef9f 0%, #ffd166 100%)',
    color: '#6a4700',
    borderRadius: '16px',
    padding: '12px 16px',
    marginBottom: '16px',
    textAlign: 'center',
    fontWeight: 'bold',
    boxShadow: '0 4px 10px rgba(0,0,0,0.08)'
  },
  certificateCard: {
    background: 'linear-gradient(135deg, #fff3c4 0%, #ffe082 100%)',
    borderRadius: '20px',
    padding: '24px',
    marginBottom: '20px',
    textAlign: 'center',
    boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
  },
  certificateBadge: {
    fontSize: '42px',
    marginBottom: '6px'
  },
  certificateTitle: {
    margin: '0 0 8px 0',
    color: '#7a4f00'
  },
  certificateText: {
    margin: '0 0 12px 0',
    color: '#6b4f00',
    fontSize: '16px'
  },
  certificateStats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    flexWrap: 'wrap',
    fontWeight: 'bold',
    color: '#7a4f00'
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
