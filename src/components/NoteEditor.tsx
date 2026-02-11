import { useState, useEffect, useRef } from 'react';
import { Save, Trash2, Tag as TagIcon, X } from 'lucide-react';
import { Note } from '../types';
import { RichTextEditor } from './RichTextEditor';
import { ConfirmModal } from './ConfirmModal';

interface NoteEditorProps {
  note: Note | null;
  onSave: (note: Note) => void;
  onDelete: (noteId: string) => void;
}

export const NoteEditor = ({ note, onSave, onDelete }: NoteEditorProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [showTagInput, setShowTagInput] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const saveTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setTags(note.tags);
    } else {
      setTitle('');
      setContent('');
      setTags([]);
    }
    setTagInput('');
    setShowTagInput(false);
  }, [note]);

  useEffect(() => {
    if (!note || (note.title === title && note.content === content && JSON.stringify(note.tags) === JSON.stringify(tags))) {
      return;
    }

    if (saveTimeoutRef.current) {
      window.clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = window.setTimeout(() => {
      const updatedNote: Note = {
        ...note,
        title: title.trim() || 'Untitled',
        content,
        tags,
        updatedAt: new Date().toISOString(),
      };
      onSave(updatedNote);
    }, 1000);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [title, content, tags, note, onSave]);

  const handleSave = () => {
    if (!note) return;

    if (saveTimeoutRef.current) {
      window.clearTimeout(saveTimeoutRef.current);
    }

    const updatedNote: Note = {
      ...note,
      title: title.trim() || 'Untitled',
      content,
      tags,
      updatedAt: new Date().toISOString(),
    };

    onSave(updatedNote);
  };

  const handleDelete = () => {
    if (!note) return;
    onDelete(note.id);
  };

  const addTag = () => {
    const trimmedTag = tagInput.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setTagInput('');
      setShowTagInput(false);
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 text-gray-400">
        <div className="text-center">
          <p className="text-lg mb-2">Select a note to edit</p>
          <p className="text-sm">Or create a new note to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white h-full">
      <div className="border-b border-gray-200 p-6 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center justify-between mb-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="flex-1 text-3xl font-bold border-0 outline-none focus:ring-0 bg-transparent text-gray-900 placeholder:text-gray-400"
          />
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg font-medium"
            >
              <Save size={18} />
              <span>Save</span>
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 bg-gradient-to-r from-primary-100 to-primary-50 text-primary-700 rounded-full text-sm flex items-center gap-2 font-medium shadow-sm border border-primary-200"
            >
              {tag}
              <button
                onClick={() => removeTag(tag)}
                className="hover:text-primary-900 transition-colors p-0.5 rounded hover:bg-primary-200"
              >
                <X size={14} />
              </button>
            </span>
          ))}
          {showTagInput ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addTag();
                  } else if (e.key === 'Escape') {
                    setShowTagInput(false);
                    setTagInput('');
                  }
                }}
                onBlur={addTag}
                placeholder="Tag name..."
                className="px-3 py-1.5 border-2 border-primary-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
                autoFocus
              />
            </div>
          ) : (
            <button
              onClick={() => setShowTagInput(true)}
              className="px-3 py-1.5 border-2 border-dashed border-gray-300 text-gray-500 rounded-full text-sm flex items-center gap-1.5 hover:border-primary-400 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 font-medium"
            >
              <TagIcon size={14} />
              <span>Add tag</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 bg-white">
        <RichTextEditor value={content} onChange={setContent} />
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Note"
        message="Are you sure you want to delete this note? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

