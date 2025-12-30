# Sri Lanka Carbon Calculator

A full-stack web application that calculates and tracks carbon footprints for travelers in Sri Lanka. This application helps users understand the environmental impact of their travel choices.

## Features

- **Interactive Carbon Footprint Calculation** - Calculate emissions based on transportation, accommodation, and meals
- **User-Friendly Interface** - Intuitive UI with step-by-step form progression
- **Real-time Results** - Instant carbon footprint calculations
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Progress Tracking** - Visual progress bar for multi-step forms
- **Destination-Based Data** - Specific calculations for Sri Lankan locations

## Technologies Used

### Frontend
- **React 19.2.0** - UI framework
- **React Router DOM 7.9.6** - Client-side routing
- **Tailwind CSS 4.1.17** - Styling framework
- **Vite 7.2.4** - Build tool
- **Lucide React** - Icon library
- **ESLint** - Code quality

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Nodemon** - Auto-reload during development
- **CORS** - Cross-origin resource sharing
- **Body Parser** - Request body parsing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Clone the Repository
```bash
git clone <repository-url>
cd sri-lanka-carbon-calculator
```

### Install Dependencies

**Frontend:**
```bash
cd frontend
npm install
```

**Backend:**
```bash
cd backend
npm install
```

## Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
```
Backend runs on `http://localhost:3000`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173` (or next available port)

### Build for Production
```bash
cd frontend
npm run build
```

## Project Structure

```
sri-lanka-carbon-calculator/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── nodemon.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── ProgressBar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Airport.jsx
│   │   │   ├── Vehicle.jsx
│   │   │   ├── Hotel.jsx
│   │   │   ├── Meals.jsx
│   │   │   ├── ArrivalTime.jsx
│   │   │   ├── City.jsx
│   │   │   ├── TouristInfo.jsx
│   │   │   └── Summary.jsx
│   │   ├── context/
│   │   │   └── FormContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── postcss.config.js
└── README.md
```

## Key Components

- **Layout** - Main layout wrapper with navigation
- **Hero** - Welcome section
- **ProgressBar** - Multi-step form progress indicator
- **FormContext** - Manages form state across pages

## Pages

- **Home** - Landing page
- **Airport** - Select departure airport
- **Vehicle** - Choose transportation type
- **Hotel** - Select accommodation
- **Meals** - Food preferences
- **ArrivalTime** - Travel duration
- **City** - Select destination city
- **TouristInfo** - Tourist information form
- **Summary** - Display carbon footprint results

## Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

## License

This project is licensed under the ISC License.

## Author

Created as a sustainable travel awareness project.
