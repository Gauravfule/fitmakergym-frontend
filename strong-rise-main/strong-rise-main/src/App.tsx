import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PlanPage from "./pages/PlanPage";
import Contactus from "./pages/ContactUs";
import UserProfile from "./components/user/UserProfile";

import AdminLayout from "./pages/AdminLayout";
import Dashboard from "./components/admin/Dashboard";
import EquipmentList from "./components/admin/EquipmentList";
import AddEquipment from "./components/admin/AddEquipment";
import MembersList from "./components/admin/MembersList";
import CoachesList from "./components/admin/CoachesList";
import SalesReport from "./components/admin/SalesReport";
import AdminProfile from "./components/admin/AdminProfile";
import NotFound from "./pages/NotFound";
import FitnessPlanner from "./pages/FitnessPlanner";
import AboutUs from "./pages/AboutUs";
import CalorieCalculator from "./components/user/CalorieCalculator";
import BMICalculator from "./components/user/BMICalculator";
import MacroCalculator from "./components/user/MacroCalculator";
import GoalSetting from "./components/user/GoalSetting";
import JoinCommunity from "./components/user/JoinCommunity";
import AddPlan from "./components/admin/AddPlan";
import Trainers from "./components/user/Trainers";
import AddCoaches from "./components/admin/AddCoaches";
import MembershipPlans from "./components/admin/ManagePlans";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/plans" element={<PlanPage />} />
          <Route path="/contact" element={<Contactus />} />
          <Route path="/fitness-planner" element={<FitnessPlanner />} />
          <Route path="/about" element={<AboutUs/>}/>
          <Route path="/user/calorie" element={<CalorieCalculator />} />
          <Route path="/user/bmi" element={<BMICalculator />} />
          <Route path="/user/macros" element={<MacroCalculator />} />
          <Route path="/user/goals" element={<GoalSetting />} />
          <Route path="/joincommunity" element={<JoinCommunity />} />
          <Route path="/trainers" element={<Trainers/>}/>
          <Route path="/profile" element={<UserProfile />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="equipment" element={<EquipmentList />} />
            <Route path="add-equipment" element={<AddEquipment />} />
            <Route path="members" element={<MembersList />} />
            <Route path="coaches" element={<CoachesList />} />
            <Route path="sales" element={<SalesReport />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="/admin/add-plan" element={<AddPlan/>} />
            <Route path="add-coach" element={<AddCoaches />} />
            <Route path="/admin/plans" element={<MembershipPlans />}/>

          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App; 