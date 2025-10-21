// socketHandler.js
import { io } from "../app";

// ✅ Emit transaction events to specific user rooms
export const emitTransactionEvent = (userId, eventType, transaction) => {
  // Each user has a room with their userId
  io.to(userId.toString()).emit(eventType, transaction);
};

// ✅ Optional: Global events for admins
export const emitGlobalTransactionEvent = (eventType, transaction) => {
  io.emit(eventType, transaction);
};
