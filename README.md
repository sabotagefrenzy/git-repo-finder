# GitHub Repository Finder

A React application that allows users to browse GitHub repositories by programming language.

## Features

- 🔍 Search repositories by programming language
- 📄 Display 30 repositories per page
- ⬇️ Load more repositories with pagination
- ⬆️ Scroll to top button
- 📊 Repository stats (stars, forks, issues)
- 👤 Repository owner information
- 🔗 Direct links to GitHub repositories

## Setup Instructions

### 1. Create React App

```bash
npx create-react-app github-repo-finder
cd github-repo-finder
```

### 2. Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Replace Files

Replace the following files in your project:

- `src/App.js` - Main application component
- `src/index.css` - Tailwind CSS imports
- `tailwind.config.js` - Tailwind configuration

### 4. Run the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

## How to Use

1. Select a programming language from the dropdown
2. Browse through the list of top repositories
3. Click on any repository card to open it on GitHub
4. Click "Load More" to see additional repositories
5. Use the scroll-to-top button (bottom right) to quickly return to the top

## Technologies Used

- React 18
- Tailwind CSS
- GitHub REST API

## API Information

This app uses the GitHub Search API:

- Endpoint: `https://api.github.com/search/repositories`
- Rate Limit: 60 requests per hour (unauthenticated)
- Results are sorted by stars in descending order

## Project Structure

```
github-repo-finder/
├── public/
├── src/
│   ├── App.js          # Main component
│   ├── index.js        # Entry point
│   └── index.css       # Tailwind imports
├── tailwind.config.js  # Tailwind configuration
└── package.json
```

## Future Enhancements

- Add authentication for higher API rate limits
- Implement search by repository name
- Add filters (language, stars, date)
- Show repository topics/tags
- Add dark mode
- Cache results to reduce API calls
