// Flashcard Generator and Viewer for StudyCards
class FlashcardGenerator {
  constructor() {
    this.currentCardIndex = 0
    this.isFlipped = false
    this.flashcards = []
    this.filteredCards = []
    this.currentCategory = "all"
    this.studyMode = "review"
    this.studyStats = {
      correct: 0,
      incorrect: 0,
      skipped: 0,
      totalStudied: 0,
    }
    this.initializeModal()
  }

  initializeModal() {
    // Create modal HTML structure
    const modalHTML = `
      <div id="flashcardModal" class="fixed inset-0 bg-black bg-opacity-50 hidden z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
          <!-- Modal Header -->
          <div class="bg-gradient-to-r from-cyan-600 to-purple-600 text-white p-6">
            <div class="flex justify-between items-center">
              <div>
                <h2 class="text-2xl font-bold font-manrope">Study Flashcards</h2>
                <p id="cardCounter" class="text-cyan-100 mt-1">Card 1 of 10</p>
              </div>
              <div class="flex items-center space-x-4">
                <div class="text-right">
                  <p class="text-sm text-cyan-100">Progress</p>
                  <div class="w-32 bg-cyan-700 rounded-full h-2 mt-1">
                    <div id="progressBar" class="bg-white h-2 rounded-full transition-all duration-300" style="width: 10%"></div>
                  </div>
                </div>
                <button id="closeModal" class="text-white hover:text-gray-200 transition-colors">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Controls Bar -->
          <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <!-- Category Filter -->
              <div class="flex items-center space-x-3">
                <label class="text-sm font-medium text-gray-700">Category:</label>
                <select id="categoryFilter" class="bg-white border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                  <option value="all">All Cards</option>
                  <option value="definitions">Definitions</option>
                  <option value="principles">Principles</option>
                  <option value="vocabulary">Vocabulary</option>
                </select>
              </div>

              <!-- Study Mode -->
              <div class="flex items-center space-x-3">
                <label class="text-sm font-medium text-gray-700">Mode:</label>
                <select id="studyMode" class="bg-white border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                  <option value="review">Review</option>
                  <option value="quiz">Quiz Mode</option>
                  <option value="shuffle">Shuffle</option>
                </select>
              </div>

              <!-- Difficulty Filter -->
              <div class="flex items-center space-x-3">
                <label class="text-sm font-medium text-gray-700">Difficulty:</label>
                <select id="difficultyFilter" class="bg-white border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                  <option value="all">All Levels</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <!-- Added advanced study mode button -->
              <div class="flex items-center">
                <button id="advancedStudyBtn" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Advanced Study
                </button>
              </div>
            </div>
          </div>

          <!-- Flashcard Display -->
          <div class="p-8 flex-1 min-h-[400px] flex items-center justify-center">
            <div id="flashcardContainer" class="w-full max-w-2xl">
              <!-- Flashcard -->
              <div id="flashcard" class="relative w-full h-80 cursor-pointer perspective-1000">
                <div id="cardInner" class="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d">
                  <!-- Front (Question) -->
                  <div id="cardFront" class="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl border-2 border-cyan-200 shadow-lg flex items-center justify-center p-6">
                    <div class="text-center">
                      <div class="mb-4">
                        <span id="cardType" class="inline-block bg-cyan-100 text-cyan-800 text-xs font-medium px-3 py-1 rounded-full">Definition</span>
                        <span id="cardDifficulty" class="inline-block bg-purple-100 text-purple-800 text-xs font-medium px-3 py-1 rounded-full ml-2">Medium</span>
                      </div>
                      <h3 class="text-lg font-semibold text-gray-800 mb-4">Question:</h3>
                      <p id="questionText" class="text-xl text-gray-900 leading-relaxed font-medium">Click to load flashcard...</p>
                      <div class="mt-6">
                        <p class="text-sm text-gray-500">Click to reveal answer</p>
                      </div>
                    </div>
                  </div>

                  <!-- Back (Answer) -->
                  <div id="cardBack" class="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 shadow-lg flex items-center justify-center p-6 rotate-y-180">
                    <div class="text-center">
                      <h3 class="text-lg font-semibold text-gray-800 mb-4">Answer:</h3>
                      <p id="answerText" class="text-xl text-gray-900 leading-relaxed">Answer will appear here...</p>
                      <div class="mt-6">
                        <p class="text-sm text-gray-500">Click to see question again</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Quiz Mode Controls -->
              <div id="quizControls" class="hidden mt-6 flex justify-center space-x-4">
                <button id="incorrectBtn" class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                  ✗ Incorrect
                </button>
                <button id="skipBtn" class="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                  → Skip
                </button>
                <button id="correctBtn" class="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                  ✓ Correct
                </button>
              </div>
            </div>
          </div>

          <!-- Navigation Controls -->
          <div class="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div class="flex justify-between items-center">
              <button id="prevCard" class="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                </svg>
                <span>Previous</span>
              </button>

              <div class="flex items-center space-x-4">
                <button id="shuffleCards" class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                  </svg>
                  Shuffle
                </button>
                <button id="resetProgress" class="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Reset
                </button>
              </div>

              <button id="nextCard" class="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                <span>Next</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>

          <!-- Study Stats -->
          <div id="studyStats" class="hidden bg-gradient-to-r from-green-50 to-blue-50 px-6 py-4 border-t border-gray-200">
            <div class="flex justify-center space-x-8 text-center">
              <div>
                <p class="text-2xl font-bold text-green-600" id="correctCount">0</p>
                <p class="text-sm text-gray-600">Correct</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-red-600" id="incorrectCount">0</p>
                <p class="text-sm text-gray-600">Incorrect</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-600" id="skippedCount">0</p>
                <p class="text-sm text-gray-600">Skipped</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-purple-600" id="accuracyRate">0%</p>
                <p class="text-sm text-gray-600">Accuracy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `

    // Add modal to body
    document.body.insertAdjacentHTML("beforeend", modalHTML)
    this.bindModalEvents()
  }

  bindModalEvents() {
    // Modal controls
    document.getElementById("closeModal").addEventListener("click", () => this.closeModal())
    document.getElementById("flashcard").addEventListener("click", () => this.flipCard())

    // Navigation
    document.getElementById("prevCard").addEventListener("click", () => this.previousCard())
    document.getElementById("nextCard").addEventListener("click", () => this.nextCard())

    // Filters and modes
    document.getElementById("categoryFilter").addEventListener("change", (e) => this.filterByCategory(e.target.value))
    document.getElementById("studyMode").addEventListener("change", (e) => this.changeStudyMode(e.target.value))
    document
      .getElementById("difficultyFilter")
      .addEventListener("change", (e) => this.filterByDifficulty(e.target.value))

    // Controls
    document.getElementById("shuffleCards").addEventListener("click", () => this.shuffleCards())
    document.getElementById("resetProgress").addEventListener("click", () => this.resetProgress())

    // Quiz mode controls
    document.getElementById("correctBtn").addEventListener("click", () => this.markCard("correct"))
    document.getElementById("incorrectBtn").addEventListener("click", () => this.markCard("incorrect"))
    document.getElementById("skipBtn").addEventListener("click", () => this.markCard("skip"))

    document.getElementById("advancedStudyBtn").addEventListener("click", () => this.openAdvancedStudy())

    // Keyboard navigation
    document.addEventListener("keydown", (e) => this.handleKeyboard(e))

    // Close modal on outside click
    document.getElementById("flashcardModal").addEventListener("click", (e) => {
      if (e.target.id === "flashcardModal") {
        this.closeModal()
      }
    })
  }

  openModal(analysisData) {
    this.flashcards = analysisData.allFlashcards || []
    this.filteredCards = [...this.flashcards]
    this.currentCardIndex = 0
    this.isFlipped = false

    if (this.flashcards.length === 0) {
      alert("No flashcards available. Please upload and analyze some content first.")
      return
    }

    document.getElementById("flashcardModal").classList.remove("hidden")
    document.body.style.overflow = "hidden"

    this.updateCategoryOptions()
    this.displayCurrentCard()
    this.updateProgress()
  }

  closeModal() {
    document.getElementById("flashcardModal").classList.add("hidden")
    document.body.style.overflow = "auto"
    this.resetProgress()
  }

  openAdvancedStudy() {
    if (!window.studyModeManager) {
      window.studyModeManager = new StudyModeManager()
    }
    window.studyModeManager.openModal(this.flashcards)
  }

  updateCategoryOptions() {
    const categories = [...new Set(this.flashcards.map((card) => card.category))].filter(Boolean)
    const categorySelect = document.getElementById("categoryFilter")

    // Clear existing options except "All Cards"
    categorySelect.innerHTML = '<option value="all">All Cards</option>'

    categories.forEach((category) => {
      const option = document.createElement("option")
      option.value = category
      option.textContent = category.charAt(0).toUpperCase() + category.slice(1)
      categorySelect.appendChild(option)
    })
  }

  displayCurrentCard() {
    if (this.filteredCards.length === 0) {
      this.showNoCardsMessage()
      return
    }

    const card = this.filteredCards[this.currentCardIndex]
    if (!card) return

    // Update card content
    document.getElementById("questionText").textContent = card.question
    document.getElementById("answerText").textContent = card.answer
    document.getElementById("cardType").textContent = card.category || card.type || "General"
    document.getElementById("cardDifficulty").textContent = card.difficulty || "Medium"

    // Update difficulty badge color
    const difficultyBadge = document.getElementById("cardDifficulty")
    difficultyBadge.className = "inline-block text-xs font-medium px-3 py-1 rounded-full ml-2"

    switch (card.difficulty) {
      case "easy":
        difficultyBadge.classList.add("bg-green-100", "text-green-800")
        break
      case "hard":
        difficultyBadge.classList.add("bg-red-100", "text-red-800")
        break
      default:
        difficultyBadge.classList.add("bg-yellow-100", "text-yellow-800")
    }

    // Reset flip state
    this.isFlipped = false
    document.getElementById("cardInner").style.transform = "rotateY(0deg)"

    this.updateProgress()
  }

  showNoCardsMessage() {
    document.getElementById("questionText").textContent = "No cards match your current filters."
    document.getElementById("answerText").textContent = "Try adjusting your category or difficulty filters."
  }

  flipCard() {
    this.isFlipped = !this.isFlipped
    const cardInner = document.getElementById("cardInner")
    cardInner.style.transform = this.isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
  }

  nextCard() {
    if (this.currentCardIndex < this.filteredCards.length - 1) {
      this.currentCardIndex++
      this.displayCurrentCard()
    }
  }

  previousCard() {
    if (this.currentCardIndex > 0) {
      this.currentCardIndex--
      this.displayCurrentCard()
    }
  }

  filterByCategory(category) {
    this.currentCategory = category
    this.applyFilters()
  }

  filterByDifficulty(difficulty) {
    this.currentDifficulty = difficulty
    this.applyFilters()
  }

  applyFilters() {
    this.filteredCards = this.flashcards.filter((card) => {
      const categoryMatch = this.currentCategory === "all" || card.category === this.currentCategory
      const difficultyMatch =
        !this.currentDifficulty || this.currentDifficulty === "all" || card.difficulty === this.currentDifficulty
      return categoryMatch && difficultyMatch
    })

    this.currentCardIndex = 0
    this.displayCurrentCard()
  }

  changeStudyMode(mode) {
    this.studyMode = mode
    const quizControls = document.getElementById("quizControls")
    const studyStats = document.getElementById("studyStats")

    if (mode === "quiz") {
      quizControls.classList.remove("hidden")
      studyStats.classList.remove("hidden")
    } else {
      quizControls.classList.add("hidden")
      studyStats.classList.add("hidden")
    }

    if (mode === "shuffle") {
      this.shuffleCards()
    }
  }

  shuffleCards() {
    for (let i = this.filteredCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[this.filteredCards[i], this.filteredCards[j]] = [this.filteredCards[j], this.filteredCards[i]]
    }
    this.currentCardIndex = 0
    this.displayCurrentCard()
  }

  markCard(result) {
    this.studyStats.totalStudied++

    switch (result) {
      case "correct":
        this.studyStats.correct++
        break
      case "incorrect":
        this.studyStats.incorrect++
        break
      case "skip":
        this.studyStats.skipped++
        break
    }

    this.updateStudyStats()
    this.nextCard()
  }

  updateStudyStats() {
    document.getElementById("correctCount").textContent = this.studyStats.correct
    document.getElementById("incorrectCount").textContent = this.studyStats.incorrect
    document.getElementById("skippedCount").textContent = this.studyStats.skipped

    const accuracy =
      this.studyStats.totalStudied > 0
        ? Math.round((this.studyStats.correct / (this.studyStats.correct + this.studyStats.incorrect)) * 100) || 0
        : 0
    document.getElementById("accuracyRate").textContent = accuracy + "%"
  }

  updateProgress() {
    const current = this.currentCardIndex + 1
    const total = this.filteredCards.length

    document.getElementById("cardCounter").textContent = `Card ${current} of ${total}`

    const progressPercent = total > 0 ? (current / total) * 100 : 0
    document.getElementById("progressBar").style.width = progressPercent + "%"

    // Update navigation button states
    document.getElementById("prevCard").disabled = this.currentCardIndex === 0
    document.getElementById("nextCard").disabled = this.currentCardIndex === total - 1
  }

  resetProgress() {
    this.studyStats = {
      correct: 0,
      incorrect: 0,
      skipped: 0,
      totalStudied: 0,
    }
    this.currentCardIndex = 0
    this.updateStudyStats()
    this.displayCurrentCard()
  }

  handleKeyboard(e) {
    if (!document.getElementById("flashcardModal").classList.contains("hidden")) {
      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault()
          this.previousCard()
          break
        case "ArrowRight":
          e.preventDefault()
          this.nextCard()
          break
        case " ":
          e.preventDefault()
          this.flipCard()
          break
        case "Escape":
          e.preventDefault()
          this.closeModal()
          break
        case "1":
          if (this.studyMode === "quiz") {
            e.preventDefault()
            this.markCard("incorrect")
          }
          break
        case "2":
          if (this.studyMode === "quiz") {
            e.preventDefault()
            this.markCard("skip")
          }
          break
        case "3":
          if (this.studyMode === "quiz") {
            e.preventDefault()
            this.markCard("correct")
          }
          break
      }
    }
  }
}

// Export for use in other modules
window.FlashcardGenerator = FlashcardGenerator
