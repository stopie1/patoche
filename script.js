document.getElementById("magicButton").addEventListener("click", function() {
  const messages = [
    "✨ Patrick t’observe... avec ses yeux bizarres.",
    "🎉 Bravo ! Tu as déclenché l’apocalypse du fun.",
    "🌈 Une pluie de tacos invisibles s’abat sur toi.",
    "🧽 Patrick dit : 'Est-ce que c’est lundi ?'",
    "🕺 Patrick danse dans ton cœur maintenant."
  ];
  const surprise = document.getElementById("surprise");
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  surprise.innerText = randomMessage;

  // Ajouter des confettis simples
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
});
