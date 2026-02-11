import { useState, useEffect, useCallback } from 'react';
import { Plus, Pin } from 'lucide-react';
import { Note, Folder } from './types';
import { storage } from './utils/storage';
import { generateId, searchNotes } from './utils/helpers';
import { FolderSidebar } from './components/FolderSidebar';
import { NoteList } from './components/NoteList';
import { NoteEditor } from './components/NoteEditor';
import { SearchBar } from './components/SearchBar';
import { FolderModal } from './components/FolderModal';
import { ConfirmModal } from './components/ConfirmModal';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'all' | 'pinned'>('all');
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [showDeleteFolderModal, setShowDeleteFolderModal] = useState(false);
  const [folderToDelete, setFolderToDelete] = useState<string | null>(null);

  useEffect(() => {
    setNotes(storage.getNotes());
    setFolders(storage.getFolders());
  }, []);

  const filteredNotes = (() => {
    let filtered = notes;

    if (selectedFolderId !== null) {
      filtered = filtered.filter((note) => note.folderId === selectedFolderId);
    }

    if (viewMode === 'pinned') {
      filtered = filtered.filter((note) => note.isPinned);
    }

    if (searchQuery) {
      filtered = searchNotes(filtered, searchQuery);
    }

    return filtered;
  })();

  const selectedNote = notes.find((note) => note.id === selectedNoteId) || null;

  const createNote = useCallback(() => {
    const newNote: Note = {
      id: generateId(),
      title: '',
      content: '',
      folderId: selectedFolderId,
      tags: [],
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    storage.saveNotes(updatedNotes);
    setSelectedNoteId(newNote.id);
  }, [notes, selectedFolderId]);

  const updateNote = useCallback((updatedNote: Note) => {
    const updatedNotes = notes.map((note) =>
      note.id === updatedNote.id ? updatedNote : note
    );
    setNotes(updatedNotes);
    storage.saveNotes(updatedNotes);
  }, [notes]);

  const deleteNote = useCallback((noteId: string) => {
    const updatedNotes = notes.filter((note) => note.id !== noteId);
    setNotes(updatedNotes);
    storage.saveNotes(updatedNotes);
    if (selectedNoteId === noteId) {
      setSelectedNoteId(null);
    }
  }, [notes, selectedNoteId]);

  const togglePin = useCallback((noteId: string) => {
    const updatedNotes = notes.map((note) =>
      note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
    );
    setNotes(updatedNotes);
    storage.saveNotes(updatedNotes);
  }, [notes]);

  const handleCreateFolder = (name: string) => {
    const newFolder: Folder = {
      id: generateId(),
      name,
      createdAt: new Date().toISOString(),
    };

    const updatedFolders = [...folders, newFolder];
    setFolders(updatedFolders);
    storage.saveFolders(updatedFolders);
  };

  const handleDeleteFolder = () => {
    if (!folderToDelete) return;

    const updatedNotes = notes.map((note) =>
      note.folderId === folderToDelete ? { ...note, folderId: null } : note
    );
    setNotes(updatedNotes);
    storage.saveNotes(updatedNotes);

    const updatedFolders = folders.filter((folder) => folder.id !== folderToDelete);
    setFolders(updatedFolders);
    storage.saveFolders(updatedFolders);

    if (selectedFolderId === folderToDelete) {
      setSelectedFolderId(null);
    }

    setFolderToDelete(null);
  };

  const openDeleteFolderModal = (folderId: string) => {
    setFolderToDelete(folderId);
    setShowDeleteFolderModal(true);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 shadow-sm px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Notes
              </h1>
            </div>
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('all')}
                className={`px-4 py-2 rounded-md transition-all duration-200 font-medium ${
                  viewMode === 'all'
                    ? 'bg-white text-primary-700 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All Notes
              </button>
              <button
                onClick={() => setViewMode('pinned')}
                className={`px-4 py-2 rounded-md transition-all duration-200 font-medium flex items-center gap-2 ${
                  viewMode === 'pinned'
                    ? 'bg-white text-primary-700 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Pin size={16} />
                Pinned
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-80">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <button
              onClick={createNote}
              className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg font-medium"
            >
              <Plus size={18} />
              <span>New Note</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <FolderSidebar
          folders={folders}
          selectedFolderId={selectedFolderId}
          onSelectFolder={setSelectedFolderId}
          onCreateFolder={() => setShowFolderModal(true)}
          onDeleteFolder={openDeleteFolderModal}
        />

        <div className="w-80 bg-white border-r border-gray-200 flex flex-col shadow-sm">
          <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <h2 className="font-bold text-gray-900 mb-1 text-lg">
              {selectedFolderId
                ? folders.find((f) => f.id === selectedFolderId)?.name || 'Folder'
                : viewMode === 'pinned'
                ? 'Pinned Notes'
                : 'All Notes'}
            </h2>
            <p className="text-sm text-gray-500 font-medium">
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
              {searchQuery && ` found`}
            </p>
          </div>
          <NoteList
            notes={filteredNotes}
            selectedNoteId={selectedNoteId}
            onSelectNote={setSelectedNoteId}
            onTogglePin={togglePin}
            searchQuery={searchQuery}
          />
        </div>

        <NoteEditor
          note={selectedNote}
          onSave={updateNote}
          onDelete={deleteNote}
        />
      </div>

      <FolderModal
        isOpen={showFolderModal}
        onClose={() => setShowFolderModal(false)}
        onConfirm={handleCreateFolder}
        title="Create New Folder"
        placeholder="Folder name"
      />

      <ConfirmModal
        isOpen={showDeleteFolderModal}
        onClose={() => {
          setShowDeleteFolderModal(false);
          setFolderToDelete(null);
        }}
        onConfirm={handleDeleteFolder}
        title="Delete Folder"
        message="Are you sure you want to delete this folder? Notes in this folder will be moved to 'All Notes'."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}

export default App;

