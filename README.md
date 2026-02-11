# Notes App

A note-taking web application with rich text editing, folder organization, and search functionality.

## Features

### Core Functionality
- Create, edit, and delete notes
- Rich text formatting (bold, italic, underline, headers, lists, links)
- Organize notes into folders
- Tag notes for better organization
- Pin important notes
- Search across titles, content, and tags
- Auto-save functionality

### User Interface
- Clean, modern design
- Responsive layout
- Intuitive navigation
- Real-time search
- Date-based note grouping

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "note taking app"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
note-taking-app/
├── src/
│   ├── components/
│   │   ├── FolderSidebar.tsx
│   │   ├── NoteEditor.tsx
│   │   ├── NoteList.tsx
│   │   ├── RichTextEditor.tsx
│   │   ├── SearchBar.tsx
│   │   ├── FolderModal.tsx
│   │   └── ConfirmModal.tsx
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── storage.ts
│   │   └── helpers.ts
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## Technology Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Quill
- Lucide React

## Data Storage

All notes and folders are stored locally in the browser's LocalStorage. Data persists between sessions but will be cleared if browser data is deleted.

## Usage

### Creating Notes
Click the "New Note" button in the header. Enter a title and start typing. Notes are automatically saved as you type.

### Organizing Notes
Create folders using the "New Folder" button in the sidebar. Notes created while a folder is selected will be assigned to that folder.

### Adding Tags
Open a note and click "Add tag" to add tags. Tags help organize and search for notes.

### Pinning Notes
Click the star icon on any note to pin it. Use the "Pinned" view to see all pinned notes.

### Searching
Use the search bar in the header to search across note titles, content, and tags. Results update in real-time.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is created for educational purposes.
