const dayjs = require('dayjs');

function formatMessage({ username, text, type = 'message' }) {
  return {
    username,
    text,
    type,
    time: dayjs().format('HH:mm')
  };
}

module.exports = {
  formatMessage
};
