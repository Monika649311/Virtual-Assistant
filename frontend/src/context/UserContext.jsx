import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const userDataContext = createContext(null);

const UserContext = ({ children }) => {
  const serverUrl = "http://localhost:8000";

  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get Current User
  const handleCurrentUser = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/user/current`, {
        withCredentials: true,
      });

      setUserData(res.data);
    } catch (error) {
      console.log("Current User Error:", error.response?.data || error.message);
    } finally {
      setLoading(false); // Always stop loading
    }
  };

  const getGeminiResponse = async (command) => {
    try {
      if (!command) {
        return { response: "Command is empty" };
      }

      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        { command },
        { withCredentials: true },
      );

      return result.data;
    } catch (error) {
      console.log("Gemini Error:", error.response?.data || error.message);

      return {
        response:
          error.response?.data?.response || "Server error, please try again",
      };
    }
  };

  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
    serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
    loading,
    getGeminiResponse,
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
};

export default UserContext;
