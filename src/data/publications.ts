export type PublicationType = 'thesis' | 'conference' | 'workshop' | 'seminar';

export interface Publication {
  title: string;
  authors: string[];
  year: number;
  type: PublicationType;
  venue: string;
  lang: 'de' | 'en';
  url: string;
  doi?: string;
  pdf?: string;
  note?: string; // e.g. supervisor, ISBN, URN — plain text
  authorLinks?: Record<string, string>; // author name -> profile URL
}

// Titles stay in the original language; this list is locale-independent.
// Sorted by year, newest first.
export const publications: Publication[] = [
  {
    title: 'Genaue und robuste Online-Kalibrierung für Stereo-Kamera-Systeme mit fester Basisbreite',
    authors: ['Anton Feldmann'],
    year: 2016,
    type: 'thesis',
    venue: 'Dissertation, Technische Fakultät, Universität Bielefeld',
    lang: 'de',
    url: 'https://pub.uni-bielefeld.de/record/2902822',
    note: 'Betreuer: Franz Kummert · URN: urn:nbn:de:hbz:361-29028226',
  },
  {
    title: 'Effiziente und Robuste Stereo-Kamera-Kalibrierungen',
    authors: ['Anton Feldmann', 'Lars Krüger', 'Frank Lindner', 'Franz Kummert'],
    year: 2015,
    type: 'conference',
    venue:
      'Photogrammetrie, Laserscanning, Optische 3D-Messtechnik. Beiträge der Oldenburger 3D-Tage 2015. Wichmann Verlag',
    lang: 'de',
    url: 'https://pub.uni-bielefeld.de/record/2717823',
  },
  {
    title:
      'An Evaluation on Estimators for Stochastic and Heuristic Based Cost Functions Using the Epipolar-Constraint',
    authors: ['Anton Feldmann', 'Lars Krüger', 'Franz Kummert'],
    year: 2011,
    type: 'conference',
    venue:
      'Computer Vision/Computer Graphics Collaboration Techniques (MIRAGE 2011), Lecture Notes in Computer Science, Springer, pp. 40–50',
    lang: 'en',
    url: 'https://link.springer.com/chapter/10.1007/978-3-642-24136-9_4',
    doi: '10.1007/978-3-642-24136-9_4',
  },
  {
    title: 'Quality Measure in Epipolar Geometry for Vehicle Mounted Stereo Camera Systems',
    authors: ['Anton Feldmann', 'Lars Krüger', 'Franz Kummert'],
    year: 2011,
    type: 'conference',
    venue:
      'Photogrammetrie, Laserscanning, Optische 3D-Messtechnik. Beiträge der Oldenburger 3D-Tage 2011 (T. Luhmann, C. Müller, Eds.). Berlin: Wichmann, VDE-Verlag',
    lang: 'en',
    url: 'https://pub.uni-bielefeld.de/record/2035436',
    note: 'ISBN 978-3-87907-506-5',
  },
  {
    title:
      'Methoden der Künstlichen Intelligenz für Computerspiele auf Basis semantischer Modelle interaktiver VR/AR-Systeme',
    authors: ['Anton Feldmann', 'Marc Erich Latoschik'],
    year: 2008,
    type: 'workshop',
    venue: 'GI-Workshop VR/AR 2008',
    lang: 'de',
    url: 'https://downloads.hci.informatik.uni-wuerzburg.de/methoden-der-KI-in-spielen-GIVRAR08.pdf',
    pdf: 'https://downloads.hci.informatik.uni-wuerzburg.de/methoden-der-KI-in-spielen-GIVRAR08.pdf',
  },
  {
    title: 'Satz von Engel',
    authors: ['Anton Feldmann', 'Marc Gössling'],
    year: 2006,
    type: 'seminar',
    venue: 'Seminar Lie-Algebren, Fakultät für Mathematik, Universität Bielefeld',
    lang: 'de',
    url: 'https://www.math.uni-bielefeld.de/~sek/la3/seminar/sem_hla_engel.pdf',
    pdf: 'https://www.math.uni-bielefeld.de/~sek/la3/seminar/sem_hla_engel.pdf',
    authorLinks: { 'Marc Gössling': 'https://www.marcgoes.com' },
  },
];
