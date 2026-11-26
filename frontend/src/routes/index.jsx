import NotFound from "@/components/NotFound";
import RootLayout from "@/layouts/RootLayout";
import HomePage from "@/pages/Home";
import FindJobs from "@/pages/FindJobs";
import JobDetail from "@/pages/JobDetail";
import ApplyJob from "@/pages/ApplyJob";
import Admin from "@/pages/Admin";
import Portal from "@/pages/Portal";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "find-jobs",
        element: <FindJobs />,
      },
      {
        path: "jobs/:id",
        element: <JobDetail />,
      },
      {
        path: "jobs/:id/apply",
        element: <ApplyJob />,
      },
      {
        path: "admin",
        element: <Admin />,
      },
      {
        path: "portal",
        element: <Portal />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
