const playlist = [
  {
    title: "letterfromthemoontothesun",
    series: "Reverse 4 you",
    file: "musicas/1.mp3",
    producer: "Netflix",
    releaseDate: "2023",
    streamingPlatform: "Netflix",
    singer: "Naynae Bradley"
  },
  {
    title: "You Are the One",
    series: "Blank the Series",
    file: "musicas/2.mp3",
    producer: "Ninestudios",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Faye Peraya"
  },
  {
    title: "I'm Yours",
    series: "Affair",
    file: "musicas/3.mp3",
    producer: "Change",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Lookmhee Punyapat & Sonya Saranphat"
  },
  {
    title: "Kissin' Out of Dream",
    series: "Us the Series",
    file: "musicas/4.mp3",
    producer: "YouTube",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Emi Thason & Bonnie Pattraphus"
  },
  {
    title: "Moonlight",
    series: "Only You",
    file: "musicas/5.mp3",
    producer: "Netflix",
    releaseDate: "2025",
    streamingPlatform: "Netflix",
    singer: "Lingling Kwong"
  },
  {
    title: "Secret Deal",
    series: "Harmony Secret",
    file: "musicas/6.mp3",
    producer: "iQIYI",
    releaseDate: "2025",
    streamingPlatform: "iQIYI",
    singer: "Lookmhee Punyapat & Sonya Saranphat"
  },
  {
    title: "Opening Song",
    series: "Us the Series",
    file: "musicas/7.mp3",
    producer: "YouTube",
    releaseDate: "2025",
    streamingPlatform: "YouTube",
    singer: "GMMTV"
  },
  {
    title: "Because of You",
    series: "GAP the Series",
    file: "musicas/8.mp3",
    producer: "YouTube",
    releaseDate: "2022",
    streamingPlatform: "YouTube",
    singer: "Pinpin"
  },
  {
    title: "Yard Petch",
    series: "The Loyal Pin",
    file: "musicas/9.mp3",
    producer: "YouTube",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Gam Wichayanee"
  },
  {
    title: "You Get Lucky",
    series: "Love Senior",
    file: "musicas/10.mp3",
    producer: "YouTube",
    releaseDate: "2023",
    streamingPlatform: "YouTube",
    singer: "Cosmo"
  },
  {
    title: "Perfect",
    series: "Mate the Series",
    file: "musicas/11.mp3",
    producer: "YouTube",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Poppy Puyfai"
  },
  {
    title: "Tilt",
    series: "23.5",
    file: "musicas/12.mp3",
    producer: "Netflix",
    releaseDate: "2024",
    streamingPlatform: "Netflix",
    singer: "Milk Pansa & Love Pattramte"
  },
  {
    title: "อย่าเล่นกับระบบ",
    series: "The Secret of Us",
    file: "musicas/13.mp3",
    producer: "Netflix",
    releaseDate: "2024",
    streamingPlatform: "Netflix",
    singer: "Lingling & Orm Metavee"
  },
  {
    title: "See You in My Dream",
    series: "My Marvellous Dream is You",
    file: "musicas/14.mp3",
    producer: "YouTube",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Fay Kunyaphat & May Yada"
  },
  {
    title: "Linger",
    series: "Pluto the Series",
    file: "musicas/15.mp3",
    producer: "YouTube",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Film Rachanun"
  },
  {
    title: "Once We've Met",
    series: "Reverse With Me",
    file: "musicas/16.mp3",
    producer: "iQIYI",
    releaseDate: "2024",
    streamingPlatform: "iQIYI",
    singer: "Nate Nattaman"
  },
  {
    title: "A Leap of Faith",
    series: "Petrichor",
    file: "musicas/17.mp3",
    producer: "iQIYI",
    releaseDate: "2024",
    streamingPlatform: "iQIYI",
    singer: "Engfa Waraha & Charlotte Austin"
  },
  {
    title: "My Girlfriend",
    series: "Unlock Your Love",
    file: "musicas/18.mp3",
    producer: "YouTube",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "B.Mine & Near Inthira"
  },
  {
    title: "My Only Champion",
    series: "Whale Store XOXO",
    file: "musicas/19.mp3",
    producer: "YouTube",
    releaseDate: "2025",
    streamingPlatform: "YouTube",
    singer: "Milk Pansa & Love Patteanite"
  },
  {
    title: "Eu Passei Shampoo",
    series: "GAP the Series",
    file: "musicas/20.mp3",
    producer: "YouTube",
    releaseDate: "2022",
    streamingPlatform: "YouTube",
    singer: "Freen Sarocha & Becky Armstrong"
  },
  {
    title: "A Princess' Tale",
    series: "Pluto the Series",
    file: "musicas/21.mp3",
    producer: "YouTube",
    releaseDate: "2024",
    streamingPlatform: "YouTube",
    singer: "Namtan Tipnaree & Film Rachanun"
  },
  {
    title: "Only You Know",
    series: "Harmony Secret",
    file: "musicas/22.mp3",
    producer: "iQIYI",
    releaseDate: "2025",
    streamingPlatform: "iQIYI",
    singer: "Sonya Saranphat & Lookmhee Punyapat"
  }
];


let currentIndex = 0;
let guesses = 0;
const maxGuesses = 5;
let currentTime = 1;
let audio = new Audio();
let gameOver = false;

// DOM elements
const playBtn = document.getElementById("playBtn");
const guessInput = document.getElementById("guessInput");
const submitGuess = document.getElementById("submitGuess");
const guessList = document.getElementById("guessList");
const answerReveal = document.getElementById("answerReveal");
const correctAnswer = document.getElementById("correctAnswer");
const skipBtn = document.getElementById("skipBtn");
const avisoModal = document.getElementById("avisoModal");
const finalScreen = document.getElementById("finalScreen");
const finalMusic = document.getElementById("finalMusic");

// Normalizar texto para comparação
function normalizeString(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

// Carrega a música atual
function loadSong(index) {
  const song = playlist[index];
  audio.src = song.file;
  guesses = 0;
  gameOver = false;
  currentTime = 1;

  guessList.innerHTML = "";
  answerReveal.classList.add("hidden");
  answerReveal.classList.remove("correct", "error");
  correctAnswer.innerHTML = "";

  guessInput.value = "";
  submitGuess.disabled = false;
  guessInput.disabled = false;

  playBtn.disabled = false;
  skipBtn.disabled = false;

  console.log(`Carregando a música: ${song.file}`);
}

// Processa o palpite
function processGuess() {
  const guess = guessInput.value.trim();
  if (!guess || gameOver) return;

  const song = playlist[currentIndex];
  const guessItem = document.createElement("div");
  guessItem.classList.add("guess-item");

  const guessNormalized = normalizeString(guess);
  const seriesNormalized = normalizeString(song.series);

  guessItem.textContent = guess;
  guessList.appendChild(guessItem);
  guessList.classList.remove("hidden");

  if (guessNormalized === seriesNormalized) {
    guessItem.classList.add("correct");
    gameOver = true;
    showAnswer(song, true);
  } else {
    guessItem.classList.add("incorrect");
    guesses++;

    if (guesses >= maxGuesses) {
      gameOver = true;
      showAnswer(song, false);
    } else {
      currentTime++;
      console.log(`Erro! Tempo acumulado: ${currentTime} segundos.`);
    }
  }

  guessInput.value = "";
  submitGuess.disabled = true;
}

// Mostra a resposta correta/incorreta
function showAnswer(song, isCorrect) {
  answerReveal.classList.remove("hidden");
  answerReveal.classList.toggle("correct", isCorrect);
  answerReveal.classList.toggle("error", !isCorrect);

  if (isCorrect) {
    correctAnswer.innerHTML = `
      <h2>${song.title.toUpperCase()}</h2>
      <p><strong>${song.singer}</strong></p>
      <p>
        <img src="logo/${song.streamingPlatform.toLowerCase()}_logo.png" alt="${song.streamingPlatform}" class="platform-logo" />
        <strong>${song.streamingPlatform}</strong> (${song.releaseDate})
      </p>
    `;
  } else {
    correctAnswer.innerHTML = `
      <h2>${song.series.toUpperCase()}</h2>
      <p><strong>${song.title}</strong></p>
      <p><strong>${song.singer}</strong></p>
      <p>
        <img src="logo/${song.streamingPlatform.toLowerCase()}_logo.png" alt="${song.streamingPlatform}" class="platform-logo" />
        <strong>${song.streamingPlatform}</strong> (${song.releaseDate})
      </p>
    `;
  }

  guessInput.disabled = true;
  submitGuess.disabled = true;
  skipBtn.disabled = false;

  audio.currentTime = 0;
  audio.play().catch(err => console.error("Erro ao tocar áudio:", err));
}

// Play completo ou trecho
playBtn.addEventListener("click", () => {
  if (gameOver) {
    audio.currentTime = 0;
    audio.play();
    console.log("Tocando música completa");
  } else {
    playSnippet();
  }
});

// Toca trecho da música com base no tempo acumulado
function playSnippet() {
  audio.currentTime = 0;
  const duration = currentTime;
  console.log(`Tocando trecho de ${duration} segundo(s)`);

  audio.play().catch(err => console.error("Erro ao tentar tocar o áudio:", err));

  setTimeout(() => {
    audio.pause();
  }, duration * 1000);
}

// Skip button – Avança ou finaliza o jogo
skipBtn.addEventListener("click", () => {
  guessList.innerHTML = "";  // Limpa a lista de palpites
  guessList.classList.add("hidden");  // Esconde a lista de palpites

  if (currentIndex + 1 >= playlist.length) {
    mostrarTelaFinal(); // Última música
  } else {
    currentIndex++;
    loadSong(currentIndex);
  }
});

// Submete palpite
submitGuess.addEventListener("click", processGuess);
guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !submitGuess.disabled) {
    processGuess();
  }
});
guessInput.addEventListener("input", () => {
  submitGuess.disabled = guessInput.value.trim() === "";
});

// Fecha aviso de modal
function fecharAviso() {
  avisoModal.style.display = 'none';
}

// Tela final ao fim do jogo
function mostrarTelaFinal() {
  document.querySelector(".container").style.display = "none";
  document.querySelector(".footer").style.display = "none";
  finalScreen.classList.remove("hidden");
  finalMusic.play();
}

// Inicializa o jogo
loadSong(currentIndex);
