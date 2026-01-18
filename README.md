# Urban Trek 🚌
### Real-Time Bus Tracking & Commute Management System

[Live Demo](http://localhost:3000) (Local)

**Urban Trek** is a modern, responsive web application designed to revolutionize school transportation. It bridges the gap between schools, parents, and drivers with a unified platform offering real-time tracking, enhanced safety features, and role-based access control.

![Urban Trek Home](https://via.placeholder.com/800x400?text=Urban+Trek+Preview)
*(Note: Replace with actual screenshot)*

## 🚀 Features

### Core Functionality
*   **Role-Based Portals**: Dedicated login spaces for **Admins**, **Drivers**, and **Students/Parents**.
*   **Real-Time Tracking**: (Simulated) Live location updates with precise ETA predictions.
*   **Advanced Safety**: Speed monitoring, Geofencing alerts, and Smart Attendance logging.
*   **Interactive UI**: Glassmorphism design, floating animations, and dynamic role-based themes (Electric Blue, Burnt Orange, Green).

### User Experience
*   **One-Click Signup**: Integrated "Sign Up" shortcuts directly from role cards.
*   **Modern Auth Flow**: Split-screen login with OTP simulation and Google Auth integration.
*   **Services Showcase**: Interactive grid with "Smart Attendance" and "Speed Monitoring" highlights.
*   **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile devices.

## 🛠️ Tech Stack

*   **Frontend**: React.js (Vite)
*   **Styling**: Vanilla CSS3 (Variables, Flexbox/Grid, Animations)
*   **Icons**: Lucide React
*   **Routing**: React Router DOM
*   **State Management**: React Hooks (useState, useEffect)

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/coderkrishnavarshney/urban-trek.git
    cd urban-trek
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Visit `http://localhost:5173` (or the port shown in your terminal).

## 📂 Project Structure

```
urban_trek/
├── src/
│   ├── components/      # Reusable UI components (Navbar, Footer, Hero, etc.)
│   ├── pages/           # Page views (Home, Login, Services, Pricing, About)
│   ├── index.css        # Global styles and variables
│   ├── App.jsx          # Main application router
│   └── main.jsx         # Entry point
├── public/              # Static assets
└── package.json         # Project dependencies
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Developed with ❤️ by Krishna Varshney**
