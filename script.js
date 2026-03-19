const btn = document.getElementById("playBtn");

btn.addEventListener("click", () => {
  const sound = new Audio("La-pucelle-d_Orléans.mp3");
  sound.play();
});
