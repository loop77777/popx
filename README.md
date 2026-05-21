# Educase React Assignment

A pixel-focused React implementation of the Educase 4-page mobile UI flow:
- Welcome
- Create Account
- Sign In
- Account Settings (with Logout)

## Tech Stack
- React + Vite
- React Router DOM
- CSS (mobile-centered layout)

## Code Quality Standards
- Shared persistence logic is centralized in `src/utils/storage.js`.
- Route protection is isolated using `ProtectedRoute` in `src/App.jsx`.
- Components stay single-purpose (UI only; side effects minimized).
- Form submissions normalize user input (`trim`) before storing.
- Comments are concise and only added where behavior is non-obvious.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Submission steps
1. Create a new GitHub repository.
2. Push this folder code.
3. Deploy on Vercel or Netlify.
4. Share both public links:
   - GitHub repository URL
   - Hosted live URL

## Suggested deploy settings
- Build command: `npm run build`
- Output directory: `dist`
