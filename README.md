# Parking Landing Page

This project is a modern web application that displays real-time parking data using Tailwind CSS. The application interfaces with a Raspberry Pi 5, which acts as a controller, receiving input from ultrasonic sensors to determine the occupancy of parking slots.

## Features

- Displays available and occupied parking slots in a grid layout.
- Real-time updates of parking status using data fetched from the Raspberry Pi.
- Responsive design using Tailwind CSS for a modern look and feel.
- Custom hooks for managing state and API calls.

## Project Structure

```
parking-landing-page
├── src
│   ├── components
│   │   ├── Header.tsx
│   │   ├── ParkingGrid.tsx
│   │   ├── ParkingSlot.tsx
│   │   └── StatusCard.tsx
│   ├── hooks
│   │   └── useParkingData.ts
│   ├── services
│   │   └── api.ts
│   ├── types
│   │   └── index.ts
│   ├── utils
│   │   └── constants.ts
│   ├── App.tsx
│   └── main.tsx
├── public
│   └── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd parking-landing-page
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Configure the Raspberry Pi:**
   Ensure that the Raspberry Pi is set up to provide parking data via an API endpoint.

4. **Run the application:**
   ```
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000` (or the port specified in your Vite configuration) to view the application.

## Usage

- The application will display a grid of parking slots, indicating which are available and which are occupied.
- The `StatusCard` component shows the total counts of available and occupied slots.
- The data is fetched from the Raspberry Pi controller and updates dynamically.

## Technologies Used

- React
- TypeScript
- Tailwind CSS
- Vite
- Ultrasonic sensors for parking slot detection

## License

This project is licensed under the MIT License.