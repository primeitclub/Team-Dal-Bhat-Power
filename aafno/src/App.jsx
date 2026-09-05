import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import TabBar from "./component/TabBar";
import Spinner from "./component/Spinner";
import ProtectedRoute from "./component/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PostItem from "./pages/PostItem";
import ItemDetail from "./pages/ItemDetail";
import ClaimItem from "./pages/ClaimItem";
import VerifiedMatch from "./pages/VerifiedMatch";
import Handoff from "./pages/Handoff";
import Completed from "./pages/Completed";
import Rewards from "./pages/Rewards";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

export default function App() {
  const { loading } = useAuth();

  if (loading) return <Spinner />;

  return (
    <div className="flex min-h-screen flex-col bg-ink-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/post"
            element={
              <ProtectedRoute>
                <PostItem />
              </ProtectedRoute>
            }
          />
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route
            path="/item/:id/claim"
            element={
              <ProtectedRoute>
                <ClaimItem />
              </ProtectedRoute>
            }
          />
          <Route
            path="/item/:id/verified"
            element={
              <ProtectedRoute>
                <VerifiedMatch />
              </ProtectedRoute>
            }
          />
          <Route
            path="/item/:id/handoff"
            element={
              <ProtectedRoute>
                <Handoff />
              </ProtectedRoute>
            }
          />
          <Route
            path="/completed"
            element={
              <ProtectedRoute>
                <Completed />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rewards"
            element={
              <ProtectedRoute>
                <Rewards />
              </ProtectedRoute>
            }
          />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>
      <TabBar className="sm:hidden" />
      <Footer />
    </div>
  );
}
