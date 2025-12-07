# Lensa Kita - Camera Rental Service Prototype

## 1. Project Description 
**Lensa Kita** is a responsive web application prototype designed for a premium camera rental service. The system allows users (administrators or customers) to browse a catalog of high-end photography gear, manage bookings, and view rental analytics through a dynamic dashboard.

This project was developed as part of the **IMS566 (Advanced Web Design Development and Content Management)** individual assignment to demonstrate proficiency in front-end development, content management organization, and data visualization.

## 2. Features Included
The application includes the following core features:

### A. Authentication & User Interface
**Login Page:** A visually appealing landing page with a background overlay, input field icons, and a password visibility toggle.
**Responsive Design:** Fully mobile-responsive layout using **Bootstrap 5**, ensuring compatibility across desktops, tablets, and mobile devices.
**Dark Mode:** A global dark mode toggle that persists user preference across pages using LocalStorage.

### B. Navigation & Structure
**Sticky Navbar:** A consistent navigation bar that changes appearance based on the selected theme (Light/Dark).
**Back-to-Top Button:** A floating action button that appears when scrolling to assist navigation.

### C. Dashboard (Data Visualization)
**Overview Stats:** Cards displaying key metrics like Website Visitors, Total Revenue, and Inventory status.
**Interactive Charts:** Integrated **Chart.js** to visualize "Weekly Site Visits" (Bar Chart) and "Unit Rentals" (Line Chart).

### D. Data Views
**Catalog Page:** A grid-based layout displaying camera models (Canon, Sony, Nikon, Fujifilm) with descriptions, pricing, and booking buttons.
**Checkout Page:** A structured table view simulating the booking summary and confirmation process.

## 3. Frameworks & Libraries Used 
This project utilizes the following technologies:
**HTML5 & CSS3:** For semantic structure and custom styling.
**Bootstrap 5.3:** For responsive grid layout, components (Cards, Navbar, Modals), and utility classes.
**Bootstrap Icons:** For UI icons (People, Eye, Cart, Lock, etc.).
**JavaScript (ES6):** For handling DOM manipulation, local storage (theme persistence), and event listeners.
**Chart.js:** For rendering dynamic data visualization on the dashboard.
**Google Fonts:** Used 'Caveat' for branding headers and 'Segoe UI' for body text.

## 4. Instructions to Test Login 
Since this is a front-end prototype, no backend database is connected. You can simulate the login process as follows:

1.  Open the **Live Website Link** (provided below) or open `index.html` locally.
2.  **Username:** Enter `admin@localhost.com`.
3.  **Password:** Enter `123456`.
4.  Log in will be successfull only with the provided username and password
5.  Click the **"Log In"** button.
6.  You will be redirected to the `dashboard.html` upon successful interaction.

## 5. Project Structure
```text
/CameraRentalProject
│
├── index.html        # Authentication/Login Page
├── dashboard.html    # Main Dashboard with Charts
├── catalog.html      # Product Catalog (Grid View)
├── checkout.html     # Booking Summary (Table View)
├── details.html      # Individual Camera Details Page
├── index.css         # Styling for the Login/Landing page (centering, background overlay)
├── dashboard.css     # Styling for Dashboard layout, charts, and stats cards
├── checkout.css      # Styling for the Checkout tables and booking forms
├── users.css         # Styling for the User List data view page
├── stock.css         # Styling for the Stock/Inventory overview page
├── script.js         # Main Logic (Auth, Charts, UI Toggles, Camera Data)
├── README.md         # Project Documentation
└── img/              # Image assets folder
