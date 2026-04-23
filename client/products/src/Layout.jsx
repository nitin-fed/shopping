// import React from "react";
// import { Outlet } from "react-router-dom"; 
// import Navbar from "./Componnets/NavBar";
// import "./App.css"

// export default function Layout() {
//   return (
//     <>
//       <Navbar />
//       <div style={{ padding: "20px" }}>
//         <Outlet />
//       </div>
//     </>
//   );
// }



import { Outlet, Link, useNavigate } from "react-router"; 
import { ShoppingBag, PlusCircle, List, LogIn, UserPlus, LogOut, User } from "lucide-react";
import { useAuth } from "./context/AuthContext";

export function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-gray-900">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
              <span>ProductHub</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/products"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <List className="w-4 h-4" />
                <span>Products</span>
              </Link>
              <Link
                to="/add-product"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Product</span>
              </Link>
            </nav>

            {/* Auth Section */}
            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="md:hidden flex gap-4 pb-4 border-t pt-4 mt-2">
            <Link
              to="/products"
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              <List className="w-4 h-4" />
              <span>Products</span>
            </Link>
            <Link
              to="/add-product"
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Product</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-gray-900">ProductHub</span>
              </div>
              <p className="text-sm text-gray-600">
                Your one-stop shop for quality products. Browse, add, and manage your product catalog with ease.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/products" className="text-gray-600 hover:text-blue-600 transition-colors">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/add-product" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Add Product
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Email: support@producthub.com</li>
                <li>Phone: (555) 123-4567</li>
                <li>Address: 123 Commerce St, City, State 12345</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-600">
            <p>&copy; {new Date().getFullYear()} ProductHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}