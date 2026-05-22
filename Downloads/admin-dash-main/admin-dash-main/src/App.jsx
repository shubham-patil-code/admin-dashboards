import React from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { BadgeProvider } from "./context/BadgeContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <AuthProvider>
      <BadgeProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </BadgeProvider>
    </AuthProvider>
  );
}

export default App;
