import { useEffect } from "react";
import { RootState } from "../../../../store";
import { useDispatch, useSelector } from "react-redux";
// import { ChatService } from "../../../../api/services/chat/chat.service";
import {
  setIsSessionCreating,
  setSessionId,
} from "../../../../store/slices/copilotSlice";
import { API_KEY, API_URL } from "../../../../constants";

export const useCopilotSession = () => {
  const dispatch = useDispatch();
  const sessionId = useSelector((state: RootState) => state.copilot.sessionId);
  const isSessionCreating = useSelector(
    (state: RootState) => state.copilot.isSessionCreating
  );

  const createChatSession = async () => {
    dispatch(setIsSessionCreating(true));
    try {
      const payload = {
        pluginIds: [],
        externalUserId: "1",
      };
      const res = await fetch(
        `${API_URL}/chat/v1/sessions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: API_KEY,
          },
          body: JSON.stringify(payload),
        }
      );

      // const res = await ChatService.createChatSession();
      // const id = res.data?.data?.id;

      const data = await res.json();
      const id = data?.data?.id;

      if (!id) {
        console.error("Chat session ID missing");
        dispatch(setSessionId(null));
        return;
      }
      dispatch(setSessionId(id));
      // console.log("Chat session created successfully:", id);
    } catch (error) {
      console.error("Failed to create chat session:", error);
      dispatch(setSessionId(null));
    } finally {
      dispatch(setIsSessionCreating(false));
    }
  };

  useEffect(() => {
    if (!sessionId) {
      createChatSession();
    }
  }, []);

  return { sessionId, isSessionCreating, createChatSession };
};
