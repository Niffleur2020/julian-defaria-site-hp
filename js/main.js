const quiz = document.querySelector("#quiz-form");

quiz.addEventListener("submit", event => {
  event.preventDefault();
  const score = [...new FormData(quiz).values()].reduce((total, answer) => total + Number(answer), 0);
  document.querySelector("#result").textContent = `${score}/3 — ${score === 3 ? "Un vrai sorcier !" : "Bien joué ! Relis tes classiques et retente ta chance."}`;
});
