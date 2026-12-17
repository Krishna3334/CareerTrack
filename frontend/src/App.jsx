import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ApplicationProvider } from "./context/ApplicationContext";
import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import EditApplication from "./pages/EditApplication";
import ApplicationDetails from "./pages/ApplicationDetails";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <ApplicationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="applications" element={<Applications />} />

            <Route
              path="applications/add"
              element={<AddApplication />}
            />

            <Route
              path="applications/:id"
              element={<ApplicationDetails />}
            />

            <Route
              path="applications/:id/edit"
              element={<EditApplication />}
            />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ApplicationProvider>
  );
}

export default App;