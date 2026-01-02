## Credits

This project is based on the tutorial by [freeCodeCamp.org](https://www.youtube.com/@freecodecamp). All steps were followed from their video: [Build a MERN Stack App](https://www.youtube.com/watch?v=F9gB5b4jgOI).

Original repository: [burakorkmez/mern-thinkboard](https://github.com/burakorkmez/mern-thinkboard.git)

## Summary of Changes

### 1. Replaced Axios with Fetch API
- Created a new `api.js` utility to replace Axios.
- Implemented methods for `GET`, `POST`, `PUT`, and `DELETE` requests.
- Simplified error handling and response parsing.
- Removed Axios dependencies and updated all frontend files to use `fetch`.

### 2. Frontend Fixes
- **`NoteCard.jsx`**:
  - Replaced `note._id` with `note.id` to match MySQL's primary key convention.
  - Updated delete functionality to handle IDs correctly.
- **`NoteDetailPage.jsx`**:
  - Added validation for `id` before making API calls.
  - Added error handling for undefined or invalid `id`.
  - Prevented crashes by adding null checks for `note`.
  - Enhanced error messages and added fallback UI for missing notes.

### 3. Backend Fixes
- **`notesController.js`**:
  - Added validation for `id` in `getNoteById`, `updateNote`, and `deleteNote`.
  - Ensured proper HTTP status codes are returned (400 for invalid ID, 404 for not found, 500 for server errors).

### 4. Error Handling Improvements
- Validated `id` before API calls to prevent `undefined` errors.
- Displayed user-friendly error messages via toast notifications.
- Added automatic navigation to the home page on critical errors.
- Backend now validates IDs and handles invalid requests gracefully.