import { useEffect, useState } from "react";

import { OpinionsContext } from "./opinions-context.js";
import {
  addOpinion,
  downvoteOpinion,
  fetchOpinions,
  upvoteOpinion,
} from "../http/http.js";

export default function OpinionsContextProvider({ children }) {
  const [opinions, setOpinions] = useState(null);

  useEffect(() => {
    async function getOpinions() {
      try {
        const fetchedOpinions = await fetchOpinions();

        setOpinions(fetchedOpinions);
      } catch (e) {
        console.error(e);
      }
    }

    getOpinions(); // fire initially
  }, []);

  async function handleAddOpinion(enteredOpinionData) {
    try {
      const savedOpinion = await addOpinion(enteredOpinionData);

      setOpinions((prevOpinions) => [savedOpinion, ...prevOpinions]);
    } catch (e) {
      console.error(e);
    }
  }

  async function handleUpvoteOpinion(id) {
    // optimistic update
    setOpinions((prevOpinions) => {
      return prevOpinions.map((opinion) => {
        if (opinion.id === id) {
          return { ...opinion, votes: opinion.votes + 1 };
        }

        return opinion;
      });
    });

    try {
      await upvoteOpinion(id);
    } catch (e) {
      // roll back changes during fetch failing
      setOpinions(opinions);
      console.error(e);
    }
  }

  async function handleDownvoteOpinion(id) {
    setOpinions((prevOpinions) => {
      return prevOpinions.map((opinion) => {
        if (opinion.id === id) {
          return { ...opinion, votes: opinion.votes - 1 };
        }

        return opinion;
      });
    });

    try {
      await downvoteOpinion(id);
    } catch (e) {
      console.error(e);
    }
  }

  const contextValue = {
    opinions: opinions,
    addOpinion: handleAddOpinion,
    upvoteOpinion: handleUpvoteOpinion,
    downvoteOpinion: handleDownvoteOpinion,
    error: null, //todo: show messages eg. couldn't fetch data or add a new data
  };

  // console.log(contextValue);

  return <OpinionsContext value={contextValue}>{children}</OpinionsContext>;
}
