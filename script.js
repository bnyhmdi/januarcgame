// Game State Management
class GameManager {
  constructor() {
    this.currentScreen = "loading"
    this.currentGame = null
    this.currentQuestion = 0
    this.score = 0
    this.questions = []
    this.userAnswers = []

    this.initializeElements()
    this.initializeParticles()
    this.startLoadingSequence()
    this.bindEvents()
  }

  initializeElements() {
    // Screen elements
    this.screens = {
      loading: document.getElementById("loadingScreen"),
      mainMenu: document.getElementById("mainMenu"),
      gameSelection: document.getElementById("gameSelection"),
      game: document.getElementById("gameScreen"),
      results: document.getElementById("resultsScreen"),
    }

    // Button elements
    this.buttons = {
      start: document.getElementById("startBtn"),
      backToMenu: document.getElementById("backToMenu"),
      backToSelection: document.getElementById("backToSelection"),
      backToSelectionFromResults: document.getElementById("backToSelectionFromResults"),
      playAgain: document.getElementById("playAgain"),
      hint: document.getElementById("hintBtn"),
    }

    // Game elements
    this.gameElements = {
      title: document.getElementById("gameTitle"),
      questionNumber: document.getElementById("questionNumber"),
      questionDisplay: document.getElementById("questionDisplay"),
      colorPreview: document.getElementById("colorPreview"),
      hintText: document.getElementById("hintText"),
      answerOptions: document.querySelectorAll(".answer-option"),
      finalScore: document.getElementById("finalScore"),
      scoreMessage: document.getElementById("scoreMessage"),
    }

    // Game option buttons
    this.gameOptions = document.querySelectorAll(".game-option")
  }

  initializeParticles() {
    this.canvas = document.getElementById("particleCanvas")
    this.ctx = this.canvas.getContext("2d")
    this.particles = []

    this.resizeCanvas()
    this.createParticles()
    this.animateParticles()

    window.addEventListener("resize", () => this.resizeCanvas())
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  createParticles() {
    const particleCount = Math.min(50, Math.floor(window.innerWidth / 20))

    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 0.5 + 0.2,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      })
    }
  }

  animateParticles() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    this.particles.forEach((particle) => {
      particle.x += particle.vx
      particle.y += particle.vy

      if (particle.y > this.canvas.height) {
        particle.y = -10
        particle.x = Math.random() * this.canvas.width
      }

      if (particle.x > this.canvas.width || particle.x < 0) {
        particle.vx *= -1
      }

      this.ctx.beginPath()
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      this.ctx.fillStyle = `rgba(139, 92, 246, ${particle.opacity})`
      this.ctx.fill()
    })

    requestAnimationFrame(() => this.animateParticles())
  }

  startLoadingSequence() {
    setTimeout(() => {
      this.switchScreen("mainMenu")
    }, 4000)
  }

  bindEvents() {
    // Navigation events
    this.buttons.start.addEventListener("click", () => this.switchScreen("gameSelection"))
    this.buttons.backToMenu.addEventListener("click", () => this.switchScreen("mainMenu"))
    this.buttons.backToSelection.addEventListener("click", () => this.switchScreen("gameSelection"))
    this.buttons.backToSelectionFromResults.addEventListener("click", () => this.switchScreen("gameSelection"))
    this.buttons.playAgain.addEventListener("click", () => this.startGame(this.currentGame))
    this.buttons.hint.addEventListener("click", () => this.showHint())

    // Game selection events
    this.gameOptions.forEach((option) => {
      option.addEventListener("click", (e) => {
        const gameType = e.currentTarget.dataset.game
        this.startGame(gameType)
      })
    })

    // Answer selection events
    this.gameElements.answerOptions.forEach((option) => {
      option.addEventListener("click", (e) => {
        this.selectAnswer(Number.parseInt(e.currentTarget.dataset.answer))
      })
    })
  }

  switchScreen(screenName) {
    // Hide current screen
    if (this.screens[this.currentScreen]) {
      this.screens[this.currentScreen].classList.remove("active")
    }

    // Show new screen
    this.currentScreen = screenName
    this.screens[screenName].classList.add("active")

    // Enable/disable body overflow based on screen
    if (screenName === "game" || screenName === "results") {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "hidden"
    }
  }

  startGame(gameType) {
    this.currentGame = gameType
    this.currentQuestion = 0
    this.score = 0
    this.userAnswers = []

    // Generate questions based on game type
    this.questions = this.generateQuestions(gameType)

    // Set game title
    const titles = {
      hex: "Tebak Warna Hex",
      logic: "Permainan Logika",
      knowledge: "Pengetahuan Umum",
    }
    this.gameElements.title.textContent = titles[gameType]

    // Switch to game screen and load first question
    this.switchScreen("game")
    this.loadQuestion()
  }

  generateQuestions(gameType) {
    switch (gameType) {
      case "hex":
        return this.generateHexQuestions()
      case "logic":
        return this.generateLogicQuestions()
      case "knowledge":
        return this.generateKnowledgeQuestions()
      default:
        return []
    }
  }

  generateHexQuestions() {
    const questions = []
    const colors = [
      { name: "Merah", hex: "#FF0000" },
      { name: "Biru", hex: "#0000FF" },
      { name: "Hijau", hex: "#00FF00" },
      { name: "Kuning", hex: "#FFFF00" },
      { name: "Ungu", hex: "#800080" },
      { name: "Orange", hex: "#FFA500" },
      { name: "Pink", hex: "#FFC0CB" },
      { name: "Coklat", hex: "#A52A2A" },
      { name: "Abu-abu", hex: "#808080" },
      { name: "Hitam", hex: "#000000" },
      { name: "Putih", hex: "#FFFFFF" },
      { name: "Cyan", hex: "#00FFFF" },
      { name: "Magenta", hex: "#FF00FF" },
      { name: "Lime", hex: "#00FF00" },
      { name: "Navy", hex: "#000080" },
      { name: "Maroon", hex: "#800000" },
      { name: "Olive", hex: "#808000" },
      { name: "Teal", hex: "#008080" },
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Gold", hex: "#FFD700" },
    ]

    for (let i = 0; i < 20; i++) {
      const correctColor = colors[Math.floor(Math.random() * colors.length)]
      const wrongColors = colors
        .filter((c) => c.hex !== correctColor.hex)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)

      const allOptions = [correctColor, ...wrongColors].sort(() => Math.random() - 0.5)
      const correctIndex = allOptions.findIndex((c) => c.hex === correctColor.hex)

      questions.push({
        type: "hex",
        question: `Apa kode hex untuk warna ini?`,
        color: correctColor.hex,
        options: allOptions.map((c) => c.hex),
        correct: correctIndex,
        hint: `Warna ini sering dikaitkan dengan ${correctColor.name.toLowerCase()}`,
      })
    }

    return questions
  }

  generateLogicQuestions() {
    const logicQuestions = [
      {
        question: "Jika semua kucing adalah hewan, dan Fluffy adalah kucing, maka...",
        options: ["Fluffy adalah hewan", "Fluffy bukan hewan", "Fluffy adalah anjing", "Tidak dapat ditentukan"],
        correct: 0,
        hint: "Gunakan logika silogisme sederhana",
      },
      {
        question: "Angka selanjutnya dalam deret 2, 4, 8, 16, ... adalah?",
        options: ["24", "32", "20", "18"],
        correct: 1,
        hint: "Perhatikan pola perkalian",
      },
      {
        question: "Jika hari ini Senin, maka 100 hari lagi adalah hari?",
        options: ["Selasa", "Rabu", "Kamis", "Jumat"],
        correct: 0,
        hint: "100 dibagi 7 sisanya berapa?",
      },
      {
        question: "Manakah yang tidak termasuk dalam kelompok: Apel, Jeruk, Wortel, Pisang?",
        options: ["Apel", "Jeruk", "Wortel", "Pisang"],
        correct: 2,
        hint: "Pikirkan kategori makanan",
      },
      {
        question: "Jika A > B dan B > C, maka...",
        options: ["A < C", "A = C", "A > C", "Tidak dapat ditentukan"],
        correct: 2,
        hint: "Sifat transitif dalam matematika",
      },
      {
        question:
          "Berapa banyak segitiga dalam gambar yang terdiri dari 4 segitiga kecil yang membentuk segitiga besar?",
        options: ["4", "5", "6", "7"],
        correct: 1,
        hint: "Hitung segitiga kecil dan yang terbentuk dari gabungan",
      },
      {
        question:
          "Jika semua burung bisa terbang, dan penguin adalah burung, tetapi penguin tidak bisa terbang, maka...",
        options: ["Premis pertama salah", "Penguin bukan burung", "Penguin bisa terbang", "Semua benar"],
        correct: 0,
        hint: "Ada kontradiksi dalam premis",
      },
      {
        question: "Angka yang hilang: 1, 1, 2, 3, 5, 8, ?",
        options: ["11", "13", "15", "10"],
        correct: 1,
        hint: "Deret Fibonacci",
      },
      {
        question: "Jika 5 mesin dapat membuat 5 produk dalam 5 menit, berapa lama 100 mesin membuat 100 produk?",
        options: ["100 menit", "20 menit", "5 menit", "1 menit"],
        correct: 2,
        hint: "Perhatikan rasio mesin dan waktu",
      },
      {
        question: "Manakah yang berbeda: 16, 25, 36, 48, 64?",
        options: ["16", "25", "48", "64"],
        correct: 2,
        hint: "Cari pola bilangan kuadrat",
      },
      {
        question: "Jika KODE = 4, PROGRAM = 7, maka KOMPUTER = ?",
        options: ["8", "9", "10", "7"],
        correct: 0,
        hint: "Hitung jumlah huruf",
      },
      {
        question:
          "Dalam sebuah keluarga, ayah berusia 3 kali usia anak. 15 tahun lagi, ayah berusia 2 kali usia anak. Berapa usia anak sekarang?",
        options: ["10 tahun", "15 tahun", "20 tahun", "5 tahun"],
        correct: 1,
        hint: "Buat persamaan matematika",
      },
      {
        question: "Jika semua X adalah Y, dan beberapa Y adalah Z, maka...",
        options: ["Semua X adalah Z", "Beberapa X mungkin Z", "Tidak ada X yang Z", "Semua Z adalah X"],
        correct: 1,
        hint: "Logika proposisi",
      },
      {
        question: "Angka selanjutnya: 100, 50, 25, 12.5, ?",
        options: ["6.25", "6", "5", "7.5"],
        correct: 0,
        hint: "Dibagi dua setiap langkah",
      },
      {
        question: "Jika hari ini Rabu, maka kemarin lusa adalah hari?",
        options: ["Senin", "Selasa", "Kamis", "Minggu"],
        correct: 0,
        hint: "Kemarin lusa = 2 hari yang lalu",
      },
      {
        question: "Berapa banyak huruf dalam kata 'LOGIKA'?",
        options: ["5", "6", "7", "8"],
        correct: 1,
        hint: "Hitung satu per satu",
      },
      {
        question: "Jika A = 1, B = 2, C = 3, maka CAB = ?",
        options: ["312", "321", "123", "132"],
        correct: 0,
        hint: "C=3, A=1, B=2",
      },
      {
        question: "Manakah yang tidak logis: Semua manusia bernafas, Saya manusia, Saya bernafas, Saya tidak bernafas?",
        options: ["Semua manusia bernafas", "Saya manusia", "Saya bernafas", "Saya tidak bernafas"],
        correct: 3,
        hint: "Cari pernyataan yang kontradiktif",
      },
      {
        question: "Jika 2 + 2 = 4, dan 4 + 4 = 8, maka 8 + 8 = ?",
        options: ["12", "14", "16", "18"],
        correct: 2,
        hint: "Pola penjumlahan sederhana",
      },
      {
        question: "Dalam urutan: Pertama, Kedua, Ketiga, ..., apa yang ke-10?",
        options: ["Kesepuluh", "Kesembilan", "Kesebelas", "Kedelapan"],
        correct: 0,
        hint: "Urutan bilangan ordinal",
      },
    ]

    return logicQuestions.sort(() => Math.random() - 0.5).slice(0, 20)
  }

  generateKnowledgeQuestions() {
    const knowledgeQuestions = [
      {
        question: "Siapa presiden pertama Indonesia?",
        options: ["Soekarno", "Soeharto", "Habibie", "Megawati"],
        correct: 0,
        hint: "Proklamator kemerdekaan Indonesia",
      },
      {
        question: "Ibu kota Australia adalah?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correct: 2,
        hint: "Bukan kota terbesar di Australia",
      },
      {
        question: "Planet terdekat dengan Matahari adalah?",
        options: ["Venus", "Mars", "Merkurius", "Bumi"],
        correct: 2,
        hint: "Planet terkecil di tata surya",
      },
      {
        question: "Berapa jumlah benua di dunia?",
        options: ["5", "6", "7", "8"],
        correct: 2,
        hint: "Asia, Afrika, Amerika Utara, Amerika Selatan, Antartika, Eropa, Australia",
      },
      {
        question: "Siapa penemu lampu pijar?",
        options: ["Thomas Edison", "Nikola Tesla", "Alexander Bell", "Albert Einstein"],
        correct: 0,
        hint: "Penemu Amerika yang terkenal",
      },
      {
        question: "Bahasa resmi Brasil adalah?",
        options: ["Spanyol", "Portugis", "Inggris", "Prancis"],
        correct: 1,
        hint: "Bukan bahasa yang sama dengan negara Amerika Latin lainnya",
      },
      {
        question: "Gunung tertinggi di dunia adalah?",
        options: ["K2", "Everest", "Kilimanjaro", "Denali"],
        correct: 1,
        hint: "Terletak di perbatasan Nepal dan Tibet",
      },
      {
        question: "Organ terbesar dalam tubuh manusia adalah?",
        options: ["Hati", "Paru-paru", "Kulit", "Jantung"],
        correct: 2,
        hint: "Melindungi tubuh dari luar",
      },
      {
        question: "Siapa yang menulis novel 'Laskar Pelangi'?",
        options: ["Pramoedya Ananta Toer", "Andrea Hirata", "Habiburrahman El Shirazy", "Dee Lestari"],
        correct: 1,
        hint: "Penulis asal Belitung",
      },
      {
        question: "Mata uang Jepang adalah?",
        options: ["Won", "Yuan", "Yen", "Ringgit"],
        correct: 2,
        hint: "Simbol: ¥",
      },
      {
        question: "Berapa lama Bumi mengelilingi Matahari?",
        options: ["365 hari", "366 hari", "364 hari", "360 hari"],
        correct: 0,
        hint: "Satu tahun kalender",
      },
      {
        question: "Siapa komposer musik 'Für Elise'?",
        options: ["Mozart", "Beethoven", "Bach", "Chopin"],
        correct: 1,
        hint: "Komposer Jerman yang tuli",
      },
      {
        question: "Negara dengan populasi terbesar di dunia adalah?",
        options: ["India", "China", "Amerika Serikat", "Indonesia"],
        correct: 1,
        hint: "Negara dengan tembok besar yang terkenal",
      },
      {
        question: "Rumus kimia air adalah?",
        options: ["H2O", "CO2", "NaCl", "O2"],
        correct: 0,
        hint: "Dua atom hidrogen, satu atom oksigen",
      },
      {
        question: "Siapa pelukis 'Mona Lisa'?",
        options: ["Picasso", "Van Gogh", "Leonardo da Vinci", "Michelangelo"],
        correct: 2,
        hint: "Seniman Renaissance Italia",
      },
      {
        question: "Berapa jumlah pemain dalam satu tim sepak bola?",
        options: ["10", "11", "12", "9"],
        correct: 1,
        hint: "Termasuk penjaga gawang",
      },
      {
        question: "Apa nama satelit alami Bumi?",
        options: ["Mars", "Venus", "Bulan", "Merkurius"],
        correct: 2,
        hint: "Terlihat di malam hari",
      },
      {
        question: "Siapa penemu telepon?",
        options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"],
        correct: 1,
        hint: "Penemu asal Skotlandia",
      },
      {
        question: "Berapa jumlah warna dalam pelangi?",
        options: ["6", "7", "8", "5"],
        correct: 1,
        hint: "Merah, jingga, kuning, hijau, biru, nila, ungu",
      },
      {
        question: "Apa nama laut yang memisahkan Eropa dan Afrika?",
        options: ["Laut Hitam", "Laut Mediterania", "Laut Merah", "Laut Baltik"],
        correct: 1,
        hint: "Laut di tengah daratan",
      },
    ]

    return knowledgeQuestions.sort(() => Math.random() - 0.5).slice(0, 20)
  }

  loadQuestion() {
    const question = this.questions[this.currentQuestion]

    // Update question number
    this.gameElements.questionNumber.textContent = this.currentQuestion + 1

    // Update question text
    this.gameElements.questionDisplay.textContent = question.question

    // Handle color preview for hex questions
    if (question.type === "hex") {
      this.gameElements.colorPreview.style.backgroundColor = question.color
      this.gameElements.colorPreview.classList.remove("hidden")
    } else {
      this.gameElements.colorPreview.classList.add("hidden")
    }

    // Update answer options
    this.gameElements.answerOptions.forEach((option, index) => {
      option.textContent = question.options[index]
      option.className = "answer-option" // Reset classes
      option.disabled = false
    })

    // Hide hint initially
    this.gameElements.hintText.classList.add("hidden")
    this.buttons.hint.style.display = "block"
  }

  showHint() {
    const question = this.questions[this.currentQuestion]
    this.gameElements.hintText.textContent = question.hint
    this.gameElements.hintText.classList.remove("hidden")
    this.buttons.hint.style.display = "none"
  }

  selectAnswer(answerIndex) {
    const question = this.questions[this.currentQuestion]
    const isCorrect = answerIndex === question.correct

    // Disable all options
    this.gameElements.answerOptions.forEach((option) => {
      option.disabled = true
    })

    // Show correct/incorrect styling
    this.gameElements.answerOptions[answerIndex].classList.add(isCorrect ? "correct" : "incorrect")
    if (!isCorrect) {
      this.gameElements.answerOptions[question.correct].classList.add("correct")
    }

    // Update score
    if (isCorrect) {
      this.score++
    }

    // Store answer
    this.userAnswers.push({
      question: this.currentQuestion,
      selected: answerIndex,
      correct: question.correct,
      isCorrect: isCorrect,
    })

    // Move to next question after delay
    setTimeout(() => {
      this.currentQuestion++
      if (this.currentQuestion < this.questions.length) {
        this.loadQuestion()
      } else {
        this.showResults()
      }
    }, 2000)
  }

  showResults() {
    // Calculate percentage
    const percentage = Math.round((this.score / this.questions.length) * 100)

    // Update score display
    this.gameElements.finalScore.textContent = this.score

    // Update score message
    let message = ""
    if (percentage >= 90) {
      message = "Luar biasa! Anda sangat pintar! 🌟"
    } else if (percentage >= 80) {
      message = "Hebat! Hasil yang sangat baik! 👏"
    } else if (percentage >= 70) {
      message = "Bagus! Anda cukup pintar! 👍"
    } else if (percentage >= 60) {
      message = "Tidak buruk, masih bisa diperbaiki! 💪"
    } else {
      message = "Jangan menyerah, coba lagi! 🔥"
    }

    this.gameElements.scoreMessage.textContent = message

    // Switch to results screen
    this.switchScreen("results")
  }
}

// Initialize game when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new GameManager()
})
