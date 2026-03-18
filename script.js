const button = document.getElementById("btn");
const message = document.getElementById("message");

const compliments = [
  "Aww cutiee, all the best for your exam tomorrow!!",
  "Dont stress, do your best and forget the rest, good luck✨",
  "Who's gonna ace the exams?? Sweetheart, you are🌸",
  "Just give your best, im proud of you no matter what!!",
  "Your smile could fix someone's day"
];

button.addEventListener("click", function(){
  const randomIndex = Math.floor(Math.random() * compliments.length);
  message.innerText = compliments[randomIndex];

  message.style.opacity = "1";
});
