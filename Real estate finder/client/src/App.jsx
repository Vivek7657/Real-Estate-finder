import axios from "axios"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import AdminDashboard from "./Admin/AdminDashboard"
import AdminSidebar from "./Admin/AdminSidebar"
import ManageAgents from './Admin/ManageAgents'
import ManageProperties from './Admin/ManageProperties'
import ManageUsers from './Admin/ManageUsers'
import AddProperty from "./Agent/AddProperty"
import AgentDashboard from "./Agent/AgentDashboard"
import AgentLeads from "./Agent/AgentLeads"
import AgentSidebar from "./Agent/AgentSidebar"
import UpdateProperty from "./Agent/UpdateProperty"
import ViewMyProperty from "./Agent/ViewMyProperty"
import PrivateRoutes from "./Hooks/PrivateRoutes"
import AdminLogin from "./pages/AdminLogin"
import ForgotPassword from "./pages/ForgotPassword"
import Home from "./pages/Home"
import SignIn from "./pages/Login"
import SignUp from "./pages/Register"
import ResetPassword from "./pages/ResetPassword"
import BuyProperty from "./User/BuyProperty"
import PropertyAlert from "./User/PropertyAlert"
import RentProperty from "./User/RentProperty"
import SavedProperties from "./User/SavedProperties"
import UserDashboard from "./User/UserDashboard"
import UserMessages from "./User/UserMessages"
import UserSidebar from "./User/UserSidebar"

export default function App() {
  axios.defaults.baseURL = "http://localhost:3000"

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/register" element={<SignUp />} />
        <Route path="/resetpassword/:token" element={<ResetPassword/>}></Route>
        <Route path="/forgotpassword" element={<ForgotPassword/>} />
        <Route path="/AdminLogin" element={<AdminLogin />} />

        <Route path="" element={<PrivateRoutes />}>
          <Route path="/agent" element={<AgentSidebar />}>
            <Route path="dashboard" element={<AgentDashboard />} />
            <Route path="leads" element={<AgentLeads />} />
            <Route path="viewmyprop" element={<ViewMyProperty />} />
            <Route path="addprop" element={<AddProperty />} />
            <Route path="sell-property" element={<h1>Sell Property</h1>} />
            <Route path="transactions" element={<h1>Transactions</h1>} />
            <Route path="update-property/:id" element={<UpdateProperty/>} />
            <Route index element={<AgentDashboard />} />
          </Route>

          <Route path="/user" element={<UserSidebar />}>
            <Route path="dashboard" element={<UserDashboard />} />
            <Route path="property-alerts" element={<PropertyAlert />} />
            <Route path="buy-property" element={<BuyProperty />} />
            <Route path="rent-property" element={<RentProperty />} />
            <Route path="saved-properties" element={<SavedProperties />} />
            <Route path="messages" element={<UserMessages/>} />
            <Route index element={<UserDashboard />} />
          </Route>

          <Route path="/admin" element={<AdminSidebar />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="manage-users" element={<ManageUsers />} />
            <Route path="manage-properties" element={<ManageProperties />} />
            <Route path="manage-agents" element={<ManageAgents />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

