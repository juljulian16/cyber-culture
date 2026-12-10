const quiz = [
  {
    q: "Di grup ada pesan: “Kuota gratis! Sebarkan ke 10 teman.” Apa yang kamu lakukan?",
    options: ["Langsung sebarkan", "Cek dulu di situs resmi operator", "Klik tautannya untuk mencoba"],
    answer: 1,
    why: "Pesan seperti ini sering berupa hoaks atau penipuan untuk mencuri data."
  },
  {
    q: "Temanmu lupa logout di komputer lab. Apa yang kamu lakukan?",
    options: ["Logout-kan dan beri tahu dia", "Buat status iseng di akunnya", "Intip pesannya sebentar"],
    answer: 0,
    why: "Mengakses akun orang tanpa izin melanggar privasi, walau hanya iseng."
  },
  {
    q: "Kamu punya foto temanmu yang agak memalukan. Mau diapakan?",
    options: ["Unggah tanpa menandai dia", "Unggah, hapus kalau dia marah", "Minta izin dulu"],
    answer: 2,
    why: "Dia berhak menentukan foto dirinya yang tampil di internet."
  },
  {
    q: "Tugasmu butuh gambar dari internet. Bagaimana caranya?",
    options: ["Hapus watermark-nya", "Cek lisensi dan cantumkan sumber", "Akui sebagai buatan sendiri"],
    answer: 1,
    why: "Setiap karya punya pembuat yang perlu dihargai."
  }
];

const $ = (id) => document.getElementById(id);
let index = 0;
let score = 0;

function showQuestion() {
  const item = quiz[index];
  $("progress").textContent = `Skenario ${index + 1} dari ${quiz.length}`;
  $("question").textContent = item.q;
  $("feedback").textContent = "";
  $("next").hidden = true;
  $("options").innerHTML = "";

  item.options.forEach((text, i) => {
    const button = document.createElement("button");
    button.textContent = text;
    button.onclick = () => choose(i);
    $("options").appendChild(button);
  });
}

function choose(selected) {
  const item = quiz[index];
  const buttons = [...$("options").children];
  buttons.forEach((button) => (button.disabled = true));
  buttons[item.answer].classList.add("correct");

  const isRight = selected === item.answer;
  if (isRight) score++;
  else buttons[selected].classList.add("wrong");

  $("feedback").textContent = (isRight ? "Tepat. " : "Kurang tepat. ") + item.why;
  $("next").textContent = index < quiz.length - 1 ? "Skenario berikutnya" : "Lihat hasil";
  $("next").hidden = false;
}

function showResult() {
  $("progress").textContent = "Hasil";
  $("question").textContent = `Skormu ${score} dari ${quiz.length}`;
  $("options").innerHTML = "";
  $("feedback").textContent = score === quiz.length
    ? "Hebat, pilihanmu sudah beretika."
    : "Baca prinsip di bawah, lalu coba sekali lagi.";
  $("next").textContent = "Ulangi kuis";
}

$("next").onclick = () => {
  if (index === quiz.length) {
    index = 0;
    score = 0;
    showQuestion();
    return;
  }
  index++;
  if (index < quiz.length) showQuestion();
  else showResult();
};

showQuestion();