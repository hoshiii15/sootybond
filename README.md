# Smart Parking Management System

A modern, responsive web application that provides real-time parking monitoring and management using Raspberry Pi 5 as the controller. This system features an elegant landing page with smooth animations, real-time data visualization, and an intuitive user interface built with React and Tailwind CSS.

## ✨ Features

### 🎯 **Core Functionality**

- **Real-time Parking Monitoring**: Live updates of parking slot availability using data from Raspberry Pi 5
- **Smart Dashboard**: Interactive dashboard showing available, occupied slots, and occupancy rates
- **Responsive Design**: Fully responsive interface that works seamlessly across all device sizes
- **Modern UI/UX**: Gradient backgrounds, glassmorphism effects, and professional styling

### 🎨 **User Experience**

- **Smooth Scroll Navigation**: Animated transitions between sections with active section tracking
- **Interactive Animations**: Cards and sections animate into view using Intersection Observer API
- **Staggered Loading**: Dashboard cards appear with elegant timing delays
- **Active Navigation**: Real-time highlighting of current section in navigation bar

### 📊 **Data Visualization**

- **Live Statistics**: Real-time display of available, occupied, and total parking slots
- **Progress Indicators**: Visual progress bars showing parking capacity utilization
- **Status Cards**: Interactive cards with hover effects and live data updates
- **Gradient Charts**: Beautiful gradient-based visual representations

## 🏗 Project Structure

```
webui/
├── src/
│   ├── components/
│   │   ├── ModernParkingSystem.tsx    # Main dashboard component
│   │   ├── HomeSection.tsx            # Landing hero section
│   │   ├── AboutSection.tsx           # About/information section
│   │   └── ContactSection.tsx         # Contact information section
│   ├── hooks/
│   │   ├── useParkingData.ts          # Custom hook for parking data management
│   │   └── useIntersectionObserver.ts # Custom hook for scroll animations
│   ├── services/
│   │   └── api.ts                     # API service for Raspberry Pi communication
│   ├── types/
│   │   └── index.ts                   # TypeScript type definitions
│   ├── utils/
│   │   ├── constants.ts               # Application constants
│   │   └── scrollUtils.ts             # Smooth scrolling utilities
│   ├── App.tsx                        # Main application component
│   ├── main.tsx                       # Application entry point
│   └── index.css                      # Global styles and animations
├── public/
│   ├── index.html                     # HTML template
│   └── fix-03.png                     # Application assets
├── tailwind.config.js                 # Tailwind CSS configuration
├── postcss.config.js                  # PostCSS configuration
├── vite.config.ts                     # Vite build configuration
├── tsconfig.json                      # TypeScript configuration
└── package.json                       # Project dependencies
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Raspberry Pi 5 with configured ultrasonic sensors

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/hoshiii15/sootybond.git
   cd webui
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure Raspberry Pi Connection:**

   - Ensure your Raspberry Pi 5 is running and accessible
   - Update the API endpoint in `src/services/api.ts` if needed
   - Configure ultrasonic sensors for parking slot detection

4. **Start development server:**

   ```bash
   npm run dev
   ```

5. **Build for production:**

   ```bash
   npm run build
   ```

6. **Preview production build:**
   ```bash
   npm run serve
   ```

### Development Server

Navigate to `http://localhost:5173` (or the port specified by Vite) to view the application.

## 🎮 Usage

### Navigation

- **Smooth Scrolling**: Click navigation items for animated transitions between sections
- **Active Tracking**: Current section is automatically highlighted in the navigation bar
- **Responsive Menu**: Navigation adapts to different screen sizes

### Dashboard Features

- **Real-time Updates**: Parking data refreshes automatically from Raspberry Pi
- **Interactive Cards**: Hover effects and animations on statistics cards
- **Progress Visualization**: Dynamic progress bars showing capacity utilization
- **Live Statistics**: Current available, occupied, and total slot counts

### Sections

1. **Home**: Hero section with main call-to-action buttons
2. **Dashboard**: Live parking statistics and visualizations
3. **About**: Information about the smart parking system
4. **Contact**: Team contact information and social links

## 🛠 Technologies Used

### Frontend Framework

- **React 18.3.1** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full IntelliSense support
- **Vite** - Fast build tool and development server

### Styling & UI

- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Lucide React** - Beautiful, customizable icon library
- **Custom CSS Animations** - Keyframe animations for smooth user interactions

### State Management & API

- **Custom Hooks** - `useParkingData` for data management and `useIntersectionObserver` for animations
- **Axios** - HTTP client for Raspberry Pi API communication
- **Real-time Data Fetching** - Automatic updates with error handling

### Hardware Integration

- **Raspberry Pi 5** - Main controller for sensor data processing
- **Ultrasonic Sensors** - HC-SR04 or similar for parking slot detection
- **RESTful API** - Communication interface between hardware and web application

## 🎨 Animation Features

### Scroll Animations

- **Smooth Scroll Navigation** - Animated transitions with proper offset calculations
- **Intersection Observer** - Sections animate into view when scrolled
- **Staggered Loading** - Cards appear with elegant timing delays

### Interactive Elements

- **Hover Effects** - Scale and shadow animations on interactive components
- **Active States** - Visual feedback for navigation and button interactions
- **Gradient Animations** - Smooth color transitions and backgrounds

### CSS Keyframes

- `fadeInUp` - Elements slide up while fading in
- `fadeInScale` - Elements scale up while fading in
- `slideInFromLeft/Right` - Directional slide animations
- **Animation Delays** - Coordinated timing for multiple elements

## 📱 Responsive Design

- **Mobile First** - Optimized for mobile devices with progressive enhancement
- **Breakpoint System** - `sm:`, `md:`, `lg:`, `xl:` responsive classes
- **Flexible Layouts** - Grid and flexbox layouts that adapt to screen size
- **Touch Friendly** - Appropriate touch targets and spacing for mobile

## 🔧 Configuration

### API Configuration

Update `src/services/api.ts` to match your Raspberry Pi endpoint:

```typescript
const API_BASE_URL = "http://your-raspberry-pi-ip:port";
```

### Styling Customization

Modify `tailwind.config.js` for custom colors, fonts, and spacing:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        // Your custom colors
      },
    },
  },
};
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For questions and support, please contact the development team or open an issue on GitHub.

---

**Built with ❤️ for modern parking management solutions**
