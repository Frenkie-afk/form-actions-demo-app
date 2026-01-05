import { BASE_URL } from "../data/data.js";

async function fetchOpinions() {
  const response = await fetch(BASE_URL + "/opinions");
  const resData = await response.json();

  if (!response.ok) {
    // throw an error if status is 404, 500, 403, ...
    throw new Error("Error fetching opinions.");
  }

  return resData;
}

async function addOpinion(enteredOpinionData) {
  const response = await fetch(BASE_URL + "/opinions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(enteredOpinionData),
  });

  const resData = await response.json();

  if (!response.ok) {
    // throw an error if status is 404, 500, 403, ...
    throw new Error("Failed to add a new opinion.");
  }

  return resData;
}

async function upvoteOpinion(id) {
  const response = await fetch(`${BASE_URL}/opinions/${id}/upvote`, {
    method: "POST",
  });
  const resData = await response.json();

  if (!response.ok) {
    // throw an error if status is 404, 500, 403, ...
    throw new Error("Error upvoting opinion.");
  }

  return resData;
}
async function downvoteOpinion(id) {
  const response = await fetch(`${BASE_URL}/opinions/${id}/downvote`, {
    method: "POST",
  });
  const resData = await response.json();

  if (!response.ok) {
    // throw an error if status is 404, 500, 403, ...
    throw new Error("Error upvoting opinion.");
  }

  return resData;
}

export { fetchOpinions, addOpinion, upvoteOpinion, downvoteOpinion };
