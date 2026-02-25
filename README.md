# EkoMart React Template

This project is a modular React implementation of the **EkoMart** grocery ecommerce template. The UI has been carefully organized and structured into robust, reusable modules alongside TailwindCSS.



1.  **Component Modularization**: 
    Each UI feature is encapsulated in its own directory within `components/`. It ensures high reusability and explicit domains.

2.  **Tailwind CSS Customization**:
    The core branding colors (like the main green `#7ab83d`) are defined globally in `tailwind.config.js` to ensure visual consistency.

3.  **Responsiveness**:
    All components rely heavily on Tailwind's layout (`flex`, `grid`) and breakpoints (`md:`, `lg:`, `xl:`) to provide an experience that works seamlessly on desktop and mobile.

## Installation & Setup

1.  **Install dependencies**
    Run the following command to install the required libraries like `lucide-react` and `tailwindcss`:
    ```bash
    npm install
    ```

2.  **Start the development server**
    ```bash
    npm start
    ```
    This will start the React app locally. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Tech Stack
- **React**: Frontend library via Create React App
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Open-source svg icons
