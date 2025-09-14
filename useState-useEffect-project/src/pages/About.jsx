import React from "react";
import Header from "../components/Header";

const About = () => {
  return (
    <div className="container">
      <Header />

      <div className="about-content">
        <h2>About This Project</h2>
        <p>
          This project demonstrates the use of React hooks, specifically
          <strong> useState</strong> and <strong>useEffect</strong>.
        </p>

        <h3>Features:</h3>
        <ul>
          <li>✅ User data management with useState</li>
          <li>✅ Search functionality with debouncing</li>
          <li>✅ Filter system for departments, roles, and status</li>
          <li>✅ Real-time statistics</li>
          <li>✅ Responsive design</li>
        </ul>

        <h3>Hooks Used:</h3>
        <ul>
          <li>
            <code>useData</code> - Manages user data and loading states
          </li>
          <li>
            <code>useFind</code> - Handles search functionality
          </li>
          <li>
            <code>useSort</code> - Manages filtering logic
          </li>
          <li>
            <code>useWait</code> - Debounces search input
          </li>
        </ul>
      </div>
    </div>
  );
};

export default About;
