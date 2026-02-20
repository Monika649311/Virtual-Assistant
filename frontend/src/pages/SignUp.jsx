import React, { useState } from "react";
import bg from "../assets/authBg.png";
import { TiEye } from "react-icons/ti";
import { IoEyeOffSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import { userDataContext } from "../context/UserContext";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl, userData, setUserData } = useContext(userDataContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          name,
          email,
          password,
        },
        { withCredentials: true },
      );

      setUserData(result.data);
      setLoading(false);
      navigate("/customize");
    } catch (error) {
      console.log(error);
      setUserData(null);
      setLoading(false);
      setErr(error.response.data.message);
    }
  };
  return (
    <div
      className="w-full h-screen bg-cover flex justify-center items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        className="w-[90%] h-[550px] max-w-[500px] bg-[#00000028] backdrop-blur-md shadow-lg shadow-black flex flex-col items-center justify-center gap-[23px] px-6"
        onSubmit={handleSignUp}
      >
        <h1 className="text-white text-[33px] font-bold mb-1">
          Register to <span className="text-blue-400">Virtual Assistant</span>
        </h1>

        <input
          type="text"
          placeholder="Enter Your Name"
          className="w-full h-[55px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-5 py-3 rounded-full text-[18px]"
          required
          onChange={(e) => {
            setName(e.target.value);
          }}
          value={name}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full h-[55px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-5 py-3 rounded-full text-[18px]"
          required
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          value={email}
        />

        <div className="w-full h-[55px] border-2 border-white bg-transparent text-white placeholder-gray-300 px-4 py-3 rounded-full text-[20px] relative">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full h-full rounded-full outline-none bg-transparent placeholder-gray-300 px-2 py-3"
            placeholder="password"
            required
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            value={password}
          />
          {!showPassword && (
            <TiEye
              className="absolute top-[14px] right-[25px] w-[25px] h-[25px] text-white cursor-pointer"
              onClick={() => setShowPassword(true)}
            />
          )}

          {showPassword && (
            <IoEyeOffSharp
              className="absolute top-[14px] right-[25px] w-[25px] h-[25px] text-white cursor-pointer"
              onClick={() => setShowPassword(false)}
            />
          )}
        </div>

        {err.length > 0 && <p className="text-red-500 text-[18px]">*{err}</p>}

        <button
          className="min-w-[160px] h-[56px] bg-white rounded-full font-bold text-[17px] mt-3"
          disabled={loading}
        >
          {loading ? "Loading...." : "Sign Up"}
        </button>
        <p
          className="text-white text-[19px] cursor-pointer pt-3"
          onClick={() => {
            navigate("/signin");
          }}
        >
          Already have an account ?{" "}
          <span className="text-blue-900 text-[19px]  font-bold">Sign In</span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
