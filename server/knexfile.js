// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
module.exports = {

  development: {
    client: 'better-sqlite3',
    connection: {
      filename: './src/database/database.sqlite',
    },
    useNullAsDefault: true,
    pool: {
      afterCreate: (conn, cb) => {
        conn.pragma('foreign_keys = ON'); // Enforces foreign keys in better-sqlite3
        cb();
      },
    },
    migrations: {
      directory: './src/database/migrations',
    },
  },
};
