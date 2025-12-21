const path = require('path');

const baseConfig = {
  client: 'sqlite3',
  connection: {
    filename: path.join(__dirname, 'server', 'data', 'quiz.sqlite3')
  },
  useNullAsDefault: true,
  migrations: {
    directory: path.join(__dirname, 'server', 'migrations')
  },
  seeds: {
    directory: path.join(__dirname, 'server', 'seeds')
  },
  pool: {
    afterCreate: (conn, done) => {
      conn.run('PRAGMA foreign_keys = ON', done);
    }
  }
};

module.exports = {
  development: {
    ...baseConfig
  },
  test: {
    ...baseConfig,
    connection: {
      filename: path.join(__dirname, 'server', 'data', 'quiz.test.sqlite3')
    }
  },
  production: {
    ...baseConfig
  }
};