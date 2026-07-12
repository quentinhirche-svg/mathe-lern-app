import { initialLessons, generateAdaptiveLesson } from './lessons';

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
});
