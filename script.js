const button = document.getElementById("btn");
const message = document.getElementById("message");

const compliments = [
  "Youve got the kind of vibe WiFi signals wish they had—strong and everywhere.",
  "If charm were a currency, youd casually be an economy.",
  "Youre the human version of this turned out better than expected.",
  "Honestly, you feel like a plot twist—in the best possible way.",
  "If coolness had a face, itd be nervously trying to look like you.",
  "Youre proof that the universe has a sense of aesthetics.",
  "You walk in like background music should start playing.",
  "Youre the reason effortless is a compliment.",
  "Even your chaos probably has good lighting.",
  "Youve got main-character energy without even trying.",
];

button.addEventListener("click", function(){
  const randomIndex = Math.floor(Math.random() * compliments.length);
  message.innerText = compliments[randomIndex];

  message.style.opacity = "1";
});
