noBtn.addEventListener("mouseover", () => {
  // Vị trí ban đầu của nút No (giữa container)
  const containerWidth = questionContainer.offsetWidth;
  const containerHeight = questionContainer.offsetHeight;
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;
  const centerX = (containerWidth - btnWidth) / 2;
  const centerY = 0; // nút No đang ở top: 0

  // Khoảng cách min/max (px)
  const minDist = 100;
  const maxDist = 250;

  // Chọn góc ngẫu nhiên
  const angle = Math.random() * 2 * Math.PI;
  // Chọn khoảng cách ngẫu nhiên trong min-max
  const dist = Math.floor(Math.random() * (maxDist - minDist + 1)) + minDist;

  // Tính vị trí mới
  const newX = centerX + Math.cos(angle) * dist;
  const newY = centerY + Math.sin(angle) * dist;

  // Giới hạn không vượt ra ngoài container
  const safeX = Math.max(0, Math.min(newX, containerWidth - btnWidth));
  const safeY = Math.max(0, Math.min(newY, containerHeight - btnHeight));

  noBtn.style.transform = `translate(${safeX}px, ${safeY}px)`;
});

yesBtn.addEventListener("click", () => {
  // Ẩn ảnh bear-love.png
  document.getElementById("bearImg").style.display = "none";
  // Hiện loader
  heartLoader.style.display = "block";
  // Ẩn nút Yes/No
  document.querySelector(".love-buttons").style.display = "none";
  // Sau 3 giây hiện kết quả
  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    // Nếu là video thì play, nếu là img thì không cần
    if (gifResult && gifResult.tagName === "VIDEO") gifResult.play();
  }, 3000);
});
