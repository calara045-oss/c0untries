import React from "react";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import CountryDetail from "./pages/CountryDetail";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/country/:countryId" element={<CountryDetail />} />
    </Routes>
  );
};

export default App;
