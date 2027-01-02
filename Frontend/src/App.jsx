import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
// Components
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";
import PublicLayout from "./layouts/PublicLayout";

// Public Pages
import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import ForgotPassword from "./pages/public/Forgotpassword";
import ResetPassword from "./pages/public/Resetpassword";

// Viewer Pages
import ViewSurvey from "./pages/public/survey/Viewsurvey";
import SubmitResponse from "./pages/public/survey/Submitresponse";
import ThankYou from "./pages/public/survey/Thankyou";

// Admin Pages
import AdminDashboard from "./pages/admin/dashboard/Dashboard";
import UserList from "./pages/admin/users/Userlist";
import UserDetails from "./pages/admin/Userdetails";
import AdminSurveyList from "./pages/admin/surveys/Surveylist";
import AdminSurveyDetails from "./pages/admin/surveys/Surveydetails";
import AdminProfile from "./pages/admin/profile/Myprofile";
import AdminChangePassword from "./pages/admin/profile/Changepassword";

// User Dashboard
import UserDashboard from "./pages/user/dashboard/Dashboard";

// User Survey Pages
import SurveyList from "./pages/user/surveys/Surveylist";
import AddSurvey from "./pages/user/surveys/Addsurvey";
import EditSurvey from "./pages/user/surveys/Editsurvey";
import SurveyDetails from "./pages/user/surveys/Surveydetails";
import PreviewSurvey from "./pages/user/surveys/Previewsurvey";
import PublishSurvey from "./pages/user/surveys/Publishsurvey";

// Question Pages
import QuestionList from "./pages/user/questions/Questionlist";
import AddQuestion from "./pages/user/questions/AddQuestion";
import EditQuestion from "./pages/user/questions/EditQuestion";

// Response Pages
import ResponseList from "./pages/user/responses/Responselist";
import ResponseDetails from "./pages/user/responses/Responsedetails";
import ResponseReport from "./pages/user/responses/Responsereport.jsx";


// Report Pages
import SurveyReport from "./pages/user/reports/Surveyreport";
import ExportReport from "./pages/user/reports/Exportreport";

// User Profile
import UserProfile from "./pages/user/profile/Myprofile";
import UserChangePassword from "./pages/user/profile/Changepassword";

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />

        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />
          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          />
        </Route>

        {/* Viewer Routes - No Login Required */}
        <Route path="/survey/:token" element={<ViewSurvey />} />

        <Route
          path="/survey/:token/fill"
          element={<SubmitResponse />}
        />

        <Route
          path="/survey/thank-you"
          element={<ThankYou />}
        />
      </Route>
{/* Super Admin Routes */}
<Route
  element={<ProtectedRoute allowedRoles={["superadmin"]} />}
>
  <Route path="/admin" element={<AdminLayout />}>

    {/* Default Dashboard */}
    <Route
      index
      element={<Navigate to="dashboard" replace />}
    />

    {/* Dashboard */}
    <Route
      path="dashboard"
      element={<AdminDashboard />}
    />

    {/* User Management */}
    <Route
      path="users"
      element={<UserList />}
    />

    <Route
      path="users/:id"
      element={<UserDetails />}
    />

    {/* Survey Management */}
    <Route
      path="surveys"
      element={<AdminSurveyList />}
    />

    <Route
      path="surveys/:id"
      element={<AdminSurveyDetails />}
    />

    {/* Admin Profile */}
    <Route
      path="profile"
      element={<AdminProfile />}
    />

    {/* Change Password */}
    <Route
      path="change-password"
      element={<AdminChangePassword />}
    />

  </Route>
</Route>


      {/* User Routes */}
      <Route
        element={<ProtectedRoute allowedRoles={["user"]} />}
      >
        <Route path="/user" element={<UserLayout />}>

          <Route
            path="dashboard"
            element={<UserDashboard />}
          />

          {/* Survey Management */}
          <Route path="surveys" element={<SurveyList />} />

          <Route
            path="surveys/add"
            element={<AddSurvey />}
          />

          <Route
            path="surveys/edit/:id"
            element={<EditSurvey />}
          />

          <Route
            path="surveys/:id"
            element={<SurveyDetails />}
          />

          <Route
            path="surveys/preview/:id"
            element={<PreviewSurvey />}
          />

          <Route
            path="surveys/publish/:id"
            element={<PublishSurvey />}
          />

          {/* Question Management */}
          <Route
            path="surveys/:surveyId/questions"
            element={<QuestionList />}
          />

          <Route
            path="surveys/:surveyId/questions/add"
            element={<AddQuestion />}
          />

          <Route
            path="questions/edit/:id"
            element={<EditQuestion />}
          />

          {/* Responses */}
          <Route
            path="responses"
            element={<ResponseList />}
          />

          <Route
            path="responses/:id"
            element={<ResponseDetails />}
          />

          <Route
            path="response-report"
            element={<ResponseReport />}
          />

          {/* Reports */}
          <Route
            path="reports"
            element={<SurveyReport />}
          />

          <Route
            path="reports/export"
            element={<ExportReport />}
          />

          {/* Profile */}
          <Route
            path="profile"
            element={<UserProfile />}
          />

          <Route
            path="change-password"
            element={<UserChangePassword />}
          />

        </Route>
      </Route>

      {/* Not Found */}
      <Route
        path="*"
        element={
          <div className="auth-container">
            <div className="auth-card">
              <h2>404 - Page Not Found</h2>
              <p>Requested page does not exist.</p>
            </div>
          </div>
        }
      />

    </Routes>
  );
}
export default App;