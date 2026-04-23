import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import AddProduct from "./Views/AddProduct";
import ViewProducts from "./Views/ViewProducts";
 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout  />}>
          <Route path="add" element={<AddProduct />} />
          <Route path="view" element={<ViewProducts />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;