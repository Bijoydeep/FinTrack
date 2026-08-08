# ExpenseFlow — Frontend Expense Tracker

A modern, responsive, frontend-only expense tracker built with vanilla HTML, CSS and JavaScript.

## Features

- Dashboard with balance, income, expenses and savings rate
- Add, edit and delete transactions
- Income and expense categories
- Search, filtering and sorting
- Monthly cash-flow chart
- Category spending donut chart
- Budget creation and progress tracking
- Reports and statistics
- Light/Dark mode
- LocalStorage persistence
- JSON export/import
- Responsive mobile layout
- Accessible form controls and keyboard-friendly modals

## Run

No Node.js, npm or backend is required.

1. Extract the folder.
2. Open `index.html` in a modern browser.

For best results, you can also serve the folder with any simple local static server.

## Data

All data is stored locally in the browser using `localStorage`.

The application does not send transactions to a server.

## Files

- `index.html` — application structure
- `css/style.css` — main UI styling
- `css/responsive.css` — responsive layout
- `js/storage.js` — LocalStorage and application defaults
- `js/charts.js` — lightweight Canvas chart engine
- `js/app.js` — application logic
