// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Layout from "./Layout";
// import AddProduct from "./Views/AddProduct";
// import ViewProducts from "./Views/ViewProducts";
 

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Layout  />}>
//           <Route path="add" element={<AddProduct />} />
//           <Route path="view" element={<ViewProducts />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;



import { RouterProvider } from "react-router"; 
import { router } from "./Routes";
import { AuthProvider } from "./context/AuthContext";
import { ProductProvider } from "./context/PrductContext";

export default function App() {
  return (
    <AuthProvider>
       <div className="text-red-500 text-3xl font-bold">
      Tailwind Test
    </div>
      <ProductProvider>
        <RouterProvider router={router} />
      </ProductProvider>
    </AuthProvider>
  );
}