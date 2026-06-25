import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const DATA_FILE = path.join(__dirname, '..', 'notes-data.json');

function loadNotes(): Note[] {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return raw.trim() ? JSON.parse(raw) : [];
}

function saveNotes(notes: Note[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
}

export function getAllNotes(): Note[] {
  return loadNotes();
}

export function getNoteById(id: string): Note | undefined {
  return loadNotes().find((note) => note.id === id);
}

export function createNote(title: string, content: string): Note {
  const notes = loadNotes();
  const now = new Date().toISOString();
  const note: Note = {
    id: uuidv4(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };
  notes.push(note);
  saveNotes(notes);
  return note;
}

export function updateNote(id: string, title: string, content: string): Note | undefined {
  const notes = loadNotes();
  const index = notes.findIndex((note) => note.id === id);
  if (index === -1) {
    return undefined;
  }
  notes[index] = {
    ...notes[index],
    title,
    content,
    updatedAt: new Date().toISOString(),
  };
  saveNotes(notes);
  return notes[index];
}

export function deleteNote(id: string): boolean {
  const notes = loadNotes();
  const index = notes.findIndex((note) => note.id === id);
  if (index === -1) {
    return false;
  }
  notes.splice(index, 1);
  saveNotes(notes);
  return true;
}
