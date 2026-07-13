import React, { useEffect, useState } from 'react';
import { initialLessons, generateRandomTask, generateAdaptiveLesson, generateMixedQuizLesson, mergeLessons } from './data/lessons';
import { useSpacedRepetition } from './hooks/useSpacedRepetition';
import LessonView from './components/LessonView';
import Quiz from './components/Quiz';
import ProgressTracker from './components/ProgressTracker';
import './App.css';
import { updateStreak } from './utils/streak';

const DEFAULT_GRADE = 2;
const VIEWS = {
  welcome: 'welcome',
  lessons: 'lessons',
  quiz: 'quiz',
  progress: 'progress',
  collection: 'collection'
};
const STORAGE_KEYS = {
  selectedGrade: 'selectedGrade',
  customLessons: 'customLessons',
  learningRewards: 'learningRewards'
};
const DEFAULT_REWARDS = { stars: 0, stickers: 0 };

function App() {
  const [selectedGrade, setSelectedGrade] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.selectedGrade);
    return saved ? Number(saved) : DEFAULT_GRADE;
  });
  const [gradePromptOpen, setGradePromptOpen] = useState(() => !localStorage.getItem(STORAGE_KEYS.selectedGrade));
  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.customLessons);
    const parsed = saved ? JSON.parse(saved) : [];
    return mergeLessons(parsed, initialLessons);
  });
  const [currentView, setCurrentView] = useState(VIEWS.lessons);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [currentTask, setCurrentTask] = useState(null);
  const [score, setScore] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);
  const [challengeMode, setChallengeMode] = useState(false);
  const [challengeScore, setChallengeScore] = useState(0);
  const [challengeRound, setChallengeRound] = useState(0);
  const [rewards, setRewards] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.learningRewards);
    return saved ? JSON.parse(saved) : DEFAULT_REWARDS;
  });
  const [lastReward, setLastReward] = useState(null);
  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('learningStreak');
    return saved ? JSON.parse(saved) : { streak: 0, lastActiveDate: null };
  });
  const { progress, recordAnswer, getDueForReview, getWeakAreas, getSupportFocus, resetProgress } = useSpacedRepetition();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customLessons, JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.selectedGrade, String(selectedGrade));
  }, [selectedGrade]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.learningRewards, JSON.stringify(rewards));
  }, [rewards]);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setStreak(prev => {
      const nextStreak = updateStreak(prev.streak, prev.lastActiveDate, today);
      localStorage.setItem('learningStreak', JSON.stringify(nextStreak));
      return nextStreak;
    });
  }, []);

  const resetQuizState = () => {
    setSelectedLesson(null);
    setCurrentTask(null);
    setScore(0);
    setTotalTasks(0);
    setShowCertificate(false);
    setChallengeMode(false);
    setChallengeScore(0);
    setChallengeRound(0);
  };

  const handleSelectLesson = (lesson) => {
    resetQuizState();
    setSelectedLesson(lesson);
    setCurrentTask(generateRandomTask(lesson));
    setCurrentView(VIEWS.quiz);
  };

  const handleSelectGrade = (grade) => {
    setSelectedGrade(grade);
    setGradePromptOpen(false);
    setCurrentView(VIEWS.lessons);
    localStorage.setItem(STORAGE_KEYS.selectedGrade, String(grade));
  };

  const startChallenge = () => {
    const challengeLesson = {
      ...gradeFilteredLessons[0],
      title: 'Wettkampf: Kind gegen Eltern',
      description: 'Ein besonders kniffliges Rätsel für einen spannenden Duellkampf.',
      tasks: [
        { id: 1, question: 'Ein Kind hat 24 Euro. Es kauft 3 Bücher à 6 Euro. Wie viel bleibt übrig?', options: ['6', '8', '10'], correct: 1, explanation: '3 × 6 = 18, 24 - 18 = 6' },
        { id: 2, question: 'Ein Vater hat 3 Pakete mit je 8 Äpfeln. Das Kind hat 15. Wer hat mehr?', options: ['Kind', 'Vater', 'Gleich viel'], correct: 1, explanation: '3 × 8 = 24, also hat der Vater mehr' },
        { id: 3, question: 'Wenn ein Satz ein Problem erklärt, welches Wort passt am besten?', options: ['Antwort', 'Frage', 'Lösung'], correct: 2, explanation: 'Eine Lösung ist die Antwort auf ein Problem' },
        { id: 4, question: 'Warum ist das Verständnis von Textaufgaben wichtig?', options: ['Weil man dann besser rechnen kann', 'Weil man dann schneller laufen kann', 'Weil man dann singen kann'], correct: 0, explanation: 'Textaufgaben erfordern Logik und Verständnis' }
      ]
    };
    resetQuizState();
    setSelectedLesson(challengeLesson);
    setCurrentTask(challengeLesson.tasks[0]);
    setCurrentView(VIEWS.quiz);
    setChallengeMode(true);
  };

  const handleAnswered = (isCorrect, difficulty) => {
    const nextTotalTasks = totalTasks + 1;
    const nextScore = isCorrect ? score + 1 : score;
    recordAnswer(selectedLesson.id, isCorrect, difficulty);
    setTotalTasks(nextTotalTasks);
    setScore(nextScore);

    if (challengeMode) {
      setChallengeScore(prev => prev + (isCorrect ? 1 : 0));
      setChallengeRound(prev => prev + 1);
    }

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
        setCurrentView(VIEWS.lessons);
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
    setCurrentView(VIEWS.lessons);
  };

  const startMixedQuiz = () => {
    const mixedLesson = generateMixedQuizLesson(selectedGrade);
    resetQuizState();
    setSelectedLesson(mixedLesson);
    setCurrentTask(mixedLesson.tasks[0]);
    setCurrentView(VIEWS.quiz);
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
      resetQuizState();
      setCurrentView(VIEWS.lessons);
    }
  };

  const errorTips = [
    { type: 'Rechenfehler', tip: 'Tipp: Rechne erst mit kleinen Schritten und prüfe die Zahlen noch einmal.' },
    { type: 'Textverständnis', tip: 'Tipp: Markiere wichtige Wörter im Satz, bevor du antwortest.' },
    { type: 'Satzbau', tip: 'Tipp: Achte auf Großschreibung, Satzzeichen und ein klares Verb.' }
  ];

  const weeklyPlan = [
    'Montag: 10 Minuten Mathe und 1 Sachaufgabe',
    'Dienstag: 10 Minuten Deutsch mit Satzbau',
    'Mittwoch: 10 Minuten Englisch mit einfachen Sätzen',
    'Donnerstag: 10 Minuten Wiederholung mit Eltern',
    'Freitag: 10 Minuten Quiz und kleine Belohnung'
  ];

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
          <button onClick={startChallenge} style={styles.challengeBtn}>
            ⚔️ Kind gegen Eltern
          </button>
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
          <span>🔥 Streak: {streak.streak}</span>
        </div>
        {challengeMode && (
          <div style={styles.challengeBanner}>
            ⚔️ Wettkampfstand: Kind {challengeScore} · Eltern {Math.max(0, challengeRound - challengeScore)}
          </div>
        )}
        <div style={styles.gradeToggle}>
          <button
            onClick={() => handleSelectGrade(2)}
            style={{ ...styles.gradeBtn, ...(selectedGrade === 2 ? styles.gradeBtnActive : {}) }}
          >
            Klasse 2
          </button>
          <button
            onClick={() => handleSelectGrade(5)}
            style={{ ...styles.gradeBtn, ...(selectedGrade === 5 ? styles.gradeBtnActive : {}) }}
          >
            Klasse 5
          </button>
        </div>
          <div style={styles.navButtons}>
            <button
              onClick={() => setCurrentView(VIEWS.lessons)}
              style={{ ...styles.navBtn, ...(currentView === VIEWS.lessons ? styles.navBtnActive : {}) }}
            >
              📚 Lektionen
            </button>
            <button
              onClick={() => setCurrentView(VIEWS.progress)}
              style={{ ...styles.navBtn, ...(currentView === VIEWS.progress ? styles.navBtnActive : {}) }}
            >
              📊 Fortschritt
            </button>
            <button
              onClick={() => setCurrentView(VIEWS.collection)}
              style={{ ...styles.navBtn, ...(currentView === VIEWS.collection ? styles.navBtnActive : {}) }}
            >
              🎁 Sammlung
            </button>
            <button
              onClick={addAdaptiveLesson}
              style={styles.navBtn}
            >
              ✨ Neue Inhalte
            </button>
            <button
              onClick={startMixedQuiz}
              style={styles.navBtn}
            >
              🧩 Misch-Quiz
            </button>
          </div>
        </header>

      <main style={styles.main}>
        {currentView === 'welcome' && (
          <div style={styles.welcomeCard}>
            <div style={styles.welcomeEmoji}>🌟📚✨</div>
            <h2 style={styles.welcomeTitle}>Hallo, Lernheld!</h2>
            <p style={styles.welcomeText}>Bereit für ein neues Abenteuer? Hier warten Mathe, Deutsch, Sachkunde und Englisch auf dich.</p>
            <button onClick={() => setGradePromptOpen(true)} style={styles.startBtn}>Los geht's!</button>
          </div>
        )}

        {gradePromptOpen && (
          <div style={styles.modalBackdrop}>
            <div style={styles.modalCard}>
              <h2 style={styles.modalTitle}>Für welche Klasse möchtest du lernen?</h2>
              <p style={styles.modalText}>Wähle Klasse 2 oder Klasse 5 und starte direkt mit passenden Aufgaben.</p>
              <div style={styles.modalButtons}>
                <button onClick={() => handleSelectGrade(2)} style={styles.modalBtn}>Klasse 2</button>
                <button onClick={() => handleSelectGrade(5)} style={styles.modalBtn}>Klasse 5</button>
              </div>
            </div>
          </div>
        )}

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
                {challengeMode ? `${challengeScore}/${challengeRound || 0}` : `${score}/${totalTasks}`}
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

        {currentView === 'collection' && (
          <div style={styles.collectionCard}>
            <h2 style={styles.collectionTitle}>🎁 Deine Sammelkarte</h2>
            <p style={styles.collectionText}>Hier sammeln sich deine Sterne und Sticker für jeden Lernabschnitt.</p>
            <div style={styles.collectionGrid}>
              <div style={styles.collectionBox}>
                <div style={styles.collectionIcon}>⭐</div>
                <h3 style={styles.collectionBoxTitle}>Sterne</h3>
                <p style={styles.collectionBoxValue}>{rewards.stars}</p>
              </div>
              <div style={styles.collectionBox}>
                <div style={styles.collectionIcon}>🎯</div>
                <h3 style={styles.collectionBoxTitle}>Sticker</h3>
                <p style={styles.collectionBoxValue}>{rewards.stickers}</p>
              </div>
            </div>
            <div style={styles.supportCard}>
              <h3 style={styles.supportTitle}>🧠 Hilfe bei Fehlerarten</h3>
              {errorTips.map(item => (
                <div key={item.type} style={styles.supportItem}>
                  <strong>{item.type}:</strong> {item.tip}
                </div>
              ))}
            </div>
            <div style={styles.weeklyCard}>
              <h3 style={styles.supportTitle}>📅 Wochenplan für Zuhause</h3>
              {weeklyPlan.map(item => (
                <div key={item} style={styles.supportItem}>{item}</div>
              ))}
            </div>
            <div style={styles.parentOverview}>
              <h3 style={styles.supportTitle}>👪 Eltern-Übersicht</h3>
              <p style={styles.overviewText}>Hier seht ihr auf einen Blick, was diese Woche geübt wird und wo euer Kind Unterstützung braucht.</p>
              <ul style={styles.overviewList}>
                <li>Klasse: {selectedGrade}</li>
                <li>Starker Fokus: {supportFocus}</li>
                <li>Schwache Bereiche: {weakAreas.length ? weakAreas.map(w => w.title).join(', ') : 'Noch keine Daten'}</li>
                <li>Fortschritt: {overallProgress}% richtige Antworten</li>
              </ul>
            </div>
            <div style={styles.collectionFooter}>
              <span>✨ Weiter so – jede Runde bringt neue Belohnungen.</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f7fbff',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    background: 'linear-gradient(135deg, #6ec5ff 0%, #8dd3ff 100%)',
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
    backgroundColor: 'rgba(255,255,255,0.32)',
    textAlign: 'center',
    fontSize: '15px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.12)'
  },
  parentAdvice: {
    maxWidth: '900px',
    margin: '0 auto 12px auto',
    padding: '10px 14px',
    borderRadius: '10px',
    backgroundColor: 'rgba(255,255,255,0.34)',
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
  challengeBanner: {
    maxWidth: '520px',
    margin: '0 auto 12px auto',
    padding: '10px 14px',
    borderRadius: '999px',
    backgroundColor: 'rgba(255,255,255,0.3)',
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.12)'
  },
  challengeBtn: {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '999px',
    backgroundColor: '#7b61ff',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  certificateBtn: {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '999px',
    backgroundColor: '#ffe58f',
    color: '#6d4c00',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  resetBtn: {
    padding: '10px 16px',
    border: 'none',
    borderRadius: '999px',
    backgroundColor: '#ff8e8e',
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
  modalBackdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px'
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: '20px',
    padding: '28px',
    maxWidth: '420px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 12px 28px rgba(0,0,0,0.2)'
  },
  modalTitle: {
    margin: '0 0 8px 0',
    color: '#2c3e50'
  },
  modalText: {
    margin: '0 0 16px 0',
    color: '#5d6d7e'
  },
  modalButtons: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  modalBtn: {
    padding: '12px 18px',
    border: 'none',
    borderRadius: '999px',
    backgroundColor: '#2f80ed',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px'
  },
  collectionCard: {
    background: 'linear-gradient(135deg, #fdf2ff 0%, #e8f0ff 100%)',
    borderRadius: '20px',
    padding: '24px',
    textAlign: 'center',
    boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
  },
  collectionTitle: {
    margin: '0 0 8px 0',
    color: '#4b2e83'
  },
  collectionText: {
    margin: '0 0 16px 0',
    color: '#5d6d7e'
  },
  collectionGrid: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    flexWrap: 'wrap',
    marginBottom: '16px'
  },
  collectionBox: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '20px',
    minWidth: '140px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.06)'
  },
  collectionIcon: {
    fontSize: '32px',
    marginBottom: '6px'
  },
  collectionBoxTitle: {
    margin: '0 0 4px 0',
    color: '#2c3e50'
  },
  collectionBoxValue: {
    margin: 0,
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2f80ed'
  },
  supportCard: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '18px',
    margin: '16px auto',
    maxWidth: '700px',
    textAlign: 'left',
    boxShadow: '0 4px 10px rgba(0,0,0,0.06)'
  },
  weeklyCard: {
    backgroundColor: '#f8fff1',
    borderRadius: '16px',
    padding: '18px',
    margin: '16px auto',
    maxWidth: '700px',
    textAlign: 'left',
    boxShadow: '0 4px 10px rgba(0,0,0,0.06)'
  },
  parentOverview: {
    backgroundColor: '#fff5e6',
    borderRadius: '16px',
    padding: '18px',
    margin: '16px auto',
    maxWidth: '700px',
    textAlign: 'left',
    boxShadow: '0 4px 10px rgba(0,0,0,0.06)'
  },
  overviewText: {
    margin: '0 0 12px 0',
    color: '#5d6d7e'
  },
  overviewList: {
    margin: 0,
    paddingLeft: '20px',
    color: '#2f3f52',
    lineHeight: 1.7
  },
  supportTitle: {
    margin: '0 0 10px 0',
    color: '#2c3e50'
  },
  supportItem: {
    marginBottom: '6px',
    color: '#5d6d7e'
  },
  collectionFooter: {
    color: '#7a4f00',
    fontWeight: 'bold'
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
