import React, { useContext, useRef, useState } from "react";
import Card from "../components/Card";
import image1 from "../assets/image1.png";
import image2 from "../assets/authBg.png";
import image3 from "../assets/image2.jpg";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.jpeg";
import image7 from "../assets/image7.jpeg";
import { RiImageAddFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { userDataContext } from "../context/UserContext";

const Customize = () => {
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

  const navigate = useNavigate();
  const inputImage = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[#000000f1] to-[#030353fd] flex justify-center items-center flex-col">
      <FaArrowLeft
        className="absolute top-[30px] left-[30px] text-white w-[29px] h-[29px] cursor-pointer"
        onClick={() => navigate("/")}
      />
      <h1 className="text-white text-[30px] text-center mb-5 font-bold">
        Select Your <span className="text-blue-300">Assistant Image</span>
      </h1>
      <div className="w-[90%] max-w-[60%] flex justify-center items-center flex-wrap gap-3">
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image6} />
        <Card image={image7} />

        <div
          className={`w-[80px] h-[160px] lg:w-[140px] lg:h-[220px] bg-blue-950 border-2 border-[#0000ff3c] rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-blue-800 hover:border-2 hover:border-white flex justify-center items-center font-semibold  ${selectedImage == "input" ? "border-3 border-white shadow-2xl shadow-blue-800" : null}`}
          onClick={() => {
            (inputImage.current.click(), setSelectedImage("input"));
          }}
        >
          {!frontendImage && (
            <RiImageAddFill className="text-white w-[27px] h-[27px]" />
          )}
          {frontendImage && (
            <img src={frontendImage} className="h-full object-cover" />
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          ref={inputImage}
          hidden
          onChange={handleImage}
        />
      </div>
      {selectedImage && (
        <button
          className="min-w-[160px] h-[55px] bg-white rounded-full font-bold text-[19px] mt-6 cursor-pointer border-2 border-blue-950"
          onClick={() => navigate("/customize2")}
        >
          Next
        </button>
      )}
    </div>
  );
};

export default Customize;
