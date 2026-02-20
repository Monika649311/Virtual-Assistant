import React, { useContext, useEffect, useRef, useState } from "react";
import { data, useNavigate } from "react-router-dom";
import axios from "axios";
import { userDataContext } from "../context/UserContext";
import aiImg from "../assets/ai.gif";
import userImg from "../assets/user.gif";
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

const Home = () => {
  const { userData, serverUrl, setUserData, getGeminiResponse } =
    useContext(userDataContext);

  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const [ham, setHam] = useState(false);
  const recognitionRef = useRef(null);
  const isSpeakingRef = useRef(false);

  //  Logout
  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      setUserData(null);
      console.log(error);
    }
  };

  // SPEAK FUNCTION (Fully Fixed)
  const speak = (text) => {
    if (!text) return;

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    // const hindiVoice = voices.find((v) => v.lang === "hi-IN");
    // if (hindiVoice) {
    //   utterance.voice = hindiVoice;
    // }

    utterance.onstart = () => {
      console.log("Assistant speaking...");
      isSpeakingRef.current = true;
      recognitionRef.current?.stop();
    };

    utterance.onend = () => {
      console.log("Finished speaking");
      isSpeakingRef.current = false;
      setAiText("");
      recognitionRef.current?.start();
    };

    synth.speak(utterance);
  };

  const handleCommand = (data) => {
    const { type, userInput, response } = data;
    speak(response);

    if (type === "google_search") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    if (type === "calculator-open") {
      window.open(`https://www.google.com/search?q=calculator`, "_blank");
    }

    if (type === "instagram_open") {
      window.open(`https://www.instagram.com/`, "_blank");
    }

    if (type === "facebook_open") {
      window.open(`https://www.facebook.com/`, "_blank");
    }

    if (type === "weather-show") {
      window.open(`https://www.google.com/search?q=weather`, "_blank");
    }

    if (type === "youtube_search" || type === "youtube_play") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      console.log("Recognition started");
      setListening(true);
    };

    recognition.onend = () => {
      console.log("Recognition ended");
      setListening(false);

      // Auto restart if not speaking
      if (!isSpeakingRef.current) {
        recognition.start();
      }
    };

    recognition.onerror = (event) => {
      console.log("Recognition error:", event.error);
    };

    recognition.onresult = async (e) => {
      if (isSpeakingRef.current) return;

      const transcript = e.results[e.results.length - 1][0].transcript.trim();

      console.log("Heard:", transcript);

      if (
        transcript
          .toLowerCase()
          .includes(userData?.assistantName?.toLowerCase())
      ) {
        try {
          const data = await getGeminiResponse(transcript);
          setAiText("");
          setUserText(transcript);

          console.log("Gemini Response:", data);

          if (data?.response) {
            speak(data.response);
            handleCommand(data);
          }
          setAiText(data.response);
          setUserText("");
        } catch (error) {
          console.log(error);
        }
      }
    };

    // Start recognition
    recognition.start();

    // Cleanup
    return () => {
      recognition.stop();
    };
  }, [userData]);

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[#000000] to-[#020255] flex justify-center items-center flex-col gap-4">
      <IoMenu
        className="text-white lg:hidden absolute top-[30px] right-[30px] font-bold w-[25px] h-[25px] cursor-pointer"
        onClick={() => setHam(true)}
      />

      <div
        className={`absolute lg:hidden top-0 w-full h-full bg-[#0000001f] backdrop-blur-sm p-[20px] flex flex-col gap-[20px] ${ham ? "translate-x-0" : "translate-x-full"} transition-transform duration-1000`}
      >
        <RxCross2
          className="text-white top-[40px] font-bold w-[30px] h-[30px] cursor-pointer"
          onClick={() => setHam(false)}
        />

        <button
          className="min-w-[120px] h-[50px] bg-white rounded-full font-bold top-[70px] text-[22px]  left-[40px]  border-2 border-blue-900 cursor-pointer"
          onClick={handleLogOut}
        >
          Log Out
        </button>

        <button
          className="min-w-[150px] h-[50px] bg-white rounded-full font-bold text-[22px] top-[130px] left-[60px] border-2 border-blue-900 px-5 cursor-pointer"
          onClick={() => navigate("/customize")}
        >
          Customize your Assistant
        </button>

        <button
          className="min-w-[150px] h-[50px] bg-white rounded-full top-[200px] left-[60px] font-bold text-[22px]  top-[150px] border-2 border-blue-900 px-5 cursor-pointer"
          onClick={() => {
            const utterance = new SpeechSynthesisUtterance(
              speak(data.response),
            );
            window.speechSynthesis.speak(utterance);
          }}
        >
          Speak
        </button>
        <div className="w-full h-[2px] bg-gray-500"></div>
        <h1 className="text-white font-bold text-[25px]">History</h1>
        <div className="w-full h-[60%] overflow-auto flex flex-col gap-[5px] ">
          {userData.history?.map((his) => (
            <span className="text-gray-300 text-[17px] truncate font-semibold">
              {his}
            </span>
          ))}
        </div>
      </div>

      <button
        className="min-w-[120px] h-[50px] bg-white rounded-full hidden lg:block font-bold absolute top-[20px] right-[20px] text-[16px] mt-3 border-2 border-blue-900"
        onClick={handleLogOut}
      >
        Log Out
      </button>

      <button
        className="min-w-[150px] h-[50px] bg-white rounded-full hidden lg:block absolute font-bold text-[16px] mt-6 top-[80px] right-[20px] border-2 border-blue-900 px-5 cursor-pointer"
        onClick={() => navigate("/customize")}
      >
        Customize your Assistant
      </button>

      <div className="w-[200px] h-[250px] flex justify-center items-center overflow-hidden shadow-blue-400 rounded-2xl">
        <img
          src={userData?.assistantImage}
          alt="assistant"
          className="h-full object-center"
        />
      </div>

      <h1 className="text-white font-semibold text-[20px]">
        I'm {userData?.assistantName}
      </h1>

      <button
        className="min-w-[150px] h-[50px] bg-white rounded-full absolute font-bold text-[16px] mt-6 top-[150px] right-[20px] border-2 border-blue-900 px-5  hidden lg:block cursor-pointer"
        onClick={() => {
          const utterance = new SpeechSynthesisUtterance(speak(data.response));
          window.speechSynthesis.speak(utterance);
        }}
      >
        Speak
      </button>

      {!aiText && <img src={userImg} alt="User" className="w-[200px]" />}
      {aiText && <img src={aiImg} alt="AI" className="w-[200px]" />}
      <h2 className="text-white text-[18px] font-semibold text-wrap">
        {userText ? userText : aiText ? aiText : null}
      </h2>
    </div>
  );
};

export default Home;
