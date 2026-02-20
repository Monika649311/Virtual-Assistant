import React, { useContext, useState } from "react";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";

const Customize2 = () => {
  const { userData, backendImage, selectedImage, serverUrl, setUserData } =
    useContext(userDataContext);
  const [assistantName, setAssistantName] = useState(
    userData?.AssistantName || "",
  );
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpdateAssistant = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("assistantName", assistantName);
      if (backendImage) {
        formData.append("assistantImage", backendImage);
      } else {
        formData.append("imageUrl", selectedImage);
      }
      const result = await axios.post(
        `${serverUrl}/api/user/update`,
        formData,
        { withCredentials: true },
      );

      setLoading(false);
      console.log(result.data);
      setUserData(result.data);
      navigate("/");
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[#000000f1] to-[#030353fd] flex justify-center items-center flex-col">
      <FaArrowLeft
        className="absolute top-[30px] left-[30px] text-white w-[29px] h-[29px] cursor-pointer"
        onClick={() => navigate("/customize")}
      />
      <h1 className="text-white text-[29px] text-center mb-5 font-bold">
        Enter Your <span className="text-blue-400">Assistant Name</span>
      </h1>
      <input
        type="text"
        placeholder="eg. shifra"
        className="w-full max-w-[500px] h-[55px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-5 py-3 rounded-full text-[18px]"
        required
        onChange={(e) => {
          setAssistantName(e.target.value);
        }}
        value={assistantName}
      />
      {assistantName && (
        <button
          className="min-w-[280px] h-[55px] bg-white rounded-full font-bold text-[17px] mt-6 border-2 border-blue-950 cursor-pointer"
          disabled={loading}
          onClick={() => handleUpdateAssistant()}
        >
          {!loading ? " Finally Create Your Assistant" : "Loading...."}
        </button>
      )}
    </div>
  );
};

export default Customize2;
