import React, { useState } from 'react';

const LessonView = ({ lessons, onSelectLesson, dueForReview }) => {
  const [selectedSubject, setSelectedSubject] = useState('Alle');

  const subjectStyles = {
    Alle: { bg: '#eaf4ff', color: '#2f80ed' },
    Mathe: { bg: '#fff3cd', color: '#b8860b' },
    Deutsch: { bg: '#e8f5e9', color: '#2e7d32' },
    Sachkunde: { bg: '#f3e5f5', color: '#7b1fa2' },
    Englisch: { bg: '#ffe0b2', color: '#ef6c00' }
  };
  const subjects = ['Alle', ...new Set(lessons.map(l => l.subject))];
  const filteredLessons = selectedSubject === 'Alle'
    ? lessons
    : lessons.filter(l => l.subject === selectedSubject);

  return (
    <div style={styles.container}>
      <div style={styles.heroCard}>
        <h2 style={styles.title}>🌟 Wähle dein nächstes Abenteuer</h2>
        <p style={styles.subtitle}>Lerne spaßig in Mathe, Deutsch, Sachkunde und Englisch – passend für Klasse 2 und 5.</p>
      </div>

      <div style={styles.categoryFilter}>
        {subjects.map(subject => (
          <button
            key={subject}
            type="button"
            aria-pressed={selectedSubject === subject}
            onClick={() => setSelectedSubject(subject)}
            style={{
              ...styles.categoryBtn,
              ...(selectedSubject === subject ? styles.categoryBtnActive : {})
            }}
          >
            {subject}
          </button>
        ))}
      </div>

      <div style={styles.lessonGrid}>
        {filteredLessons.map(lesson => {
          const isDueForReview = dueForReview.includes(lesson.id);
          return (
            <div
              key={lesson.id}
              onClick={() => onSelectLesson(lesson)}
              style={{
                ...styles.lessonCard,
                ...(isDueForReview ? styles.lessonCardDue : {})
              }}
            >
              {isDueForReview && <div style={styles.dueLabel}>⏰ Wiederholen!</div>}
              <div style={{ ...styles.subjectBadge, backgroundColor: subjectStyles[lesson.subject]?.bg || '#eaf4ff', color: subjectStyles[lesson.subject]?.color || '#2f80ed' }}>
                {lesson.subject}
              </div>
              <h3 style={styles.lessonTitle}>{lesson.title}</h3>
              <p style={styles.lessonDesc}>{lesson.description}</p>
              <div style={styles.gradeLabel}>Klasse {lesson.grade}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '10px 0'
  },
  heroCard: {
    background: 'linear-gradient(135deg, #fffde7 0%, #ffe082 100%)',
    borderRadius: '20px',
    padding: '24px',
    marginBottom: '20px',
    textAlign: 'center',
    boxShadow: '0 6px 16px rgba(0,0,0,0.08)'
  },
  title: {
    fontSize: '28px',
    color: '#2c3e50',
    marginBottom: '8px'
  },
  subtitle: {
    color: '#5d6d7e',
    fontSize: '16px'
  },
  categoryFilter: {
    display: 'flex',
    gap: '10px',
    marginBottom: '24px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  categoryBtn: {
    padding: '10px 18px',
    backgroundColor: '#f5f9ff',
    border: 'none',
    borderRadius: '999px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: 'bold',
    transition: 'all 0.3s ease'
  },
  categoryBtnActive: {
    backgroundColor: '#2f80ed',
    color: '#fff'
  },
  lessonGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  },
  lessonCard: {
    backgroundColor: '#fff',
    border: '3px solid #2f80ed',
    borderRadius: '16px',
    padding: '20px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
    transform: 'translateY(0)'
  },
  lessonCardDue: {
    backgroundColor: '#fff8dc',
    borderColor: '#f39c12'
  },
  dueLabel: {
    position: 'absolute',
    top: '-10px',
    right: '10px',
    backgroundColor: '#f39c12',
    color: '#fff',
    padding: '5px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  subjectBadge: {
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  lessonTitle: {
    fontSize: '20px',
    color: '#2c3e50',
    marginBottom: '10px'
  },
  lessonDesc: {
    color: '#7f8c8d',
    marginBottom: '15px',
    fontSize: '14px',
    minHeight: '42px'
  },
  gradeLabel: {
    display: 'inline-block',
    backgroundColor: '#2f80ed',
    color: '#fff',
    padding: '5px 10px',
    borderRadius: '5px',
    fontSize: '12px'
  }
};

export default LessonView;
