import axios from "axios";

export async function fetchPianoData() {
  const response = await axios.post(
    "https://api.atinternet.io/data/v4/getData",
    {
      columns: ["page", "visits"],
      period: {
        type: "D",
        value: "D-1",
      },
    },
    {
      headers: {
        "x-api-key": process.env.PIANO_API_KEY as string,
        "Content-Type": "application/json",
      }
    }
  );

  return response.data;
}