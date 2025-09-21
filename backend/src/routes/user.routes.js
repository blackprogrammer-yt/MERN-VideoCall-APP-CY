import express from "express";
import {
  acceptFriendRequest,
  getFriendRequests,
  getMyFriends,
  getOutgoingFriendReqs,
  getRecommendedUsers,
  sendFriendRequest,
} from "../controllers/user.controller.js";
import { protectRoute } from "./../middlewares/auth.middleware.js";

const router = express.Router();

// apply all middleware to all Routes
router.use(protectRoute);

router.get("/", getRecommendedUsers);
router.get("/friends", getMyFriends);

router.post("/friend-request/:id", sendFriendRequest);
router.post("/friend-request/:id/accept", acceptFriendRequest);

router.post("/friend-requests", getFriendRequests);
router.post("/outgoing-friend-requests", getOutgoingFriendReqs);

export default router;
