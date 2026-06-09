import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";
// import EditBaby from "./pages/EditBaby";
// import EditNurse from "./pages/EditNurse";
// import EditAppointment from "./pages/EditAppointment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Babies from "./pages/Babies";
import AddBaby from "./pages/AddBaby";
import Nurses from "./pages/Nurses";
import AddNurse from "./pages/AddNurse";
import Appointments from "./pages/Appointments";
import AddAppointment from "./pages/AddAppointment";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import EditBaby from "./pages/EditBaby";
import EditNurse from "./pages/EditNurse";
import EditAppointment from "./pages/EditAppointment";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Protected Routes */}

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Dashboard />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/babies"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Babies />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/babies/add"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <AddBaby />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/babies/edit/:id"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <EditBaby />
                            </Layout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/nurses"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Nurses />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/nurses/add"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <AddNurse />
                            </Layout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/nurses/edit/:id"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <EditNurse />
                            </Layout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/appointments"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <Appointments />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/appointments/add"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <AddAppointment />
                            </Layout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/appointments/edit/:id"
                    element={
                        <ProtectedRoute>
                            <Layout>
                                <EditAppointment />
                            </Layout>
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;