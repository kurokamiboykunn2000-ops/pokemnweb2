let count = 0;
document.getElementById("likeBtn").onclick = () => {
  document.getElementById("likeCount").textContent = ++count;
};