import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Chat.module.css";

import ChatItem from "../components/chat/ChatItem";
import ChatLoading from "../components/chat/ChatLoading";
import SpinnerOverlay from "../components/shared/SpinnerOverlay";

import {
  deleteAllChats,
  getAllChats,
  postChatRequest,
} from "../../helpers/api-functions";

import { useAuth } from "../context/context";
import toast from "react-hot-toast";

import sendIcon from "/logos/send-icon.png";
import noMsgBot from "/logos/no-msg2.png";
import upArrow from "/logos/up-arrow.png";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const Chat = () => {
  const auth = useAuth();

  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingChats, setIsLoadingChats] = useState(true);
  const [deleteChatToggle, setDeleteChatToggle] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageContainerRef = useRef<HTMLDivElement>(null);

  // 🔥 auto scroll
  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // 🔥 load chats on start
  useEffect(() => {
    const fetchChats = async () => {
      try {
        if (auth?.isLoggedIn) {
          const data = await getAllChats();
          setChatMessages(data.chats);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoadingChats(false);
      }
    };

    fetchChats();
  }, [auth?.isLoggedIn]);

  // 🔥 FIXED SEND HANDLER
  const sendMsgHandler = async () => {
    const content = inputRef.current?.value?.trim();
    if (!content) return;

    try {
      setIsLoading(true);

      // add user message instantly
      const newMessage: Message = { role: "user", content };
      setChatMessages((prev) => [...prev, newMessage]);

      // clear input
      if (inputRef.current) inputRef.current.value = "";

      // send request
      const data = await postChatRequest(content);

      // 🔥 IMPORTANT: replace full chat from backend
      setChatMessages(data.chats);

    } catch (err: any) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteChatsToggle = () => {
    setDeleteChatToggle((prev) => !prev);
  };

  const clearChatsHandler = async () => {
    try {
      toast.loading("Deleting Messages...", { id: "delete-msgs" });
      const data = await deleteAllChats();
      setChatMessages(data.chats);
      setDeleteChatToggle(false);
      toast.success("Deleted Successfully", { id: "delete-msgs" });
    } catch (err: any) {
      toast.error(err.message, { id: "delete-msgs" });
    }
  };

  const botVariants = {
    animate: {
      y: [0, -10, 0] as number[],
      transition: {
        repeat: Infinity,
        duration: 2,
      },
    },
  };

  const logoVariants = {
    animate: { rotate: 0 },
    animateReverse: { rotate: 180 },
    initialBtn: { y: 10, opacity: 0 },
    animateBtn: { y: 0, opacity: 1 },
    exitBtn: { y: -10, opacity: 0 },
  };

  return (
    <div className={styles.parent}>
      {/* CHAT AREA */}
      <div className={styles.chat} ref={messageContainerRef}>
        {isLoadingChats && <SpinnerOverlay />}

        {!isLoadingChats && (
          <>
            {chatMessages.length === 0 && (
              <div className={styles.no_msgs}>
                <h3>GPT 3.5 TURBO</h3>

                <motion.div
                  className={styles.no_msg_logo}
                  variants={botVariants}
                  animate="animate"
                >
                  <img src={noMsgBot} alt="bot" />
                </motion.div>

                <p>Start chatting to see responses here.</p>
              </div>
            )}

            {chatMessages.map((chat, index) => (
              <ChatItem
                key={index}
                content={chat.content}
                role={chat.role}
              />
            ))}

            {isLoading && <ChatLoading />}
          </>
        )}
      </div>

      {/* INPUT AREA */}
      <div className={styles.inputContainer}>
        <div className={styles.inputArea}>
          {/* DELETE BUTTON */}
          <div className={styles.eraseMsgs}>
            <motion.img
              src={upArrow}
              alt="toggle"
              onClick={deleteChatsToggle}
              variants={logoVariants}
              animate={!deleteChatToggle ? "animate" : "animateReverse"}
            />

            <AnimatePresence>
              {deleteChatToggle && (
                <motion.button
                  className={styles.eraseBtn}
                  onClick={clearChatsHandler}
                  variants={logoVariants}
                  initial="initialBtn"
                  animate="animateBtn"
                  exit="exitBtn"
                >
                  CLEAR CHATS
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* INPUT */}
          <textarea
            ref={inputRef}
            className={styles.textArea}
            placeholder="Enter your query here..."
            maxLength={1500}
            rows={1}
            disabled={isLoading || isLoadingChats}
          />

          {/* SEND BUTTON */}
          <button className={styles.icon} onClick={sendMsgHandler}>
            <img src={sendIcon} alt="send" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;