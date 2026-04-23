import React, { createContext, useEffect, useMemo, useState } from "react";
import { getTopicById, topics } from "../data/topics";

const STORAGE_KEY = "neurolearn-session-v1";

const defaultState = {
  selectedTopicId: topics[0].id,
  selectedMode: "video",
  isAdaptive: false,
  feedback: null
};

export const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const [state, setState] = useState(defaultState);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      setState((prev) => ({ ...prev, ...parsed }));
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const selectedTopic = useMemo(() => getTopicById(state.selectedTopicId), [state.selectedTopicId]);
  const selectedModeContent = selectedTopic.modes[state.selectedMode] || selectedTopic.modes.video;

  const value = useMemo(
    () => ({
      topics,
      state,
      selectedTopic,
      selectedModeContent,
      setTopic: (topicId) => {
        setState((prev) => ({
          ...prev,
          selectedTopicId: topicId,
          isAdaptive: false,
          feedback: null
        }));
      },
      setMode: (modeId) => {
        setState((prev) => ({ ...prev, selectedMode: modeId, isAdaptive: false }));
      },
      setAdaptive: (valueAdaptive) => {
        setState((prev) => ({ ...prev, isAdaptive: valueAdaptive }));
      },
      setFeedback: (feedback) => {
        setState((prev) => ({ ...prev, feedback }));
      },
      clearFeedback: () => {
        setState((prev) => ({ ...prev, feedback: null }));
      },
      resetSession: () => {
        setState(defaultState);
      }
    }),
    [state, selectedModeContent, selectedTopic]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}
