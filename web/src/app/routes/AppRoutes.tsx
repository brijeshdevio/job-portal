import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthRoute } from "./AuthRoute";
import { Home, Job, JobDetails, Login, Signup } from "@/pages";
import { ProtectedRoute } from "./ProtectedRoute";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
        <Route element={<AuthRoute restricted={false} />}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Job />} />
          <Route path="/jobs/:JOB_ID" element={<JobDetails />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/jobs" element={<Job />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
