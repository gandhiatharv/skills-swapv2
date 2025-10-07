import api from "./api";

// ----------------- Auth Functions -----------------

export const registerUser = async (username, email, password, password2) => {
  try {
    const response = await api.post("auth/register/", {
      username,
      email,
      password,
      password2,
    });
    return response.data;
  } catch (error) {
    console.error("Registration failed:", error.response?.data || error.message);
    return null;
  }
};

export const loginUser = async (username, password) => {
  try {
    const response = await api.post("auth/token/", { username, password });
    localStorage.setItem("access_token", response.data.access);
    localStorage.setItem("refresh_token", response.data.refresh);
    return response.data;
  } catch (error) {
    console.error("Login failed:", error.response?.data || error.message);
    return null;
  }
};

export const getCurrentUser = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) {
      console.error('No access token found');
      return null;
    }
    
    const response = await api.get("users/me/");
    return response.data;
  } catch (error) {
    console.error("Fetching current user failed:", error.response?.data || error.message);
    
    // If token is invalid/expired, clear it
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
    }
    
    return null;
  }
};

export const logoutUser = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};

// ----------------- Skill Management -----------------

export const addUserSkill = async (skillId, type) => {
  try {
    const response = await api.post("user-skills/", { skill: skillId, type });
    return response.data;
  } catch (error) {
    console.error("Adding skill failed:", error.response?.data || error.message);
    return null;
  }
};

export const getMatches = async () => {
  try {
    const response = await api.get("matches/");
    return response.data || [];
  } catch (error) {
    console.error("Fetching matches failed:", error.response?.data || error.message);
    return [];
  }
};

// ----------------- Messaging Functions -----------------

export const getConversations = async () => {
  try {
    const response = await api.get("conversations/");
    return response.data || [];
  } catch (error) {
    console.error("Fetching conversations failed:", error.response?.data || error.message);
    return [];
  }
};

export const getConversationDetails = async (conversationId) => {
  try {
    const response = await api.get(`conversations/${conversationId}/`);
    return response.data;
  } catch (error) {
    console.error("Fetching conversation details failed:", error.response?.data || error.message);
    return null;
  }
};

export const sendMessage = async (conversationId, content) => {
  try {
    const response = await api.post("messages/", {
      conversation: conversationId,
      content: content,
    });
    return response.data;
  } catch (error) {
    console.error("Sending message failed:", error.response?.data || error.message);
    return null;
  }
};

export const createConversation = async (otherUserId) => {
  try {
    const response = await api.post("conversations/", {
      other_user_id: otherUserId,
    });
    return response.data;
  } catch (error) {
    console.error("Creating conversation failed:", error.response?.data || error.message);
    return null;
  }
};

export const startConversationFromMatch = async (matchId) => {
  try {
    const response = await api.post(`matches/${matchId}/start_conversation/`);
    return response.data;
  } catch (error) {
    console.error("Starting conversation from match failed:", error.response?.data || error.message);
    return null;
  }
};

export const markConversationAsRead = async (conversationId) => {
  try {
    const response = await api.post(`conversations/${conversationId}/mark_as_read/`);
    return response.data;
  } catch (error) {
    console.error("Marking conversation as read failed:", error.response?.data || error.message);
    return null;
  }
};

// ----------------- Video Call Functions -----------------
export const getOnlineMatches = async () => {
  try {
    const response = await api.get("user-activity/online_matches/");
    return response.data || [];
  } catch (error) {
    console.error("Fetching online matches failed:", error.response?.data || error.message);
    return [];
  }
};

export const getVideoCalls = async () => {
  try {
    const response = await api.get("video-calls/");
    return response.data || [];
  } catch (error) {
    console.error("Fetching video calls failed:", error.response?.data || error.message);
    return [];
  }
};

export const initiateVideoCall = async (receiverId) => {
  try {
    const response = await api.post("video-calls/", {
      receiver: receiverId,
      status: 'pending'
    });
    return response.data;
  } catch (error) {
    console.error("Initiating video call failed:", error.response?.data || error.message);
    return null;
  }
};

export const acceptVideoCall = async (callId) => {
  try {
    const response = await api.post(`video-calls/${callId}/accept_call/`);
    return response.data;
  } catch (error) {
    console.error("Accepting video call failed:", error.response?.data || error.message);
    return null;
  }
};

export const declineVideoCall = async (callId) => {
  try {
    const response = await api.post(`video-calls/${callId}/decline_call/`);
    return response.data;
  } catch (error) {
    console.error("Declining video call failed:", error.response?.data || error.message);
    return null;
  }
};