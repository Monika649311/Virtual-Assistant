import React, { useContext } from "react";
import { userDataContext } from "../context/UserContext";

const Card = ({ image }) => {
  const {
    serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
  } = useContext(userDataContext);
  return (
    <div
      className={`w-[80px] h-[160px] lg:w-[140px] lg:h-[220px] bg-blue-950 border-2 border-[#0000ff3c] rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-blue-800 hover:border-2 hover:border-white ${selectedImage === image ? "border-2 border-white shadow-2xl shadow-blue-800" : null}`}
      onClick={() => {
        setSelectedImage(image);
        setBackendImage(null);
        setFrontendImage(null);
      }}
    >
      <img src={image} className="h-full object-cover rounded-2xl" />
    </div>
  );
};

export default Card;
