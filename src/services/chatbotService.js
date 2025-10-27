export const getBotResponse = async (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (query.toLowerCase().includes("fever"))
        resolve("It seems like you have a fever. Drink plenty of water and rest.");
      else if (query.toLowerCase().includes("diet"))
        resolve("A balanced diet with fruits, vegetables, and lean proteins is ideal!");
      else
        resolve("I'm still learning! Try asking about symptoms, diet, or health tips.");
    }, 1000);
  });
};
