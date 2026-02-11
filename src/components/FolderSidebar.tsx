import { Folder, Plus, FolderOpen, X } from 'lucide-react';
import { Folder as FolderType } from '../types';

interface FolderSidebarProps {
  folders: FolderType[];
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
  onCreateFolder: () => void;
  onDeleteFolder: (folderId: string) => void;
}

export const FolderSidebar = ({
  folders,
  selectedFolderId,
  onSelectFolder,
  onCreateFolder,
  onDeleteFolder,
}: FolderSidebarProps) => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full shadow-sm">
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
        <button
          onClick={onCreateFolder}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
        >
          <Plus size={18} />
          <span>New Folder</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <button
          onClick={() => onSelectFolder(null)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-2 transition-all duration-200 font-medium ${
            selectedFolderId === null
              ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 shadow-sm border border-primary-200'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <FolderOpen size={18} className={selectedFolderId === null ? 'text-primary-600' : ''} />
          <span>All Notes</span>
        </button>

        {folders.length > 0 && (
          <div className="px-2 py-1 mb-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Folders</p>
          </div>
        )}

        {folders.map((folder) => (
          <div
            key={folder.id}
            className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg mb-1.5 transition-all duration-200 ${
              selectedFolderId === folder.id
                ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 shadow-sm border border-primary-200'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <button
              onClick={() => onSelectFolder(folder.id)}
              className="flex-1 flex items-center gap-3"
            >
              <Folder size={18} className={selectedFolderId === folder.id ? 'text-primary-600' : 'text-gray-500'} />
              <span className="truncate font-medium">{folder.name}</span>
            </button>
            <button
              onClick={() => onDeleteFolder(folder.id)}
              className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 p-1.5 rounded hover:bg-red-50 transition-all"
              title="Delete folder"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

