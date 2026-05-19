export type Book = {
  t: string;
  a: string;
  p: number;
  v: number;
  prog: number;
  pages: number;
  cur: number;
};

export const LIB: Book[] = [
  { t: 'The Idiot', a: 'Dostoyevsky', p: 5, v: 0, prog: 56, pages: 580, cur: 324 },
  { t: 'Pachinko', a: 'Min Jin Lee', p: 7, v: 1, prog: 12, pages: 496, cur: 60 },
  { t: 'Tomorrow & Tomorrow', a: 'G. Zevin', p: 4, v: 2, prog: 0, pages: 416, cur: 0 },
  { t: 'A Gentle Reminder', a: 'Bianca Sparacino', p: 3, v: 3, prog: 0, pages: 280, cur: 0 },
  { t: 'The Overstory', a: 'Powers', p: 2, v: 0, prog: 100, pages: 502, cur: 502 },
  { t: 'Klara and the Sun', a: 'Ishiguro', p: 0, v: 1, prog: 100, pages: 303, cur: 303 },
  { t: 'Stoner', a: 'John Williams', p: 6, v: 2, prog: 100, pages: 288, cur: 288 },
  { t: 'The Master & Margarita', a: 'Bulgakov', p: 9, v: 3, prog: 0, pages: 432, cur: 0 },
  { t: 'A Little Life', a: 'Yanagihara', p: 10, v: 0, prog: 100, pages: 814, cur: 814 },
  { t: 'Crossroads', a: 'Franzen', p: 8, v: 1, prog: 0, pages: 580, cur: 0 },
  { t: 'Beloved', a: 'Toni Morrison', p: 11, v: 2, prog: 100, pages: 324, cur: 324 },
  { t: 'Anna Karenina', a: 'Tolstoy', p: 1, v: 3, prog: 100, pages: 964, cur: 964 },
];
