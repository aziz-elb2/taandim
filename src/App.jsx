import { useState } from "react";
import { BrowserRouter as Router , Routes , Route  } from "react-router-dom";
import Layout from "./Components/Layout";
import Settings from "./Pages/Settings/Settings";
import Reports from "./Pages/Reports/Reports";
import Home from "./Pages/Home/Home";
import NotFoundPage from "./Pages/NotFoundPage";



function App() {
 
  return (
   <Router>
    <Routes>
      <Route path="/" element={<Layout />} >
      <Route index element={<Home />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
   </Router>
  );
}

export default App;
