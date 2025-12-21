const fs = require('fs');
const path = require('path');
const _ = require('lodash');

const DATA_DIR = path.join(__dirname, 'data');
const NOTES_FILE = path.join(DATA_DIR, 'notes.json');

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(NOTES_FILE)) {
    fs.writeFileSync(NOTES_FILE, '[]\n', 'utf8');
  }
}

function loadNotes() {
  ensureStore();

  try {
    const content = fs.readFileSync(NOTES_FILE, 'utf8');
    const parsed = JSON.parse(content || '[]');

    if (!Array.isArray(parsed)) {
      throw new Error('Invalid data structure.');
    }

    return parsed;
  } catch (error) {
    console.error('Failed to read notes store. Rebuilding with an empty set.');
    fs.writeFileSync(NOTES_FILE, '[]\n', 'utf8');
    return [];
  }
}

function persistNotes(notes) {
  const payload = `${JSON.stringify(notes, null, 2)}\n`;
  fs.writeFileSync(NOTES_FILE, payload, 'utf8');
}

function normalizeTitle(rawTitle) {
  return _.startCase(_.trim(_.toString(rawTitle)));
}

function normalizeBody(rawBody) {
  return _.trim(_.toString(rawBody));
}

function addNote({ title, body }) {
  const normalizedTitle = normalizeTitle(title);
  const normalizedBody = normalizeBody(body);

  if (_.isEmpty(normalizedTitle) || _.isEmpty(normalizedBody)) {
    throw new Error('Both title and body are required.');
  }

  const notes = loadNotes();

  if (_.some(notes, (note) => _.toLower(note.title) === _.toLower(normalizedTitle))) {
    const error = new Error('Note already exists');
    error.code = 'E_NOTE_EXISTS';
    throw error;
  }

  const note = {
    title: normalizedTitle,
    body: normalizedBody,
    createdAt: new Date().toISOString()
  };

  const updated = [...notes, note];
  persistNotes(updated);
  return note;
}

function listNotes() {
  const notes = loadNotes();
  return _.sortBy(notes, (note) => _.toLower(note.title));
}

function findNote(title) {
  const normalizedTitle = normalizeTitle(title);
  const notes = loadNotes();

  return notes.find((note) => _.toLower(note.title) === _.toLower(normalizedTitle)) || null;
}

function removeNote(title) {
  const normalizedTitle = normalizeTitle(title);
  const notes = loadNotes();

  const filtered = notes.filter((note) => _.toLower(note.title) !== _.toLower(normalizedTitle));

  if (filtered.length === notes.length) {
    const error = new Error('Note not found');
    error.code = 'E_NOTE_MISSING';
    throw error;
  }

  persistNotes(filtered);
  return true;
}

module.exports = {
  addNote,
  listNotes,
  findNote,
  removeNote
};
