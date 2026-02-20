import { response } from "express"
import uploadOnCloudinary from "../config/cloudinary.js"
import geminiResponse from "../gemini.js"
import User from "../models/user.model.js"
import moment from "moment"

export const getCurrentUser=async(req,res)=>{
  try {
    const userId=req.userId
    const user=await User.findById(userId).select("-password")
    if(!user){
      return res.status(400).json({message:"user not found"})
    }
    return res.status(200).json(user)
  } catch (error) {
    return res.status(400).json({message:"get currect user error"})
  }
}

export const updateAssistant=async(req,res)=>{
  try {
    const {assistantName,imageUrl} = req.body
    let assistantImage;
    if (req.file) {
      assistantImage = await uploadOnCloudinary(req.file.path);
    }

    else{
      assistantImage=imageUrl
    }
    const user=await User.findByIdAndUpdate(req.userId,{
      assistantName,assistantImage
    },{new:true}).select("-password")

    return res.status(200).json(user)
    
  } catch (error) {
    return res.status(400).json({message:"Update Assistant error"})
  }
}

export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;

    if (!command) {
      return res.status(400).json({
        response: "Command is required",
      });
    }

    // Fetch user
    const user = await User.findById(req.userId);
     user.history.push(command);
    user.save();

    if (!user) {
      return res.status(404).json({
        response: "User not found",
      });
    }

    const userName = user.name;
    const assistantName = user.assistantName;

    const result = await geminiResponse(
      command,
      assistantName,
      userName
    );

    if (!result) {
      return res.status(500).json({
        response: "AI returned empty response",
      });
    }

    console.log("🔍 Gemini Raw Result:", result);

    // Extract JSON safely
    const jsonMatch = result.match(/\{[\s\S]*?\}/);

    if (!jsonMatch) {
      return res.status(400).json({
        response: "Invalid AI format",
      });
    }

    let gemResult;

    try {
      gemResult = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.log("JSON Parse Error:", parseError);
      return res.status(400).json({
        response: "AI response parsing failed",
      });
    }

    const type = gemResult.type;

    switch (type) {
      case "get_date":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current date is ${moment().format("YYYY-MM-DD")}`,
        });

      case "get_time":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current time is ${moment().format("hh:mm A")}`,
        });

      case "get_day":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Today is ${moment().format("dddd")}`,
        });

      case "get_month":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `This month is ${moment().format("MMMM")}`,
        });

      case "google_search":
      case "youtube_search":
      case "youtube_play":
      case "general":
      case "calculator-open":
      case "instagram_open":
      case "facebook_open":
      case "weather-show":
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      default:
        return res.status(400).json({
          response: "Unknown command type",
        });
    }
  } catch (error) {
    console.log(" REAL ERROR:", error);
    return res.status(500).json({
      response: error.message,
    });
  }
};