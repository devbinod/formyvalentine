// Messages focused on adventure, love, sharing, caring, kind
const noMessages = [
  "Say yes, please 🙏💕",
  "I love you so much 💕",
  "Be my adventure partner 🗻❤️",
  "Let's share our lives together 💑",
  "I care deeply about you 🌟",
  "Be kind to me and say yes 💚",
  "You make me want to share everything 💕",
  "Adventure awaits us 🌍✈️",
  "Let's love and care for each other 💑💕",
  "Say yes to our adventure 🎒🏔️",
  "I want to share my heart with you 💖",
  "Be my kind companion 😊💕",
  "You bring love to my life 💕",
  "Let's explore together 🌎✨",
  "I care about your happiness 🌟",
  "Be kind and say yes 🤗💕",
  "Share this journey with me 🛤️❤️",
  "Adventure and love await 💕🗻",
  "You're my greatest love 💑💕",
  "Be my caring partner 🤝💚",
  "Let's share unforgettable moments 📸💕",
  "Kind hearts love together 💕💕",
  "Adventure is better with you 🎒❤️",
  "Share love with me always 💑✨",
];

const impressiveReasons = [
  "Because I love you truly 💕",
  "Because you have such a kind heart 💚",
  "Because adventure with you is my dream 🗻",
  "Because sharing life with you feels right 💑",
  "Because you care about others 🌟",
  "Because I want to explore the world with you 🌍",
  "Because your kindness inspires me 💚",
  "Because love grows when we share 💕💕",
  "Because adventure with you excites me 🎒",
  "Because caring for you is my joy 💖",
  "Because you make me want to be kind 😊",
  "Because together we'll create magic ✨",
];

const thinkMessages = [
  "Think about our adventure together 🗻",
  "Think about the love we can share 💕",
  "Think about how kind we can be to each other 💚",
  "Think about exploring the world together 🌍",
  "Think about our beautiful story 💑✨",
];

const promiseMessages = [
  "I promise to love you with all my heart 💕",
  "I promise to care for you always 🌟",
  "I promise to be kind to you every day 💚",
  "I promise to share my life with you 💑",
  "I promise to explore the world with you 🌍",
  "I promise adventure and love together 🗻💕",
  "I promise to care about your dreams 🌟",
  "I promise kindness, love, and sharing 💕💚💑",
  "I promise to make memories together ✨",
];

// Love and Romance Messages
const loveAndRomanceMessages = [
  "I love you with all my heart 💕",
  "You are my greatest love 💑",
  "Forever with you is my dream ✨",
  "My heart belongs to you 💖",
  "You are my soulmate 👫",
  "I cherish every moment with you 💕",
  "Your love makes me complete 💚",
  "I adore you deeply 😍",
  "You are my everything 🌟",
  "My love for you is endless 💕",
  "You're the love of my life 💑",
  "Together we are unstoppable 💪💕",
  "I fall in love with you every day 😊",
  "You make my heart skip a beat 💓",
  "I'm so lucky to have you 🍀💕",
  "Forever starts with you today 💍",
  "You are my greatest adventure 🗻💕",
  "In your eyes I found my home 👀💕",
  "You're my reason to smile 😊",
  "I love every piece of you 💕",
];

let noClickCount = 0;
let thinkClickCount = 0;

function handleYes() {
  document.getElementById("yesModal").style.display = "flex";
  setTimeout(() => closeModal("yesModal"), 1000);
}

function handleNo() {
  noClickCount++;

  const randomMsg = noMessages[Math.floor(Math.random() * noMessages.length)];
  const randomReason =
    impressiveReasons[Math.floor(Math.random() * impressiveReasons.length)];

  let message = `${randomMsg} <br><br><em>${randomReason}</em>`;

  if (noClickCount === 2) {
    message = `${randomMsg} <br><br>I can't imagine my life without you...`;
  } else if (noClickCount === 3) {
    message = `Shreya... 💔 <br><br>"${randomReason.replace("Because ", "")}" <br><br>Will you please say YES?`;
  } else if (noClickCount >= 4) {
    message = `${randomMsg} <br><br><em>${randomReason}</em>`;
  }

  document.getElementById("noMessage").innerHTML = message;
  document.getElementById("noModal").style.display = "flex";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.style.display = "none";

  if (modalId === "yesModal") {
    document.getElementById("celebrationScreen").style.display = "flex";
    displayLoveMessages();
    // 30 minutes = 30 * 60 * 1000 milliseconds
    setTimeout(
      () => {
        location.reload();
      },
      30 * 60 * 1000,
    );
  }
}

function handleYesFromModal() {
  document.getElementById("noModal").style.display = "none";
  document.getElementById("yesModal").style.display = "flex";
  setTimeout(() => closeModal("yesModal"), 1000);
}

function displayLoveMessages() {
  const container = document.getElementById("loveMessages");
  if (!container) return;

  container.innerHTML = "";

  // Display rotating love messages
  let messageIndex = 0;

  function showNextMessage() {
    const message =
      loveAndRomanceMessages[messageIndex % loveAndRomanceMessages.length];

    const msgDiv = document.createElement("div");
    msgDiv.className = "love-message-item";
    msgDiv.textContent = message;
    msgDiv.style.animation = "fadeInOut 5s ease-in-out forwards";

    container.innerHTML = "";
    container.appendChild(msgDiv);

    messageIndex++;
  }

  showNextMessage();
  // Change message every 5 seconds
  const messageInterval = setInterval(showNextMessage, 5000);

  // Clear interval after 30 minutes
  setTimeout(() => clearInterval(messageInterval), 30 * 60 * 1000);
}

function handleLetMeThink() {
  document.getElementById("noModal").style.display = "none";

  const randomThink =
    thinkMessages[Math.floor(Math.random() * thinkMessages.length)];
  const randomReason =
    impressiveReasons[Math.floor(Math.random() * impressiveReasons.length)];

  document.getElementById("thinkMessage").innerHTML =
    `${randomThink} <br><br><em>${randomReason}</em>`;
  document.getElementById("thinkModal").style.display = "flex";
}

function handleThinkMore() {
  thinkClickCount++;

  const randomPromise =
    promiseMessages[Math.floor(Math.random() * promiseMessages.length)];
  const randomMsg = noMessages[Math.floor(Math.random() * noMessages.length)];
  const randomReason =
    impressiveReasons[Math.floor(Math.random() * impressiveReasons.length)];

  let message = `${randomMsg} <br><br><em>${randomReason}</em>`;

  if (thinkClickCount === 1) {
    message = `<strong>${randomPromise}</strong> <br><br>Just say yes, Shreya 💕`;
  } else if (thinkClickCount === 2) {
    message = `You are my greatest dream come true ✨ <br><br> Shreya, I can't wait anymore... <br> Will you be my Valentine? 💘`;
  } else if (thinkClickCount === 3) {
    message = `I'm here, I'm waiting, and I'm yours... <br><br> All I need is a YES from you 💕`;
  } else {
    message = `${randomMsg} <br><br><em>${randomReason}</em>`;
  }

  document.getElementById("thinkMessage").innerHTML = message;
}

window.onclick = function (event) {
  const noModal = document.getElementById("noModal");
  const yesModal = document.getElementById("yesModal");

  if (event.target === noModal) {
    noModal.style.display = "none";
  }
  if (event.target === yesModal) {
    yesModal.style.display = "none";
  }
};
