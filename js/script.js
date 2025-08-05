let questions = [
  {
    question: "Her sabah uyanınca yaparım. Hem uykum açılır hem de gözlerimi temizlerim.",
    imgA: "img/soru1a.jpeg",
    imgB: "img/soru1b.jpeg",
    correct: "A"
  },
  {
    question: "Öğünlerden önce ve sonra yaparım. Gün içinde en sık yaptığım uygulamadır.",
    imgA: "img/soru2a.jpeg",
    imgB: "img/soru2b.jpeg",
    correct: "A"
  },
  {
    question: "Tuvaletten çıkınca kişisel bakımı sağlamak için yaptığım uygulamadır.",
    imgA: "img/soru3a.jpeg",
    imgB: "img/soru3b.jpeg",
    correct: "B"
  },
  
    {
    question: "Tuvaletten çıkmadan önce yaparım. Bu uygulama sayesinde iç çamaşırımı temiz tutarım.",
    imgA: "img/soru4a.jpeg",
    imgB: "img/soru4b.jpeg",
    correct: "A"
  },
  
    {
    question: "Her sabah temiz çoraplar giyerim. Her akşam çoraplarımı çıkarınca mutlaka yaparım. ",
    imgA: "img/soru5a.jpeg",
    imgB: "img/soru5b.jpeg",
    correct: "B"
  },
  
    {
    question: "Haftada bir kez yaparım. Bu uygulama için annemden yardım alırım.",
    imgA: "img/soru6a.jpeg",
    imgB: "img/soru6b.jpeg",
    correct: "B"
  },
  
    {
    question: "Haftada iki kez yaparım. Bu uygulamadan sonra temiz kıyafetler giyerim. ",
    imgA: "img/soru7a.jpeg",
    imgB: "img/soru7b.jpg",
    correct: "A"
  },
  
    {
    question: "Saçlarımın temizliği kadar bakımlı görünmesini de önemserim. Her sabah yaparım.",
    imgA: "img/soru8a.jpeg",
    imgB: "img/soru8b.jpeg",
    correct: "A"
  },
  
    {
    question: "Hastalıklardan korunmak için temiz ve hava durumuna uygun giysiler giyerim.",
    imgA: "img/soru9a.png",
    imgB: "img/soru9b.jpg",
    correct: "B"
  },
  
  {
    question: "Her sabah vücudumu güçlendirecek hareketler yaparım. Bu hareketleri yaparken kendimi yormamaya dikkat ederim.",
    imgA: "img/soru10a.jpg",
    imgB: "img/soru10b.jpg",
    correct: "A"
  },
  
  {
    question: "Dişlerimde çürük oluşmasını engellemek isterim. Günde iki kez, ana öğünlerden sonra gereğini yaparım.",
    imgA: "img/soru11a.jpeg",
    imgB: "img/soru11b.jpg",
    correct: "A"
  },
  {
    question: "Ağız ve diş sağlığıma önem veririm. Yılda iki kez kontrolle gider, dişlerimde çürük varsa tedavisini yaptırırım.",
    imgA: "img/soru12a.jpeg",
    imgB: "img/soru12b.jpeg",
    correct: "B"
  },
  
  {
    question: "Vücudumun yeterince dinlenmesi gerektiğini bilirim. Her akşam aynı saatte ve uygun koşullarda uyurum.",
    imgA: "img/soru13a.jpeg",
    imgB: "img/soru13b.jpeg",
    correct: "B"
  },
  
  {
    question: "Beslenmeme özen gösteririm. Dengeli ve yeterli beslenmeye dikkat ederim.",
    imgA: "img/soru14a.jpg",
    imgB: "img/soru14b.jpg",
    correct: "A"
  },
  
  {
    question: "Düzenli ve sağlıklı beslenmeye özen gösteririm. Ara öğünlerde sağlıklı besinler yerim.",
    imgA: "img/soru15a.png",
    imgB: "img/soru15b.jpg",
    correct: "A"
  },
  
];

let current = 0, score = 0, correctCount = 0, timer = 0, timerInterval;
const selectedAnswers = [];  // Kullanıcının seçtiği cevapları tutacak
const userAnswers = [];      // Sonuçları detaylı gösterecek diziler

const questionText = document.getElementById("question-text");
const optionA = document.getElementById("optionA");
const optionB = document.getElementById("optionB");
const imgA = optionA.querySelector("img");
const imgB = optionB.querySelector("img");
const scoreDisplay = document.getElementById("score-display");
const questionCounter = document.getElementById("question-counter");
const timerDisplay = document.getElementById("timer");

const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const finalTime = document.getElementById("final-time");
const correctCountEl = document.getElementById("correct-count");
const totalQuestionsEl = document.getElementById("total-questions");

let correctSound = new Audio("audio/correct.mp3");
let wrongSound = new Audio("audio/wrong.mp3");

function loadQuestion() {
  const q = questions[current];
  questionText.textContent = q.question;
  imgA.src = q.imgA;
  imgB.src = q.imgB;
  questionCounter.textContent = `Soru ${current + 1} / ${questions.length}`;
  optionA.classList.remove("correct", "wrong");
  optionB.classList.remove("correct", "wrong");

  // Seçim yapıldıktan sonra butonları devre dışı bırak
  optionA.disabled = false;
  optionB.disabled = false;
}

function selectOption(option) {
  const q = questions[current];
  const correct = q.correct;
  const selectedOption = document.getElementById("option" + option);

  // Seçim yapıldıktan sonra, her iki butonu devre dışı bırakıyoruz
  optionA.disabled = true;
  optionB.disabled = true;

  // Şıklara farklı stil uygulamak
  optionA.style.pointerEvents = 'none';
  optionB.style.pointerEvents = 'none';

  // Şıkları gizlemek için yarım saniye bekle
  setTimeout(() => {
    optionA.style.display = 'none';
    optionB.style.display = 'none';
  }, 1500);  // 500ms = 0.5 saniye

  selectedAnswers.push({
    question: q,  // Soru verisini tutuyoruz
    selected: option
  });

  if (option === correct) {
    score += 10;
    correctCount++;  // Doğru sayısını artır
    selectedOption.classList.add("correct");  // Doğru cevap yeşil olacak
    correctSound.play();
    userAnswers.push({
      selectedImg: q[option === 'A' ? 'imgA' : 'imgB'],
      isCorrect: true
    });
  } else {
    selectedOption.classList.add("wrong");  // Yanlış cevap kırmızı olacak
    wrongSound.play();
    userAnswers.push({
      selectedImg: q[option === 'A' ? 'imgA' : 'imgB'],
      isCorrect: false
    });
  }

  scoreDisplay.textContent = "Skor: " + score;

  // 1.5 saniye sonra yeni soru yüklenir ve şıkları aktif hale getirir
  setTimeout(() => {
    current++;
    if (current >= questions.length) return endQuiz();
	    optionA.style.pointerEvents = 'auto';
    optionB.style.pointerEvents = 'auto';
    loadQuestion();  // Yeni soruyu yükle
    
    // Yeni soru yüklendikten sonra, şıkları tekrar tıklanabilir yapıyoruz
    optionA.disabled = false;
    optionB.disabled = false;
    


    // Şıkları tekrar görünür yapıyoruz
    optionA.style.display = 'inline-block';
    optionB.style.display = 'inline-block';
  }, 1500);
}



function endQuiz() {
  clearInterval(timerInterval);
  document.getElementById("quiz-container").style.display = "none";
  resultScreen.style.display = "block";
  
  finalScore.textContent = score;
  finalTime.textContent = timerDisplay.textContent;
  correctCountEl.textContent = correctCount;
  totalQuestionsEl.textContent = questions.length;

  // Eğer tüm soruları doğru bildiyse, "Tebrikler!" yazısını ve ganado.mp3'yi çalıyoruz
  if (correctCount === questions.length) {
    const congratulationsMessage = document.createElement("div");
    congratulationsMessage.innerHTML = `
      <h2>Tebrikler!</h2>
      <h3>Tüm soruları doğru bildiniz!</h3>
    `;
    
    // "resultScreen" kısmına, oyun sonu yazısının hemen altına ekliyoruz
    const gameOverTitle = document.querySelector('#result-screen h1');  // Oyun sonu başlığını buluyoruz
    resultScreen.insertBefore(congratulationsMessage, gameOverTitle.nextSibling); // Başlığın hemen altına ekliyoruz
    
    // ganado.mp3 müziğini çal
    const ganadoSound = new Audio("audio/ganado.mp3");
    ganadoSound.play();
  }

  // Sonuçları görsellerle gösterme kısmı
  const summary = document.createElement("div");
  selectedAnswers.forEach((item, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><strong>Soru ${index + 1}:</strong> ${item.question.question}</p>
      <div style="display:flex;gap:1rem;">
        <!-- Seçilen Görsel -->
        <div>
          <p>Seçilen:</p>
          <img src="${item.selected === 'A' ? item.question.imgA : item.question.imgB}" height="100" class="selected-img"/>
        </div>

        <!-- Doğru cevabın görseli (yeşil çerçeveyle) -->
        <div>
          <p>Doğru:</p>
          <img src="${item.question.correct === 'A' ? item.question.imgA : item.question.imgB}" height="100" class="correct-img"/>
        </div>

        <!-- Yanlış cevabın görseli (kırmızı çerçeveyle) -->
        <div>
          <p>Yanlış:</p>
          <img src="${item.selected === 'A' ? item.question.imgB : item.question.imgA}" height="100" class="wrong-img"/>
        </div>
      </div>
    `;
    summary.appendChild(div);
  });
  document.getElementById("final-details").appendChild(summary);

  // Sonuç ekranında detayları listele
  const finalDetails = document.getElementById("final-details");
  finalDetails.innerHTML = ""; // Burada daha önce eklenmiş olanları temizliyoruz

  userAnswers.forEach((ans, i) => {
    const div = document.createElement("div");
    div.className = "result-item";
    div.innerHTML = `
      <p><strong>Soru ${i+1}:</strong> ${questions[i].question}</p>
      <p>Seçtiğiniz:</p>
      <img src="${ans.selectedImg}" class="result-img ${ans.isCorrect ? 'correct-border' : 'wrong-border'}">
      
      <!-- Doğru ve Yanlış Görselleri Ekleyelim -->
      <div style="display: flex; gap: 1rem;">
        <div>
          <p>Doğru:</p>
          <img src="${questions[i].correct === 'A' ? questions[i].imgA : questions[i].imgB}" height="100" class="correct-img"/>
        </div>
        <div>
          <p>Yanlış:</p>
          <img src="${ans.selected === 'A' ? questions[i].imgB : questions[i].imgA}" height="100" class="wrong-img"/>
        </div>
      </div>
      
      <p>${ans.isCorrect ? "<span style='color:green'>Doğru</span>" : "<span style='color:red'>Yanlış</span>"}</p>
      <hr>
    `;
    finalDetails.appendChild(div);
  });
}



optionA.addEventListener("click", () => selectOption("A"));
optionB.addEventListener("click", () => selectOption("B"));



function startTimer() {
  timerInterval = setInterval(() => {
    timer++;
    let min = String(Math.floor(timer / 60)).padStart(2, "0");
    let sec = String(timer % 60).padStart(2, "0");
    timerDisplay.textContent = `${min}:${sec}`;
  }, 1000);
}



loadQuestion();
startTimer();
