import { generatingStreamToken } from "../lib/stream.js";

export const getStreamToken = async (req, res) => {
  try {
    const token = generatingStreamToken(req.user.id);

    res.status(200).json({ token });
  } catch (error) {
    console.log("Error in Generate Stream Token", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
