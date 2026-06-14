const messages = [
  "You are my favorite person in the whole world.",
  "My snuggly little cuddle bun.",
  "I am so lucky to love you.",
  "You make my heart feel safe.",
  "Every day with you is my favorite kind of day.",
  "I love your smile more than you know.",
  "My cutue little doiner.",
  "My fuzzy bun",
  "My little baby",
  "You are beautiful inside and out.",
  "I hope this made you smile, even a little.",
  "I love you more every single day."
];

function showMessage() {
  const randomIndex = Math.floor(Math.random() * messages.length);
  const message = messages[randomIndex];

  document.getElementById("surprise-message").textContent = message;
}