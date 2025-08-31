function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.animationDuration = 3 + Math.random() * 2 + "s"; // 3-5s
  heart.style.opacity = Math.random();
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000); // remove after animation
}

// Create multiple hearts continuously
setInterval(createHeart, 300);
