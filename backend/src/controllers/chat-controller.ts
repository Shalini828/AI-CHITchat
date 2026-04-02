import { Request, Response, NextFunction } from "express";
import User from "../models/user-model";
import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const generateChatCompletion = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { message } = req.body;

    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).json("User not registered / token malfunctioned");
    }
    const chats = user.chats.map(
      ({ role, content }) => ({
        role: role as "user" | "assistant",
        content,
      }),
    );

    chats.push({ role: "user", content: message });

    // save chats inside real user object
    user.chats.push({ content: message, role: "user" });

    // send all chats with new ones to OpenAI API

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const result = await model.generateContent(message);
    const response = result.response.text();

    // push Gemini response to db
    user.chats.push({ role: "assistant", content: response });
    await user.save();

    return res.status(200).json({ chats: user.chats });
  } catch (error: any) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

export const getAllChats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id); // get variable stored in previous middleware

    if (!user)
      return res.status(401).json({
        message: "ERROR",
        cause: "User doesn't exist or token malfunctioned",
      });

    if (user._id.toString() !== res.locals.jwtData.id) {
      return res
        .status(401)
        .json({ message: "ERROR", cause: "Permissions didn't match" });
    }
    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (err: any) {
    console.log(err);
    return res.status(200).json({ message: "ERROR", cause: err.message });
  }
};

export const deleteAllChats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id); // get variable stored in previous middleware

    if (!user)
      return res.status(401).json({
        message: "ERROR",
        cause: "User doesn't exist or token malfunctioned",
      });

    if (user._id.toString() !== res.locals.jwtData.id) {
      return res
        .status(401)
        .json({ message: "ERROR", cause: "Permissions didn't match" });
    }

    //@ts-ignore
    user.chats = [];
    await user.save();
    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (err: any) {
    console.log(err);
    return res.status(200).json({ message: "ERROR", cause: err.message });
  }
};
