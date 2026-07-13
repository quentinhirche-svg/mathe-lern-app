export const initialLessons = [
  {
    id: 1,
    title: "Zahlen bis 100",
    subject: "Mathe",
    category: "Rechnen",
    description: "Übe Addition und Subtraktion im Zahlenraum bis 100, passend zur 2. Klasse.",
    grade: 2,
    tasks: [
      { id: 1, question: "Lina hat 18 Murmeln. Sie bekommt 7 dazu. Wie viele Murmeln hat sie dann?", options: [23, 24, 25], correct: 1, explanation: "18 + 7 = 25" },
      { id: 2, question: "Im Bus sind 32 Kinder. 14 steigen aus. Wie viele bleiben im Bus?", options: [16, 18, 20], correct: 1, explanation: "32 - 14 = 18" },
      { id: 3, question: "Ein Paket wiegt 24 kg. Ein zweites Paket wiegt 16 kg. Wie viel wiegen beide zusammen?", options: [38, 40, 42], correct: 1, explanation: "24 + 16 = 40" },
      { id: 4, question: "Mia hat 30 Euro. Sie kauft ein Buch für 13 Euro. Wie viel Geld bleibt übrig?", options: [15, 16, 17], correct: 1, explanation: "30 - 13 = 17" }
    ]
  },
  {
    id: 10,
    title: "Wiederholung Klasse 1",
    subject: "Mathe",
    category: "Wiederholung",
    description: "Kleines Wiederholen mit Zahlen, Mengen und einfachen Rechenaufgaben.",
    grade: 1,
    tasks: [
      { id: 1, question: "8 + 5 = ?", options: [11, 12, 13], correct: 1, explanation: "8 + 5 = 13" },
      { id: 2, question: "Welche Zahl kommt nach 14?", options: [13, 15, 16], correct: 1, explanation: "Nach 14 kommt 15" },
      { id: 3, question: "10 - 4 = ?", options: [5, 6, 7], correct: 1, explanation: "10 - 4 = 6" },
      { id: 4, question: "Welcher Wert ist größer?", options: [7, 9, 8], correct: 1, explanation: "9 ist größer als 7" }
    ]
  },
  {
    id: 2,
    title: "Malreihen und Teile",
    subject: "Mathe",
    category: "Malnehmen",
    description: "Lerne das kleine Einmaleins und einfache Teilaufgaben, typisch für die 2. Klasse.",
    grade: 2,
    tasks: [
      { id: 1, question: "In 4 Kartons liegen je 6 Äpfel. Wie viele Äpfel sind das insgesamt?", options: [20, 24, 28], correct: 1, explanation: "4 × 6 = 24" },
      { id: 2, question: "18 Bonbons werden gleichmäßig auf 3 Kinder verteilt. Wie viele bekommt jedes Kind?", options: [5, 6, 7], correct: 1, explanation: "18 : 3 = 6" },
      { id: 3, question: "Ein Regal hat 5 Reihen mit je 7 Büchern. Wie viele Bücher sind das?", options: [30, 35, 40], correct: 1, explanation: "5 × 7 = 35" },
      { id: 4, question: "24 Kekse werden auf 4 Teller verteilt. Wie viele Kekse liegen auf jedem Teller?", options: [5, 6, 8], correct: 1, explanation: "24 : 4 = 6" }
    ]
  },
  {
    id: 3,
    title: "Große Zahlen rechnen",
    subject: "Mathe",
    category: "Rechnen",
    description: "Übe Addition, Subtraktion und Textaufgaben mit größeren Zahlen, passend zur 5. Klasse.",
    grade: 5,
    tasks: [
      { id: 1, question: "Ein Fußballstadion hat 248 Sitzplätze. Am Samstag kommen 137 weitere Besucher dazu. Wie viele Besucher sind es insgesamt?", options: [375, 385, 395], correct: 1, explanation: "248 + 137 = 385" },
      { id: 2, question: "Ein Bus hat 600 Plätze. 275 Plätze sind schon besetzt. Wie viele Plätze sind noch frei?", options: [325, 335, 345], correct: 0, explanation: "600 - 275 = 325" },
      { id: 3, question: "In einer Klasse sind 128 Kinder. 47 kommen noch dazu. Wie viele Kinder sind dann in der Klasse?", options: [165, 175, 185], correct: 1, explanation: "128 + 47 = 175" },
      { id: 4, question: "Ein Fahrrad kostet 500 Euro. Es wird um 118 Euro reduziert. Wie viel kostet es dann?", options: [372, 382, 392], correct: 2, explanation: "500 - 118 = 382" }
    ]
  },
  {
    id: 11,
    title: "Wiederholung Klasse 4",
    subject: "Mathe",
    category: "Wiederholung",
    description: "Übe größere Zahlen, Rechenwege und einfache Textaufgaben.",
    grade: 4,
    tasks: [
      { id: 1, question: "276 + 149 = ?", options: [415, 425, 435], correct: 1, explanation: "276 + 149 = 425" },
      { id: 2, question: "500 - 238 = ?", options: [252, 262, 272], correct: 1, explanation: "500 - 238 = 262" },
      { id: 3, question: "Was ist 3 × 7?", options: [20, 21, 22], correct: 1, explanation: "3 mal 7 ist 21" },
      { id: 4, question: "Welche Zahl ist die Hälfte von 24?", options: [10, 12, 14], correct: 1, explanation: "Die Hälfte von 24 ist 12" }
    ]
  },
  {
    id: 4,
    title: "Silben und Wörter",
    subject: "Deutsch",
    category: "Lesen",
    description: "Finde Silben und erkenne kurze Wörter schnell – passend zum Deutschunterricht der 2. Klasse.",
    grade: 2,
    tasks: [
      { id: 1, question: "In welchem Wort steckt die Silbe 'schu-'?", options: ["Haus", "Schule", "Baum"], correct: 1, explanation: "Schule enthält die Silbe schu-" },
      { id: 2, question: "Welches Wort ist ein Nomen?", options: ["laufen", "Baum", "schnell"], correct: 1, explanation: "Baum ist ein Nomen" },
      { id: 3, question: "Welcher Satz ist richtig geschrieben?", options: ["Der Hund bellt laut.", "Der Hund bellt laut", "Der Hund bellt laut!"], correct: 0, explanation: "Ein Aussagesatz endet mit einem Punkt" },
      { id: 4, question: "Welches Wort passt zu der Aussage: 'Das ist ein Ort, an dem man lernen kann'?", options: ["Schule", "Küche", "Wiese"], correct: 0, explanation: "In der Schule lernt man" }
    ]
  },
  {
    id: 12,
    title: "Wiederholung Klasse 4",
    subject: "Deutsch",
    category: "Wiederholung",
    description: "Übe Satzbau, Wortarten und Lesetextverständnis.",
    grade: 4,
    tasks: [
      { id: 1, question: "Welches Wort ist ein Adjektiv?", options: ["laufen", "schnell", "Kind"], correct: 1, explanation: "schnell beschreibt und ist ein Adjektiv" },
      { id: 2, question: "Welcher Satz ist korrekt?", options: ["Wir gehen heute in den Park", "Wir gehen heute in den Park.", "Wir gehen heute in den Park!"], correct: 1, explanation: "Ein Aussagesatz endet mit einem Punkt" },
      { id: 3, question: "Was ist ein Verb?", options: ["Tisch", "lesen", "Blume"], correct: 1, explanation: "lesen ist ein Verb" },
      { id: 4, question: "Welches Wort ist ein Nomen?", options: ["springen", "Mädchen", "rot"], correct: 1, explanation: "Mädchen ist ein Nomen" }
    ]
  },
  {
    id: 5,
    title: "Satzzeichen und Nomen",
    subject: "Deutsch",
    category: "Schreiben",
    description: "Lerne, wie Sätze richtig enden und wie Nomen erkannt werden – typisch für die 5. Klasse.",
    grade: 5,
    tasks: [
      { id: 1, question: "Welche Satzzeichen passen zu einer Frage?", options: [".", "!", "?"], correct: 2, explanation: "Eine Frage endet mit einem Fragezeichen" },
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
    description: "Erfahre, wie Wetter und Jahreszeiten sich verändern – passend zur 2. Klasse.",
    grade: 2,
    tasks: [
      { id: 1, question: "Warum trägt man im Winter oft eine Jacke?", options: ["Weil es kalt ist", "Weil es heiß ist", "Weil es regnet"], correct: 0, explanation: "Im Winter ist es oft kalt" },
      { id: 2, question: "Was fällt im Winter oft vom Himmel?", options: ["Schnee", "Sand", "Blätter"], correct: 0, explanation: "Im Winter kann Schnee fallen" },
      { id: 3, question: "Welche Jahreszeit hat oft die meisten Blüten?", options: ["Winter", "Sommer", "Frühling"], correct: 2, explanation: "Im Frühling blühen viele Pflanzen" },
      { id: 4, question: "Warum brauchen Pflanzen im Sommer mehr Wasser?", options: ["Weil es heißer ist", "Weil es dunkler ist", "Weil es kälter ist"], correct: 0, explanation: "Bei Hitze verdunstet mehr Wasser" }
    ]
  },
  {
    id: 7,
    title: "Sachsen und Bayern entdecken",
    subject: "Sachkunde",
    category: "Region",
    description: "Lerne etwas über Orte, Natur und Tiere in Sachsen und Bayern – passend zur 5. Klasse.",
    grade: 5,
    tasks: [
      { id: 1, question: "Warum ist Dresden eine wichtige Stadt in Sachsen?", options: ["Weil es die Hauptstadt ist", "Weil es am Meer liegt", "Weil es ganz klein ist"], correct: 0, explanation: "Dresden ist die Hauptstadt von Sachsen" },
      { id: 2, question: "Welcher Fluss fließt durch Sachsen?", options: ["Nil", "Elbe", "Rhein"], correct: 1, explanation: "Die Elbe ist ein wichtiger Fluss in Sachsen" },
      { id: 3, question: "Welche Stadt ist die Hauptstadt von Bayern?", options: ["Leipzig", "München", "Köln"], correct: 1, explanation: "München ist die Hauptstadt von Bayern" },
      { id: 4, question: "Welcher Bundesstaat ist besonders bekannt für die Alpen?", options: ["Bayern", "Sachsen", "Berlin"], correct: 0, explanation: "Bayern ist bekannt für die Alpen" }
    ]
  },
  {
    id: 13,
    title: "Wiederholung Klasse 1",
    subject: "Englisch",
    category: "Wiederholung",
    description: "Einfaches Wiederholen von Farben, Zahlen und Alltagswörtern.",
    grade: 1,
    tasks: [
      { id: 1, question: "How do you say 'drei' in English?", options: ["one", "three", "five"], correct: 1, explanation: "three means drei" },
      { id: 2, question: "What color is grass?", options: ["red", "green", "blue"], correct: 1, explanation: "Grass is green" },
      { id: 3, question: "What is a dog?", options: ["an animal", "a car", "a chair"], correct: 0, explanation: "A dog is an animal" },
      { id: 4, question: "How do you say 'Hallo'?", options: ["Hello", "Bye", "Please"], correct: 0, explanation: "Hello means Hallo" }
    ]
  },
  {
    id: 8,
    title: "Farben und Tiere",
    subject: "Englisch",
    category: "Wortschatz",
    description: "Lerne einfache englische Wörter zu Farben und Tieren – passend zur 2. Klasse.",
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
    description: "Übe einfache Sätze für den Alltag auf Englisch – passend zur 5. Klasse.",
    grade: 5,
    tasks: [
      { id: 1, question: "How do you say 'Hallo' in English?", options: ["Hello", "Goodbye", "Please"], correct: 0, explanation: "Hello means Hallo." },
      { id: 2, question: "What is the correct sentence?", options: ["I am happy.", "I am happy", "I am happy!"], correct: 0, explanation: "A simple sentence ends with a period." },
      { id: 3, question: "Which word is a school item?", options: ["book", "tree", "river"], correct: 0, explanation: "A book is a school item." },
      { id: 4, question: "What does 'please' mean?", options: ["bitte", "danke", "nein"], correct: 0, explanation: "Please means bitte." }
    ]
  },
  {
    id: 14,
    title: "Zeit und Geld",
    subject: "Mathe",
    category: "Alltag",
    description: "Löse Aufgaben zu Uhrzeit, Geld und kleinen Sachaufgaben, typisch für die 2. Klasse.",
    grade: 2,
    tasks: [
      { id: 1, question: "Die Uhr zeigt 3:00. In einer Stunde ist es ...", options: ["2:00", "4:00", "5:00"], correct: 1, explanation: "Eine Stunde später ist es 4:00." },
      { id: 2, question: "Ein Eis kostet 2 Euro. Zwei Eiswaffeln kosten ...", options: ["3 Euro", "4 Euro", "5 Euro"], correct: 1, explanation: "2 + 2 = 4 Euro." },
      { id: 3, question: "Mara hat 10 Euro. Sie gibt 3 Euro aus. Wie viel bleibt übrig?", options: ["6 Euro", "7 Euro", "8 Euro"], correct: 1, explanation: "10 - 3 = 7 Euro." },
      { id: 4, question: "Wie viele Viertelstunden sind in 1 Stunde?", options: ["2", "3", "4"], correct: 2, explanation: "Vier Viertelstunden sind eine Stunde." }
    ]
  },
  {
    id: 15,
    title: "Lesetext und Satzbau",
    subject: "Deutsch",
    category: "Lesen",
    description: "Lese einen kurzen Text und ordne Sätze richtig zu – passend zur 5. Klasse.",
    grade: 5,
    tasks: [
      { id: 1, question: "Welcher Satz passt zu einem Bericht?", options: ["Es war ein sonniger Tag.", "Der Hund lief im Park.", "Die Kinder spielten im Garten."], correct: 2, explanation: "Ein Bericht beschreibt ein Geschehen." },
      { id: 2, question: "Welches Wort ist ein Adjektiv?", options: ["rot", "laufen", "Mädchen"], correct: 0, explanation: "rot beschreibt etwas und ist ein Adjektiv." },
      { id: 3, question: "Welcher Satz ist korrekt?", options: ["Wir gehen in die Schule.", "Wir gehen in die Schule", "Wir gehen in die Schule!"], correct: 0, explanation: "Ein Aussagesatz endet mit einem Punkt." },
      { id: 4, question: "Was ist die Aufgabe eines Lesetextes?", options: ["Etwas erklären", "Nur singen", "Nur springen"], correct: 0, explanation: "Ein Lesetext informiert oder erklärt etwas." }
    ]
  },
  {
    id: 16,
    title: "Sätze und Kommunikation",
    subject: "Englisch",
    category: "Sätze",
    description: "Lerne einfache englische Sätze und kurze Gespräche – passend zur 2. Klasse.",
    grade: 2,
    tasks: [
      { id: 1, question: "Which sentence is correct?", options: ["I am happy.", "I happy am.", "I am happy!"], correct: 0, explanation: "This is a correct simple sentence." },
      { id: 2, question: "What do you say when you meet someone?", options: ["Hello!", "Goodbye!", "Sleep!"], correct: 0, explanation: "Hello is a common greeting." },
      { id: 3, question: "How do you ask for a name?", options: ["What is your name?", "My name is blue.", "I am a book."], correct: 0, explanation: "This is the right question for asking someone's name." },
      { id: 4, question: "Which answer fits 'How are you?'", options: ["I am fine.", "A red apple.", "The sun is yellow."], correct: 0, explanation: "I am fine is a good answer to how are you." }
    ]
  },
  {
    id: 17,
    title: "Dialoge und Alltag",
    subject: "Englisch",
    category: "Kommunikation",
    description: "Übe Fragen, Antworten und kurze Gespräche im Alltag – passend zur 5. Klasse.",
    grade: 5,
    tasks: [
      { id: 1, question: "What do you say when you want to be polite?", options: ["Please.", "Apple.", "House."], correct: 0, explanation: "Please is a polite word." },
      { id: 2, question: "Which sentence is a good question?", options: ["Where is the school?", "The school is big.", "School is nice."], correct: 0, explanation: "This asks for information and is a real question." },
      { id: 3, question: "How do you answer 'What is your name?'", options: ["My name is Anna.", "Blue is my name.", "Book is my name."], correct: 0, explanation: "This is a correct introduction." },
      { id: 4, question: "What is a good reply to 'Thank you'?", options: ["You're welcome.", "Bye-bye.", "Red."], correct: 0, explanation: "You're welcome is a polite response." }
    ]
  },
  {
    id: 18,
    title: "Klassenarbeit Englisch 5",
    subject: "Englisch",
    category: "Klassenarbeit",
    description: "Übe typische Themen der 5. Klasse wie Schule, Familie, Freizeit und einfache Grammatik.",
    grade: 5,
    tasks: [
      { id: 1, question: "What is the plural of 'book'?", options: ["books", "bookes", "booksies"], correct: 0, explanation: "The plural of book is books." },
      { id: 2, question: "Which word fits: 'My mother is my ...'?", options: ["friend", "family", "teacher"], correct: 1, explanation: "Mother belongs to the family." },
      { id: 3, question: "What do you usually do at school?", options: ["I learn.", "I sleep.", "I swim."], correct: 0, explanation: "At school you learn." },
      { id: 4, question: "Which sentence is correct?", options: ["We are friends.", "We is friends.", "We am friends."], correct: 0, explanation: "We are friends is grammatically correct." }
    ]
  },
  {
    id: 19,
    title: "Freizeit und Hobbys",
    subject: "Englisch",
    category: "Freizeit",
    description: "Lerne englische Wörter zu Hobbys und Freizeitaktivitäten – passend zur 5. Klasse.",
    grade: 5,
    tasks: [
      { id: 1, question: "What do you do when you like music?", options: ["I listen to music.", "I cook dinner.", "I read a book."], correct: 0, explanation: "Listening to music fits hobbies." },
      { id: 2, question: "Which hobby is about moving fast?", options: ["cycling", "sleeping", "painting"], correct: 0, explanation: "Cycling is a hobby involving movement." },
      { id: 3, question: "What does 'play football' mean?", options: ["Fußball spielen", "Essen kochen", "Schlafen"], correct: 0, explanation: "Play football means Fußball spielen." },
      { id: 4, question: "Which word is a hobby?", options: ["reading", "table", "window"], correct: 0, explanation: "Reading is a hobby." }
    ]
  }
];

export const lessons = initialLessons;

export const mergeLessons = (storedLessons = [], defaults = initialLessons) => {
  const defaultMap = new Map(defaults.map(lesson => [lesson.id, lesson]));
  const merged = [...storedLessons];

  defaults.forEach(lesson => {
    if (!merged.some(item => item.id === lesson.id)) {
      merged.push(lesson);
    }
  });

  return merged.map(lesson => defaultMap.get(lesson.id) || lesson);
};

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
            { question: 'Which animal can fly?', options: ['bird', 'fish', 'dog'], correct: 0, explanation: 'A bird can fly.' },
            { question: 'How do you answer "How are you?"?', options: ['I am fine.', 'The sky is blue.', 'A dog is small.'], correct: 0, explanation: 'I am fine is a natural response.' }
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
          { question: 'What does "thank you" mean?', options: ['bitte', 'danke', 'tschüss'], correct: 1, explanation: 'thank you means danke.' },
          { question: 'What is a polite reply to "Thank you"?', options: ['You are welcome.', 'Blue sky.', 'A dog.', ], correct: 0, explanation: 'You are welcome is a polite reply.' }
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

export const generateMixedQuizLesson = (grade) => {
  const subjects = ['Mathe', 'Deutsch', 'Sachkunde', 'Englisch'];
  const selectedSubjects = subjects.sort(() => Math.random() - 0.5).slice(0, 3);
  const pooledTasks = [];

  selectedSubjects.forEach(subject => {
    const templates = getCurriculumTemplates(subject, grade);
    const template = templates[0];
    template.tasks.forEach((task, index) => {
      pooledTasks.push({
        ...task,
        id: `${subject}-${index + 1}`,
        sourceSubject: subject,
        explanation: `${task.explanation} (${subject})`
      });
    });
  });

  const shuffledTasks = pooledTasks.sort(() => Math.random() - 0.5).slice(0, 6);

  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    title: 'Zufalls-Quiz: Alles drin',
    subject: 'Mix',
    grade,
    category: 'Mix',
    description: 'Eine spannende Mischung aus Mathe, Deutsch, Sachkunde und Englisch für kurze, abwechslungsreiche Runden.',
    tasks: shuffledTasks
  };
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
    category: 'Lehrplan',
    description: `${template.description} Diese Aufgaben wurden gezielt für die Förderung schwächerer Bereiche ausgewählt und automatisch im Schwierigkeitsgrad gemischt.`,
    tasks: mixedTasks
  };
};
