export default (db) => {
  // BEGIN (write your solution here)
  db.serialize();
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL
    )
  `);
  // END
};
