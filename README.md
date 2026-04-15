# Zenote | SQLite-Based Smart Notes App

Zenote is a modern, premium notes application that stores your thoughts locally using SQLite. It features a sleek glassmorphism design, real-time search functionality, and a dedicated dark mode for a distraction-free writing experience.

## Features

- **Local Persistence**: All notes are stored in a local SQLite database file (`notes.db`).
- **Real-time Search**: Quickly find notes by searching through titles and content.
- **Glassmorphism UI**: Beautiful, modern interface with smooth transitions and animations.
- **Theme Support**: Seamlessly switch between dark and light modes.
- **Responsive Design**: Works perfectly on desktops and tablets.

## Database Schema

The application uses a simple but effective schema for the `notes` table:

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | `INTEGER` | Primary key, auto-incremented. |
| `title` | `TEXT` | The heading of your note (cannot be null). |
| `content` | `TEXT` | The main body of the note (cannot be null). |
| `created_at` | `DATETIME` | Timestamp when the note was created (default: current time). |
| `updated_at` | `DATETIME` | Timestamp for the last update. |

## Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Server**:
   ```bash
   npm start
   ```
   *Note: Ensure you have `node.js` installed.*

3. **Access the App**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: HTML5, Vanilla CSS3, Javascript (ES6+)
- **Icons**: Font Awesome 6

## Development Commands

- `npm start`: Runs the production server.
- `node server.js`: Manual server launch.

---
Built with ❤️ by Antigravity
