const fs = require('fs/promises');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'tasks.json');

async function readTasksFromFile() {
  try {
    const fileContent = await fs.readFile(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);

    if (!Array.isArray(data)) {
      throw new Error('Unexpected data format in tasks.json');
    }

    return data;
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeTasksToFile([]);
      return [];
    }

    const ioError = new Error('Failed to read tasks data');
    ioError.cause = error;
    throw ioError;
  }
}

async function writeTasksToFile(tasks) {
  try {
    await fs.writeFile(dataFilePath, JSON.stringify(tasks, null, 2));
  } catch (error) {
    const ioError = new Error('Failed to write tasks data');
    ioError.cause = error;
    throw ioError;
  }
}

module.exports = {
  readTasksFromFile,
  writeTasksToFile
};
