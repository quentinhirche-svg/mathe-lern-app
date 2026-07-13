import { initialLessons, generateAdaptiveLesson, generateMixedQuizLesson, mergeLessons } from './lessons';

describe('Lerninhalte', () => {
  it('enthält Lerninhalte für Mathematik, Deutsch und Sachkunde sowie für Klasse 2 und 5', () => {
    const subjects = [...new Set(initialLessons.map((lesson) => lesson.subject))];
    const grades = [...new Set(initialLessons.map((lesson) => lesson.grade))];

    expect(subjects).toEqual(expect.arrayContaining(['Mathe', 'Deutsch', 'Sachkunde']));
    expect(grades).toEqual(expect.arrayContaining([2, 5]));
  });

  it('erzeugt automatisch eine neue adaptive Lehrplan-Lektion', () => {
    const lesson = generateAdaptiveLesson({}, 'Mathe', 2);

    expect(lesson.subject).toBe('Mathe');
    expect(lesson.grade).toBe(2);
    expect(lesson.category).toBe('Lehrplan');
    expect(lesson.description).toContain('Lehrplan');
    expect(lesson.tasks.length).toBeGreaterThan(0);
  });

  it('erzeugt einen Mischquiz-Test aus mehreren Fächern', () => {
    const lesson = generateMixedQuizLesson(2);

    expect(lesson.subject).toBe('Mix');
    expect(lesson.grade).toBe(2);
    expect(lesson.tasks.length).toBeGreaterThan(0);
    expect(new Set(lesson.tasks.map(task => task.sourceSubject)).size).toBeGreaterThan(1);
  });

  it('mischt alte gespeicherte Lektionen mit neuen Standardlektionen zusammen', () => {
    const mergedLessons = mergeLessons([{ id: 999, title: 'Eigene Lektion', subject: 'Mathe', grade: 2, tasks: [] }], initialLessons);

    expect(mergedLessons.some(lesson => lesson.subject === 'Englisch' && lesson.grade === 5)).toBe(true);
    expect(mergedLessons.some(lesson => lesson.id === 999)).toBe(true);
  });
});
