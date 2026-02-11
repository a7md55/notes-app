import { Note, Folder } from '../types';

const NOTES_KEY = 'notes-app-notes';
const FOLDERS_KEY = 'notes-app-folders';

export const storage = {
  getNotes: (): Note[] => {
    try {
      const data = localStorage.getItem(NOTES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveNotes: (notes: Note[]): void => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Failed to save notes:', error);
    }
  },

  getFolders: (): Folder[] => {
    try {
      const data = localStorage.getItem(FOLDERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveFolders: (folders: Folder[]): void => {
    try {
      localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
    } catch (error) {
      console.error('Failed to save folders:', error);
    }
  },
};

