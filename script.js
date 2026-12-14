const topics = {
  fungsi: {
    title: "Persamaan & Fungsi",
    description: "Persamaan adalah kalimat matematika yang menyatakan dua hal bernilai sama. Fungsi menghubungkan setiap nilai masukan (x) dengan satu nilai keluaran (y).",
    example: "Jika f(x) = 2x + 3, berapa nilai f(4)?",
    explanation: "Masukkan x = 4: f(4) = 2(4) + 3 = 11. Jadi, nilai f(4) adalah 11."
  },
  perbandingan: {
    title: "Perbandingan",
    description: "Perbandingan digunakan untuk melihat hubungan antara dua besaran. Perbandingan senilai berubah searah, sedangkan perbandingan berbalik nilai berubah dengan arah berlawanan.",
    example: "Perbandingan 2 : 3 memiliki jumlah bagian berapa?",
    explanation: "Jumlahkan kedua angka: 2 + 3 = 5 bagian. Perbandingan dapat disederhanakan dengan membagi kedua bilangan oleh faktor yang sama."
  },
  statistika: {
    title: "Statistika Dasar",
    description: "Statistika membantu kita mengumpulkan, menyajikan, dan membaca data. Tiga ukuran pemusatan data yang sering digunakan adalah mean, median, dan modus.",
    example: "Data: 4, 5, 5, 6, 10. Berapa mediannya?",
    explanation: "Median adalah nilai tengah setelah data diurutkan. Nilai yang berada tepat di tengah adalah 5."
  }
};

const panel = document.getElementById("topicPanel");
document.querySelectorAll("[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    const topic = topics[button.dataset.topic];
    document.getElementById("topicTitle").textContent = topic.title;
    document.getElementById("topicDescription").textContent = topic.description;
    document.getElementById("topicExample").textContent = topic.example;
    document.getElementById("topicExplanation").textContent = topic.explanation;
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
document.getElementById("panelClose").addEventListener("click", () => panel.hidden = true);

const questions = [
  { q: "Berapakah hasil dari 5 + 7 × 2?", a: ["24", "19", "17", "14"], correct: 1 },
  { q: "Jika x + 8 = 15, maka nilai x adalah ...", a: ["5", "6", "7", "8"], correct: 2 },
  { q: "Rata-rata dari 4, 6, dan 8 adalah ...", a: ["5", "6", "7", "8"], correct: 1 },
  { q: "Bentuk sederhana dari perbandingan 6 : 9 adalah ...", a: ["2 : 3", "3 : 2", "1 : 3", "6 : 3"], correct: 0 },
  { q: "Nilai f(2) jika f(x) = 3x + 1 adalah ...", a: ["5", "6", "7", "8"], correct: 2 }
];
let current = 0, score = 0, selected = null;
const answerList = document.getElementById("answerList");
const nextButton = document.getElementById("nextQuestion");

function renderQuestion() {
  selected = null;
  const item = questions[current];
  document.getElementById("questionCount").textContent = `SOAL ${String(current + 1).padStart(2,"0")} / 05`;
  document.getElementById("progressBar").style.width = `${((current + 1) / questions.length) * 100}%`;
  document.getElementById("questionText").textContent = item.q;
  answerList.innerHTML = "";
  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = `${String.fromCharCode(65 + index)}.  ${answer}`;
    button.addEventListener("click", () => {
      selected = index;
      answerList.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      nextButton.disabled = false;
    });
    answerList.appendChild(button);
  });
  nextButton.disabled = true;
  nextButton.innerHTML = current === questions.length - 1 ? 'Lihat hasil <span>→</span>' : 'Jawaban berikutnya <span>→</span>';
}
nextButton.addEventListener("click", () => {
  if (selected === null) return;
  if (selected === questions[current].correct) score++;
  current++;
  if (current < questions.length) renderQuestion();
  else {
    document.getElementById("quizContent").hidden = true;
    document.getElementById("quizResult").hidden = false;
    document.getElementById("resultScore").textContent = `Nilaimu ${score * 20} / 100`;
    document.getElementById("resultMessage").textContent = score >= 4 ? "Bagus! Kamu sudah memahami sebagian besar soal. Pertahankan dan terus berlatih." : "Terus semangat belajar. Coba baca kembali ringkasan materi, lalu ulangi quiz ini.";
    document.getElementById("progressBar").style.width = "100%";
  }
});
document.getElementById("restartQuiz").addEventListener("click", () => {
  current = 0; score = 0;
  document.getElementById("quizContent").hidden = false;
  document.getElementById("quizResult").hidden = true;
  renderQuestion();
});
renderQuestion();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
