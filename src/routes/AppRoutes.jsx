import { Routes, Route, Navigate } from "react-router-dom";
import Register from "../pages/Register";
import Categories from "../pages/Categories";
import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";
import { useStore } from "../store/useStore";

const ProtectedRoute = ({ children, condition }) => {
  return condition ? children : <Navigate to="/" />;
};

const AppRoutes = () => {
  const { user, categories } = useStore();
  const isRegistered = user.name !== "";
  const hasCategories = categories.length >= 3;

  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/categories" element={
        <ProtectedRoute condition={isRegistered}>
          <Categories />
        </ProtectedRoute>
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute condition={isRegistered && hasCategories}>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/movies" element={
        <ProtectedRoute condition={isRegistered && hasCategories}>
          <Movies />
        </ProtectedRoute>
      } />
    </Routes>
  );
};

export default AppRoutes;