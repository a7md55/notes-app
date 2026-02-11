import { Star, StarOff, Tag, Calendar } from 'lucide-react';
import { Note } from '../types';
import { formatDate, stripHtml, highlightText } from '../utils/helpers';

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (noteId: string) => void;
  onTogglePin: (noteId: string) => void;
  searchQuery?: string;
}

export const NoteList = ({
  notes,
  selectedNoteId,
  onSelectNote,
  onTogglePin,
  searchQuery = '',
}: NoteListProps) => {
  const sortedNotes = [...notes].sort((a, b) => {
    if (a.isPinned !== b.isPinned) {
      return a.isPinned ? -1 : 1;
    }
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  const getPreview = (content: string, maxLength: number = 100): string => {
    const text = stripHtml(content);
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const getHighlightedText = (text: string): string => {
    if (!searchQuery.trim()) return text;
    return highlightText(text, searchQuery);
  };

  if (notes.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <div className="text-center px-4">
          {searchQuery ? (
            <>
              <p className="text-lg font-semibold mb-2 text-gray-500">No notes found</p>
              <p className="text-sm text-gray-400">Try a different search term</p>
            </>
          ) : (
            <>
              <p className="text-lg font-semibold mb-2 text-gray-500">No notes yet</p>
              <p className="text-sm text-gray-400">Create your first note to get started!</p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {sortedNotes.map((note) => (
        <div
          key={note.id}
          onClick={() => onSelectNote(note.id)}
          className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 hover:shadow-lg ${
            selectedNoteId === note.id
              ? 'border-primary-500 bg-primary-50 shadow-lg ring-2 ring-primary-200'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <h3 
              className="font-semibold text-gray-900 flex-1 truncate pr-2"
              dangerouslySetInnerHTML={{ 
                __html: getHighlightedText(note.title || 'Untitled') 
              }}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onTogglePin(note.id);
              }}
              className="flex-shrink-0 text-yellow-500 hover:text-yellow-600 transition-colors"
            >
              {note.isPinned ? (
                <Star size={18} className="fill-current" />
              ) : (
                <StarOff size={18} />
              )}
            </button>
          </div>

          <p 
            className="text-sm text-gray-600 mb-3 line-clamp-2"
            dangerouslySetInnerHTML={{ 
              __html: getHighlightedText(getPreview(note.content)) 
            }}
          />

          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Calendar size={12} />
                <span>{formatDate(note.updatedAt)}</span>
              </div>
              {note.tags.length > 0 && (
                <div className="flex items-center gap-1">
                  <Tag size={12} />
                  <span>{note.tags.length} tag{note.tags.length > 1 ? 's' : ''}</span>
                </div>
              )}
            </div>
          </div>

          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {note.tags.slice(0, 3).map((tag, index) => {
                const isTagMatch = searchQuery && tag.toLowerCase().includes(searchQuery.toLowerCase());
                return (
                  <span
                    key={index}
                    className={`px-2.5 py-1 bg-primary-100 text-primary-700 text-xs rounded-full font-medium ${
                      isTagMatch ? 'ring-2 ring-yellow-300 bg-yellow-100' : ''
                    }`}
                    dangerouslySetInnerHTML={{ 
                      __html: getHighlightedText(tag) 
                    }}
                  />
                );
              })}
              {note.tags.length > 3 && (
                <span className="px-2.5 py-1 text-gray-500 text-xs font-medium">
                  +{note.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

