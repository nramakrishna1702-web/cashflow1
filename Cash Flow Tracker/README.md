# Cash-Flow Tracker

A simple salary and expense dashboard built with HTML, CSS and Vanilla JavaScript.

## Features
- Set a monthly salary and add expense entries
- Automatic expense total and remaining balance calculation
- Browser LocalStorage persistence
- Delete expense entries
- Live Chart.js doughnut chart
- Low-balance warning when remaining balance is below 10% of salary
- Currency display and conversion for 16 currencies (INR, AED, SGD, USD, EUR, GBP, SAR, QAR, KWD, BHD, OMR, MYR, THB, AUD, CAD and JPY) using the open.er-api.com exchange-rate API
- PDF expense report download with jsPDF
- Responsive layout for desktop, tablet and mobile

## Run locally
1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Start it with the Live Server extension, or open `index.html` in a browser.
4. Add your salary and expenses to try the dashboard.

The chart and PDF export use CDN resources, and live currency conversion uses an online exchange-rate API; these features need an internet connection. Saved salary and expense values are stored in INR, while the selected currency is used for display and form entry.

## Data
The app stores salary and expense details in your browser's LocalStorage. Data stays on that browser and is not sent to a personal backend server.


## Organized folder structure
- `1_HTML/index.html` — webpage structure
- `2_CSS/` — styles and responsive layout
- `3_JS/` — application logic, storage, currency, charts, reports, and validation
- `assets/images/` — image assets

Open `1_HTML/index.html` with VS Code Live Server. Keep the folders in their current positions so relative file paths work.
