import Database from 'better-sqlite3';

export function createDatabase(filename = ':memory:') {
  const db = new Database(filename);
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL
    );
  `);
  const count = db.prepare('SELECT COUNT(*) AS count FROM applications').get().count;
  if (count === 0) {
    const insert = db.prepare('INSERT INTO applications (full_name,email,role,message,status,created_at) VALUES (?,?,?,?,?,?)');
    const seed = [
      ['Mira Patel','mira@example.com','Frontend Intern','Interested in accessible user interfaces.','review','2026-01-10T10:00:00.000Z'],
      ['Kabir Singh','kabir@example.com','Backend Intern','Enjoy building reliable APIs and services.','pending','2026-01-12T11:30:00.000Z'],
      ['Anaya Das','anaya@example.com','UI/UX Intern','I like solving user experience problems.','accepted','2026-01-15T09:15:00.000Z']
    ];
    const transaction = db.transaction(rows => rows.forEach(row => insert.run(...row)));
    transaction(seed);
  }
  return db;
}
