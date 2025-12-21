const path = require('path');

const baseConfig = {
  client: 'sqlite3',
  connection: {
    filename: path.join(__dirname, 'server', 'data', 'todos.sqlite3')
  },
  useNullAsDefault: true,
  migrations: {
    directory: path.join(__dirname, 'server', 'migrations')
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
      filename: path.join(__dirname, 'server', 'data', 'todos.test.sqlite3')
    }
  },
  production: {
    ...baseConfig
  }
};
