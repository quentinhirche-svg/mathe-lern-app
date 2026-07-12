export const initialLessons = [
  {
    id: 1,
    title: "Zahlen bis 100",
    subject: "Mathe",
    category: "Rechnen",
    description: "Übe Addition und Subtraktion mit kleinen Zahlen.",
    grade: 2,
    tasks: [
      { id: 1, question: "23 + 14 = ?", options: [35, 37, 39], correct: 1, explanation: "23 + 14 = 37" },
      { id: 2, question: "48 - 12 = ?", options: [34, 36, 38], correct: 1, explanation: "48 - 12 = 36" },
      { id: 3, question: "7 + 8 = ?", options: [14, 15, 16], correct: 1, explanation: "7 + 8 = 15" },
      { id: 4, question: "30 - 7 = ?", options: [21, 22, 23], correct: 2, explanation: "30 - 7 = 23" }
    ]
  },
  {
    id: 2,
    title: "Malreihen und Teile",
    subject: "Mathe",
    category: "Malnehmen",
    description: "Lerne das kleine Einmaleins und einfache Teilaufgaben.",
    grade: 2,
    tasks: [
      { id: 1, question: "3 × 4 = ?", options: [10, 11, 12], correct: 2, explanation: "3 mal 4 ist 12" },
      { id: 2, question: "12 : 3 = ?", options: [3, 4, 5], correct: 1, explanation: "12 geteilt durch 3 ergibt 4" },
      { id: 3, question: "2 × 6 = ?", options: [10, 12, 14], correct: 1, explanation: "2 mal 6 ist 12" },
      { id: 4, question: "8 : 2 = ?", options: [3, 4, 6], correct: 1, explanation: "8 geteilt durch 2 ergibt 4" }
    ]
  },
  {
    id: 3,
    title: "Große Zahlen rechnen",
    subject: "Mathe",
    category: "Rechnen",
    description: "Übe Addition und Subtraktion mit Zahlen bis 1000.",
    grade: 5,
    tasks: [
      { id: 1, question: "245 + 136 = ?", options: [371, 381, 391], correct: 1, explanation: "245 + 136 = 381" },
      { id: 2, question: "600 - 275 = ?", options: [325, 335, 345], correct: 0, explanation: "600 - 275 = 325" },
      { id: 3, question: "128 + 47 = ?", options: [165, 175, 185], correct: 1, explanation: "128 + 47 = 175" },
      { id: 4, question: "500 - 118 = ?", options: [372, 382, 392], correct: 2, explanation: "500 - 118 = 382" }
    ]
  },
  {
    id: 4,
    title: "Silben und Wörter",
    subject: "Deutsch",
    category: "Lesen",
    description: "Finde Silben und erkenne kurze Wörter schnell.",
    grade: 2,
    tasks: [
      { id: 1, question: "Welches Wort hat 2 Silben?", options: ["Haus", "Kuchen", "Schule"], correct: 2, explanation: "Schu-le hat zwei Silben" },
      { id: 2, question: "Welches Wort ist ein Nomen?", options: ["laufen", "Baum", "schnell"], correct: 1, explanation: "Baum ist ein Nomen" },
      { id: 3, question: "Welche Silbe passt zu 'Lau-'?", options: ["-ne", "-fen", "-ter"], correct: 1, explanation: "Laufen ist ein passendes Wort" },
      { id: 4, question: "Welches Wort ist richtig geschrieben?", options: ["Auto", "Aotu", "Autto"], correct: 0, explanation: "Auto ist richtig geschrieben" }
    ]
  },
  {
    id: 5,
    title: "Satzzeichen und Nomen",
    subject: "Deutsch",
    category: "Schreiben",
    description: "Lerne, wie Sätze richtig enden und wie Nomen erkannt werden.",
    grade: 5,
    tasks: [
      { id: 1, question: "Welche Satzzeichen passen am Ende?", options: [".", "!", "?"], correct: 0, explanation: "Ein normaler Aussagesatz endet mit einem Punkt" },
      { id: 2, question: "Welches Wort ist ein Nomen?", options: ["springen", "Mädchen", "fröhlich"], correct: 1, explanation: "Mädchen ist ein Nomen" },
      { id: 3, question: "Welcher Satz ist korrekt?", options: ["Der Hund bellt.", "Der Hund bellt", "Der Hund bellt!"], correct: 0, explanation: "Ein Aussagesatz endet mit einem Punkt" },
      { id: 4, question: "Was ist ein Verb?", options: ["Haus", "laufen", "Blume"], correct: 1, explanation: "Laufen ist ein Verb" }
    ]
  },
  {
    id: 6,
    title: "Wetter und Jahreszeiten",
    subject: "Sachkunde",
    category: "Natur",
    description: "Erfahre, wie Wetter und Jahreszeiten sich verändern.",
    grade: 2,
    tasks: [
      { id: 1, question: "Welche Jahreszeit ist kalt?", options: ["Sommer", "Winter", "Herbst"], correct: 1, explanation: "Im Winter ist es meist kalt" },
      { id: 2, question: "Was fällt im Winter?", options: ["Schnee", "Sand", "Blätter"], correct: 0, explanation: "Im Winter kann Schnee fallen" },
      { id: 3, question: "Wann scheint die Sonne am meisten?", options: ["Winter", "Sommer", "Herbst"], correct: 1, explanation: "Im Sommer scheint die Sonne oft länger" },
      { id: 4, question: "Welche Jahreszeit bringt viele Blüten?", options: ["Frühling", "Winter", "Herbst"], correct: 0, explanation: "Im Frühling blühen viele Pflanzen" }
    ]
  },
  {
    id: 7,
    title: "Sachsen entdecken",
    subject: "Sachkunde",
    category: "Region",
    description: "Lerne etwas über Orte, Natur und Tiere in Sachsen.",
    grade: 5,
    tasks: [
      { id: 1, question: "Wie heißt die Hauptstadt von Sachsen?", options: ["Leipzig", "Dresden", "Chemnitz"], correct: 1, explanation: "Die Hauptstadt von Sachsen ist Dresden" },
      { id: 2, question: "Welcher Fluss fließt durch Sachsen?", options: ["Nil", "Elbe", "Rhein"], correct: 1, explanation: "Die Elbe ist ein wichtiger Fluss in Sachsen" },
      { id: 3, question: "Welches Tier lebt oft im Wald?", options: ["Känguru", "Hase", "Delfin"], correct: 1, explanation: "Ein Hase kann im Wald leben" },
      { id: 4, question: "Was ist eine wichtige Naturressource in Sachsen?", options: ["Wüste", "Kohle", "Ozean"], correct: 1, explanation: "Kohle ist ein wichtiger Rohstoff" }
    ]
  },
  {
    id: 8,
    title: "Farben und Tiere",
    subject: "Englisch",
    category: "Wortschatz",
    description: "Lerne einfache englische Wörter zu Farben und Tieren.",
    grade: 2,
    tasks: [
      { id: 1, question: "What color is the sun?", options: ["blue", "yellow", "green"], correct: 1, explanation: "The sun is yellow." },
      { id: 2, question: "What is a cat?", options: ["an animal", "a car", "a book"], correct: 0, explanation: "A cat is an animal." },
      { id: 3, question: "How do you say 'rot' in English?", options: ["red", "blue", "green"], correct: 0, explanation: "red means rot." },
      { id: 4, question: "Which animal says 'moo'?", options: ["dog", "cow", "bird"], correct: 1, explanation: "A cow says moo." }
    ]
  },
  {
    id: 9,
    title: "Everyday English",
    subject: "Englisch",
    category: "Alltag",
    description: "Übe einfache Sätze für den Alltag auf Englisch.",
    grade: 5,
    tasks: [
      { id: 1, question: "How do you say 'Hallo' in English?", options: ["Hello", "Goodbye", "Please"], correct: 0, explanation: "Hello means Hallo." },
      { id: 2, question: "What is the correct sentence?", options: ["I am happy.", "I am happy", "I am happy!"], correct: 0, explanation: "A simple sentence ends with a period." },
      { id: 3, question: "Which word is a school item?", options: ["book", "tree", "river"], correct: 0, explanation: "A book is a school item." },
      { id: 4, question: "What does 'please' mean?", options: ["bitte", "danke", "nein"], correct: 0, explanation: "Please means bitte." }
    ]
  }
];

export const lessons = initialLessons;

export const generateRandomTask = (lesson) => {
  return lesson.tasks[Math.floor(Math.random() * lesson.tasks.length)];
};

const getCurriculumTemplates = (subject, grade) => {
  if (subject === 'Englisch') {
    if (grade === 2) {
      return [
        {
          title: 'Wortschatz und Farben',
          description: 'Einfache englische Aufgaben zu Farben, Tieren und Alltagssprache.',
          tasks: [
            { question: 'What color is the sky?', options: ['red', 'blue', 'green'], correct: 1, explanation: 'The sky is blue.' },
            { question: 'What animal says "moo"?', options: ['dog', 'cow', 'cat'], correct: 1, explanation: 'A cow says moo.' },
            { question: 'How do you say "rot"?', options: ['red', 'green', 'yellow'], correct: 0, explanation: 'red means rot.' },
            { question: 'Which word is a number?', options: ['three', 'tree', 'table'], correct: 0, explanation: 'three is a number.' }
          ]
        },
        {
          title: 'Einfaches Sprechen',
          description: 'Spielerische Übungen zu Wörtern und kleinen Sätzen.',
          tasks: [
            { question: 'What is your name?', options: ['Mein Name ist...', 'Ich bin müde', 'Das ist ein Hund'], correct: 0, explanation: 'This is a common question about your name.' },
            { question: 'What is a cat?', options: ['a color', 'an animal', 'a car'], correct: 1, explanation: 'A cat is an animal.' },
            { question: 'How do you say "Hallo"?', options: ['Hello', 'Goodbye', 'Please'], correct: 0, explanation: 'Hello means Hallo.' },
            { question: 'Which animal can fly?', options: ['bird', 'fish', 'dog'], correct: 0, explanation: 'A bird can fly.' }
          ]
        }
      ];
    }

    return [
      {
        title: 'Alltag auf Englisch',
        description: 'Lehrplannahe Übungen zu Alltagssprache und einfachen Sätzen.',
        tasks: [
          { question: 'How do you say "bitte"?', options: ['please', 'thanks', 'hello'], correct: 0, explanation: 'please means bitte.' },
          { question: 'What is the correct sentence?', options: ['I am happy.', 'I am happy', 'I am happy!'], correct: 0, explanation: 'A simple sentence ends with a period.' },
          { question: 'Which word is a school item?', options: ['book', 'tree', 'river'], correct: 0, explanation: 'A book is a school item.' },
          { question: 'How do you ask for a name?', options: ['What is your name?', 'My name is', 'I am fine'], correct: 0, explanation: 'This is a common question about a name.' }
        ]
      },
      {
        title: 'Wortschatz und Schreiben',
        description: 'Übungen zu Wörtern, Fragen und kurzen Sätzen.',
        tasks: [
          { question: 'Which word means "schön"?', options: ['beautiful', 'table', 'chair'], correct: 0, explanation: 'beautiful means schön.' },
          { question: 'What do you say at the end of a question?', options: ['.', '!', '?'], correct: 2, explanation: 'A question ends with a question mark.' },
          { question: 'Which word is a family member?', options: ['mother', 'book', 'window'], correct: 0, explanation: 'mother is a family member.' },
          { question: 'What does "thank you" mean?', options: ['bitte', 'danke', 'tschüss'], correct: 1, explanation: 'thank you means danke.' }
        ]
      }
    ];
  }

  if (subject === 'Deutsch') {
    if (grade === 2) {
      return [
        {
          title: 'Wortarten und Silben',
          description: 'Lehrplanorientierte Aufgaben zu Silben, Nomen und Satzzeichen.',
          tasks: [
            { question: 'Welches Wort hat zwei Silben?', options: ['Hund', 'Schule', 'Baum'], correct: 1, explanation: 'Schu-le hat zwei Silben.' },
            { question: 'Welches Wort ist ein Nomen?', options: ['laufen', 'Kugel', 'schnell'], correct: 1, explanation: 'Kugel ist ein Nomen.' },
            { question: 'Welcher Satz endet richtig?', options: ['Der Vogel singt', 'Der Vogel singt.', 'Der Vogel singt!'], correct: 1, explanation: 'Ein Aussagesatz endet mit einem Punkt.' },
            { question: 'Welches Wort ist richtig geschrieben?', options: ['Haus', 'Hause', 'Hous'], correct: 0, explanation: 'Haus ist richtig geschrieben.' }
          ]
        },
        {
          title: 'Lesen und Schreiben',
          description: 'Klassenarbeitsnahe Übungen zu Wortschatz und Satzbau.',
          tasks: [
            { question: 'Welches Wort passt zu „klein“?', options: ['groß', 'winzig', 'lang'], correct: 1, explanation: 'Winzig ist ein ähnliches Wort.' },
            { question: 'Wo gehört das Satzzeichen hin?', options: ['Am Ende eines Satzes.', 'In der Mitte.', 'Gar nicht.'], correct: 0, explanation: 'Ein Satz endet mit einem Satzzeichen.' },
            { question: 'Welches Wort ist ein Verb?', options: ['Baum', 'springen', 'Blume'], correct: 1, explanation: 'springen ist ein Verb.' },
            { question: 'Welches Wort gehört zu den Personen?', options: ['Mutter', 'Tisch', 'Schnee'], correct: 0, explanation: 'Mutter ist eine Person.' }
          ]
        }
      ];
    }

    return [
      {
        title: 'Textverständnis und Grammatik',
        description: 'Lehrplanorientierte Aufgaben zu Satzbau, Wortarten und Textverständnis.',
        tasks: [
          { question: 'Welche Aussage passt zum Text?', options: ['Der Text ist ein Gedicht.', 'Der Text ist ein Bericht.', 'Der Text ist ein Rezept.'], correct: 1, explanation: 'Ein Bericht informiert über ein Thema.' },
          { question: 'Welches Wort ist ein Nomen?', options: ['lesen', 'Mädchen', 'schnell'], correct: 1, explanation: 'Mädchen ist ein Nomen.' },
          { question: 'Welcher Satz ist korrekt?', options: ['Wir gehen heute in den Park.', 'Wir gehen heute in den Park', 'Wir gehen heute in den Park!'], correct: 0, explanation: 'Ein Aussagesatz endet mit einem Punkt.' },
          { question: 'Was ist ein Verb?', options: ['Haus', 'laufen', 'Blume'], correct: 1, explanation: 'laufen ist ein Verb.' }
        ]
      },
      {
        title: 'Klassenarbeitsnahes Schreiben',
        description: 'Übungen zu Texten, Satzzeichen und Wortarten nach dem Lehrplan.',
        tasks: [
          { question: 'Welches Wort ist ein Adjektiv?', options: ['rot', 'laufen', 'Maus'], correct: 0, explanation: 'rot beschreibt ein Wort und ist ein Adjektiv.' },
          { question: 'Welche Satzzeichen passen zu einer Frage?', options: ['.', '!', '?'], correct: 2, explanation: 'Eine Frage endet mit einem Fragezeichen.' },
          { question: 'Welche Wortart ist „schnell“?', options: ['Nomen', 'Verb', 'Adjektiv'], correct: 2, explanation: 'schnell beschreibt und ist ein Adjektiv.' },
          { question: 'Welcher Satz ist richtig?', options: ['Die Kinder spielen im Garten.', 'Die Kinder spielen im Garten', 'Die Kinder spielen im Garten?'], correct: 0, explanation: 'Ein Aussagesatz endet mit einem Punkt.' }
        ]
      }
    ];
  }

  if (subject === 'Sachkunde') {
    if (grade === 2) {
      return [
        {
          title: 'Natur und Jahreszeiten',
          description: 'Lehrplanorientierte Aufgaben zu Wetter, Jahreszeiten und Umwelt.',
          tasks: [
            { question: 'Welche Jahreszeit ist kalt?', options: ['Sommer', 'Winter', 'Herbst'], correct: 1, explanation: 'Im Winter ist es meist kalt.' },
            { question: 'Was hilft der Umwelt?', options: ['Müll wegwerfen', 'Wasser sparen', 'Licht lassen'], correct: 1, explanation: 'Wasser sparen schützt die Umwelt.' },
            { question: 'Was gehört zur Natur?', options: ['Baum', 'Auto', 'Stuhl'], correct: 0, explanation: 'Ein Baum gehört zur Natur.' },
            { question: 'Was kann im Winter fallen?', options: ['Schnee', 'Sand', 'Blätter'], correct: 0, explanation: 'Im Winter kann Schnee fallen.' }
          ]
        },
        {
          title: 'Sachsen und Alltag',
          description: 'Klassenarbeitsthemen zu Orten, Orten in Sachsen und Alltagshilfen.',
          tasks: [
            { question: 'Wie heißt die Hauptstadt von Sachsen?', options: ['Leipzig', 'Dresden', 'Chemnitz'], correct: 1, explanation: 'Dresden ist die Hauptstadt.' },
            { question: 'Welches Tier lebt oft im Wald?', options: ['Känguru', 'Hase', 'Delfin'], correct: 1, explanation: 'Ein Hase lebt oft im Wald.' },
            { question: 'Was ist ein Beruf?', options: ['Lehrer', 'Tisch', 'Baum'], correct: 0, explanation: 'Ein Lehrer ist ein Beruf.' },
            { question: 'Welche Jahreszeit bringt viele Blüten?', options: ['Winter', 'Frühling', 'Herbst'], correct: 1, explanation: 'Im Frühling blühen viele Pflanzen.' }
          ]
        }
      ];
    }

    return [
      {
        title: 'Regionen und Lebensräume',
        description: 'Lehrplanorientierte Aufgaben zu Sachsen, Natur und Lebensräumen.',
        tasks: [
          { question: 'Welcher Fluss ist wichtig in Sachsen?', options: ['Rhein', 'Elbe', 'Nil'], correct: 1, explanation: 'Die Elbe fließt durch Sachsen.' },
          { question: 'Was ist ein Lebensraum?', options: ['Wald', 'Teller', 'Lichtschalter'], correct: 0, explanation: 'Ein Wald ist ein Lebensraum.' },
          { question: 'Welche Ressource ist wichtig?', options: ['Wüste', 'Kohle', 'Ozean'], correct: 1, explanation: 'Kohle ist ein wichtiger Rohstoff.' },
          { question: 'Was ist typisch für eine Stadt?', options: ['viele Häuser und Straßen', 'nur Wälder', 'nur Berge'], correct: 0, explanation: 'In Städten leben viele Menschen und es gibt viele Gebäude.' }
        ]
      },
      {
        title: 'Klimazonen und Gesellschaft',
        description: 'Klassenarbeitsnahe Aufgaben zu Klima, Regionen und Alltag.',
        tasks: [
          { question: 'Was kann man in einem Wald entdecken?', options: ['Bäume', 'Autos', 'Computer'], correct: 0, explanation: 'Ein Wald enthält viele Bäume.' },
          { question: 'Was ist eine wichtige Aufgabe von Menschen im Alltag?', options: ['Räume sauber halten', 'Minen bauen', 'Wasser aus dem Meer trinken'], correct: 0, explanation: 'Menschen sorgen für Ordnung und Sauberkeit.' },
          { question: 'Was ist ein Merkmal von Sachsen?', options: ['Viele Berge und Wälder', 'Nur Wüste', 'Nur Meer'], correct: 0, explanation: 'Sachsen hat Wälder und Mittelgebirge.' },
          { question: 'Was gehört zu einer guten Umgebung?', options: ['Sauberkeit', 'Müll', 'Lärm'], correct: 0, explanation: 'Sauberkeit ist gut für Menschen und Tiere.' }
        ]
      }
    ];
  }

  if (grade === 2) {
    return [
      {
        title: 'Zahlenraum bis 100',
        description: 'Lehrplanorientierte Rechenaufgaben zu Zahlen, Addition und Subtraktion.',
        tasks: [
          { question: '34 + 12 = ?', options: [44, 46, 48], correct: 1, explanation: '34 + 12 = 46.' },
          { question: '57 - 11 = ?', options: [44, 46, 48], correct: 0, explanation: '57 - 11 = 46.' },
          { question: 'Welche Zahl kommt nach 39?', options: [38, 40, 41], correct: 1, explanation: 'Nach 39 kommt 40.' },
          { question: '3 × 5 = ?', options: [15, 16, 14], correct: 0, explanation: '3 mal 5 ist 15.' }
        ]
      },
      {
        title: 'Rechnen und Größen',
        description: 'Klassenarbeitsnahe Aufgaben zu Einmaleins, Uhrzeit und Längen.',
        tasks: [
          { question: '8 : 2 = ?', options: [4, 5, 6], correct: 0, explanation: '8 geteilt durch 2 ergibt 4.' },
          { question: 'Wie viele Minuten sind 1 Stunde?', options: ['30', '60', '90'], correct: 1, explanation: 'Eine Stunde hat 60 Minuten.' },
          { question: 'Welcher Wert ist größer?', options: ['12 cm', '20 cm', '15 cm'], correct: 1, explanation: '20 cm ist größer als 12 cm.' },
          { question: '2 × 7 = ?', options: [12, 14, 16], correct: 1, explanation: '2 mal 7 ist 14.' }
        ]
      }
    ];
  }

  return [
    {
      title: 'Kopfrechnen und Größen',
      description: 'Lehrplanorientierte Aufgaben zu großen Zahlen, Größen und Textaufgaben.',
      tasks: [
        { question: '248 + 137 = ?', options: [375, 385, 395], correct: 1, explanation: '248 + 137 = 385.' },
        { question: '600 - 275 = ?', options: [325, 335, 345], correct: 0, explanation: '600 - 275 = 325.' },
        { question: 'Welche Zahl ist ¼ von 20?', options: ['4', '5', '6'], correct: 1, explanation: 'Ein Viertel von 20 ist 5.' },
        { question: 'Was ist 3 × 8?', options: [22, 24, 26], correct: 1, explanation: '3 mal 8 ist 24.' }
      ]
    },
    {
      title: 'Klassenarbeitsnahes Rechnen',
      description: 'Übungen mit Zahlen, Textaufgaben und Größen nach dem Lehrplan.',
      tasks: [
        { question: '325 + 148 = ?', options: [463, 473, 483], correct: 2, explanation: '325 + 148 = 473.' },
        { question: '900 - 318 = ?', options: [572, 582, 592], correct: 1, explanation: '900 - 318 = 582.' },
        { question: 'Welche Zahl ist doppelt so groß wie 45?', options: ['80', '90', '100'], correct: 1, explanation: 'Das Doppelte von 45 ist 90.' },
        { question: 'Was ist 2/4 von 12?', options: ['3', '4', '6'], correct: 2, explanation: '2 Viertel von 12 sind 6.' }
      ]
    }
  ];
};

export const generateAdaptiveLesson = (progress, subject, grade) => {
  const averageSuccess = Object.values(progress).reduce((sum, entry) => sum + (entry?.successRate || 0), 0) / Math.max(1, Object.keys(progress).length);
  const difficulty = averageSuccess >= 70 ? 'fortgeschritten' : averageSuccess >= 40 ? 'mittel' : 'leicht';
  const templates = getCurriculumTemplates(subject, grade);
  const template = templates[difficulty === 'fortgeschritten' ? 1 : 0];
  const taskCount = 4;
  const tasks = template.tasks.slice(0, taskCount).map((task, index) => ({ ...task, id: index + 1 }));

  const titlePrefix = subject === 'Deutsch' ? 'Förderung Deutsch' : subject === 'Sachkunde' ? 'Förderung Sachkunde' : subject === 'Englisch' ? 'Förderung Englisch' : 'Förderung Mathe';
  const title = difficulty === 'leicht' ? `${titlePrefix} – Einstieg` : difficulty === 'mittel' ? `${titlePrefix} – Übung` : `${titlePrefix} – Vertiefung`;
  const mixedTasks = [...tasks].sort(() => Math.random() - 0.5);

  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    title,
    subject,
    grade,
    category: 'Förderung',
    description: `${template.description} Diese Aufgaben wurden gezielt für die Förderung schwächerer Bereiche ausgewählt und automatisch im Schwierigkeitsgrad gemischt.`,
    tasks: mixedTasks
  };
};
