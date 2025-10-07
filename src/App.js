import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Skills from "./pages/Skills";
import Messages from "./pages/Messages";
import Chat from "./pages/Chat";
import PrivateRoute from "./components/PrivateRoute";
import VideoCall from "./components/VideoCall";
import IncomingCall from "./components/IncomingCall";
import useVideoCall from "./hooks/useVideoCall";
import './styles/App.css';
import './styles/index.css';

export default function App() {
  const {
    currentCall,
    incomingCall,
    isVideoCallOpen,
    acceptCall,
    declineCall,
    endCall
  } = useVideoCall();

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/" className="hover:text-purple-600 transition">Home</Link>
        <Link to="/register" className="hover:text-purple-600 transition">Register</Link>
        <Link to="/login" className="hover:text-purple-600 transition">Login</Link>
        <Link to="/dashboard" className="hover:text-purple-600 transition">Dashboard</Link>
        <Link to="/skills" className="hover:text-purple-600 transition">Skills</Link>
        <Link to="/messages" className="hover:text-purple-600 transition">Messages</Link>
      </nav>

      {/* Routing */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/skills"
          element={
            <PrivateRoute>
              <Skills />
            </PrivateRoute>
          }
        />
        <Route
          path="/messages"
          element={
            <PrivateRoute>
              <Messages />
            </PrivateRoute>
          }
        />
        <Route
          path="/messages/:conversationId"
          element={
            <PrivateRoute>
              <Chat />
            </PrivateRoute>
          }
        />
      </Routes>

      {/* Video Call Components */}
      {incomingCall && (
        <IncomingCall
          isVisible={!!incomingCall}
          callerUsername={incomingCall.callerUsername}
          onAccept={acceptCall}
          onDecline={declineCall}
        />
      )}

      {currentCall && (
        <VideoCall
          isOpen={isVideoCallOpen}
          onClose={endCall}
          callId={currentCall.callId}
          isInitiator={currentCall.isInitiator}
          remoteUserId={currentCall.remoteUserId}
          remoteUsername={currentCall.remoteUsername}
        />
      )}
    </div>
  );
}