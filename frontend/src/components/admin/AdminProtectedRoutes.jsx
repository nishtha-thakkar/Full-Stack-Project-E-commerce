import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const AdminProtectedRoute = () => {

  // Redux mathi login user ni details melavvi
  const { loggedInUser, authChecked } = useSelector(
    (state) => state.auth
  );
  console.log("logged in user" , loggedInUser)
  console.log("auth checked" , authChecked)
  console.log("user role" ,loggedInUser?.role)

  // Authentication check chalu hoy tyare
  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-[#7B1E35]">
          Checking permissions...
        </p>
      </div>
    );
  }

  // User login na hoy to login page par mokalvo
  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  // User admin na hoy to home page par mokalvo
  if (loggedInUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // Admin hoy to admin pages access kari sake
  return <Outlet />;
};

export default AdminProtectedRoute;