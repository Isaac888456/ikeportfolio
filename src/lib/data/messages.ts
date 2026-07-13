import "server-only";

import { connectToDatabase } from "@/lib/mongodb";
import { serialize } from "@/lib/utils";
import { Message } from "@/models/Message";

export interface MessageData {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export async function getMessages(): Promise<MessageData[]> {
  await connectToDatabase();
  const docs = await Message.find().sort({ createdAt: -1 }).lean();
  return serialize(docs) as MessageData[];
}

export async function getUnreadCount(): Promise<number> {
  await connectToDatabase();
  return Message.countDocuments({ read: false });
}
