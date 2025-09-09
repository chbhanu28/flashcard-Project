// Advanced Study Mode Features for StudyCards
class StudyModeManager {
  constructor() {
    this.studySessions = JSON.parse(localStorage.getItem("studySessions") || "[]")
    this.userProgress = JSON.parse(localStorage.getItem("userProgress") || "{}")
    this.studyStreak = JSON.parse(localStorage.getItem("studyStreak") || "{ count: 0, lastStudyDate: null }")
    this.spacedRepetitionData = JSON.parse(localStorage.getItem("spacedRepetition") || "{}")
    this.currentSession = null
    this.initializeModal()
  }

  initializeModal() {
    const modalHTML = `
      <div id="studyModeModal" class="fixed inset-0 bg-black bg-opacity-50 hidden z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
          <!-- Header -->
          <div class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
            <div class="flex justify-between items-center">
              <div>
                <h2 class="text-2xl font-bold font-manrope">Study Mode</h2>
                <p class="text-indigo-100 mt-1">Choose your learning approach</p>
              </div>
              <button id="closeStudyModal" class="text-white hover:text-gray-200 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
          </div>

          <!-- Study Mode Selection -->
          <div id="studyModeSelection" class="p-8">
            <div class="grid md:grid-cols-2 gap-6 mb-8">
              <!-- Quick Review -->
              <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200 hover:border-blue-300 transition-colors cursor-pointer" id="quickReviewMode">
                <div class="flex items-center mb-4">
                  <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-gray-900 font-manrope">Quick Review</h3>
                    <p class="text-sm text-gray-600">Fast-paced review session</p>
                  </div>
                </div>
                <p class="text-gray-700 text-sm">Perfect for last-minute review before exams. Quick flip through all cards.</p>
              </div>

              <!-- Spaced Repetition -->
              <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 hover:border-purple-300 transition-colors cursor-pointer" id="spacedRepetitionMode">
                <div class="flex items-center mb-4">
                  <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-gray-900 font-manrope">Spaced Repetition</h3>
                    <p class="text-sm text-gray-600">Scientifically optimized learning</p>
                  </div>
                </div>
                <p class="text-gray-700 text-sm">Uses proven algorithms to show cards at optimal intervals for long-term retention.</p>
              </div>

              <!-- Focused Study -->
              <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200 hover:border-green-300 transition-colors cursor-pointer" id="focusedStudyMode">
                <div class="flex items-center mb-4">
                  <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-gray-900 font-manrope">Focused Study</h3>
                    <p class="text-sm text-gray-600">Target specific topics</p>
                  </div>
                </div>
                <p class="text-gray-700 text-sm">Focus on cards you've marked as difficult or specific categories you want to master.</p>
              </div>

              <!-- Timed Challenge -->
              <div class="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-200 hover:border-orange-300 transition-colors cursor-pointer" id="timedChallengeMode">
                <div class="flex items-center mb-4">
                  <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-gray-900 font-manrope">Timed Challenge</h3>
                    <p class="text-sm text-gray-600">Race against the clock</p>
                  </div>
                </div>
                <p class="text-gray-700 text-sm">Test your knowledge under time pressure. Great for exam preparation.</p>
              </div>
            </div>

            <!-- Study Goals -->
            <div class="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-4 font-manrope">Set Study Goal</h3>
              <div class="grid md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Cards to Study</label>
                  <select id="cardGoal" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="10">10 cards</option>
                    <option value="25" selected>25 cards</option>
                    <option value="50">50 cards</option>
                    <option value="all">All cards</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Time Limit</label>
                  <select id="timeGoal" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="0">No limit</option>
                    <option value="5">5 minutes</option>
                    <option value="10">10 minutes</option>
                    <option value="15" selected>15 minutes</option>
                    <option value="30">30 minutes</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                  <select id="difficultyGoal" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="all">All levels</option>
                    <option value="easy">Easy only</option>
                    <option value="medium">Medium only</option>
                    <option value="hard">Hard only</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Study Stats -->
            <div class="grid md:grid-cols-4 gap-4">
              <div class="bg-white rounded-lg p-4 border border-gray-200">
                <div class="text-2xl font-bold text-indigo-600" id="studyStreak">${this.studyStreak.count}</div>
                <div class="text-sm text-gray-600">Day Streak</div>
              </div>
              <div class="bg-white rounded-lg p-4 border border-gray-200">
                <div class="text-2xl font-bold text-green-600" id="totalStudied">${this.getTotalCardsStudied()}</div>
                <div class="text-sm text-gray-600">Cards Studied</div>
              </div>
              <div class="bg-white rounded-lg p-4 border border-gray-200">
                <div class="text-2xl font-bold text-purple-600" id="averageAccuracy">${this.getAverageAccuracy()}%</div>
                <div class="text-sm text-gray-600">Accuracy</div>
              </div>
              <div class="bg-white rounded-lg p-4 border border-gray-200">
                <div class="text-2xl font-bold text-orange-600" id="totalSessions">${this.studySessions.length}</div>
                <div class="text-sm text-gray-600">Sessions</div>
              </div>
            </div>
          </div>

          <!-- Active Study Session -->
          <div id="activeStudySession" class="hidden">
            <!-- Session Header -->
            <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div class="flex justify-between items-center">
                <div>
                  <h3 id="sessionTitle" class="text-lg font-semibold text-gray-900 font-manrope">Study Session</h3>
                  <p id="sessionProgress" class="text-sm text-gray-600">Card 1 of 25</p>
                </div>
                <div class="flex items-center space-x-4">
                  <div id="sessionTimer" class="text-lg font-mono text-gray-700">15:00</div>
                  <button id="pauseSession" class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors">
                    Pause
                  </button>
                  <button id="endSession" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors">
                    End
                  </button>
                </div>
              </div>
              
              <!-- Progress Bar -->
              <div class="mt-3">
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div id="sessionProgressBar" class="bg-indigo-600 h-2 rounded-full transition-all duration-300" style="width: 4%"></div>
                </div>
              </div>
            </div>

            <!-- Study Card Area -->
            <div class="p-8 flex-1 min-h-[400px] flex items-center justify-center">
              <div id="studyCardContainer" class="w-full max-w-2xl">
                <!-- Study Card will be inserted here -->
              </div>
            </div>

            <!-- Study Controls -->
            <div class="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <div class="flex justify-between items-center">
                <div class="flex space-x-3">
                  <button id="markEasy" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Easy
                  </button>
                  <button id="markMedium" class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Medium
                  </button>
                  <button id="markHard" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Hard
                  </button>
                </div>
                
                <div class="flex space-x-3">
                  <button id="skipCard" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Skip
                  </button>
                  <button id="nextStudyCard" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Next Card
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Session Complete -->
          <div id="sessionComplete" class="hidden p-8 text-center">
            <div class="mb-6">
              <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2 font-manrope">Session Complete!</h3>
              <p class="text-gray-600">Great job on completing your study session.</p>
            </div>

            <!-- Session Results -->
            <div class="grid md:grid-cols-4 gap-4 mb-6">
              <div class="bg-green-50 rounded-lg p-4">
                <div class="text-2xl font-bold text-green-600" id="sessionCorrect">0</div>
                <div class="text-sm text-gray-600">Correct</div>
              </div>
              <div class="bg-red-50 rounded-lg p-4">
                <div class="text-2xl font-bold text-red-600" id="sessionIncorrect">0</div>
                <div class="text-sm text-gray-600">Incorrect</div>
              </div>
              <div class="bg-yellow-50 rounded-lg p-4">
                <div class="text-2xl font-bold text-yellow-600" id="sessionSkipped">0</div>
                <div class="text-sm text-gray-600">Skipped</div>
              </div>
              <div class="bg-blue-50 rounded-lg p-4">
                <div class="text-2xl font-bold text-blue-600" id="sessionAccuracy">0%</div>
                <div class="text-sm text-gray-600">Accuracy</div>
              </div>
            </div>

            <div class="flex justify-center space-x-4">
              <button id="studyAgain" class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Study Again
              </button>
              <button id="viewProgress" class="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                View Progress
              </button>
            </div>
          </div>
        </div>
      </div>
    `

    document.body.insertAdjacentHTML("beforeend", modalHTML)
    this.bindEvents()
  }

  bindEvents() {
    // Modal controls
    document.getElementById("closeStudyModal").addEventListener("click", () => this.closeModal())

    // Study mode selection
    document.getElementById("quickReviewMode").addEventListener("click", () => this.startStudyMode("quickReview"))
    document
      .getElementById("spacedRepetitionMode")
      .addEventListener("click", () => this.startStudyMode("spacedRepetition"))
    document.getElementById("focusedStudyMode").addEventListener("click", () => this.startStudyMode("focusedStudy"))
    document.getElementById("timedChallengeMode").addEventListener("click", () => this.startStudyMode("timedChallenge"))

    // Session controls
    document.getElementById("pauseSession").addEventListener("click", () => this.pauseSession())
    document.getElementById("endSession").addEventListener("click", () => this.endSession())
    document.getElementById("markEasy").addEventListener("click", () => this.markCard("easy"))
    document.getElementById("markMedium").addEventListener("click", () => this.markCard("medium"))
    document.getElementById("markHard").addEventListener("click", () => this.markCard("hard"))
    document.getElementById("skipCard").addEventListener("click", () => this.skipCard())
    document.getElementById("nextStudyCard").addEventListener("click", () => this.nextCard())

    // Session complete actions
    document.getElementById("studyAgain").addEventListener("click", () => this.restartSession())
    document.getElementById("viewProgress").addEventListener("click", () => this.showProgressReport())

    // Close modal on outside click
    document.getElementById("studyModeModal").addEventListener("click", (e) => {
      if (e.target.id === "studyModeModal") {
        this.closeModal()
      }
    })
  }

  openModal(flashcards) {
    this.flashcards = flashcards
    document.getElementById("studyModeModal").classList.remove("hidden")
    document.body.style.overflow = "hidden"
    this.showModeSelection()
    this.updateStreakDisplay()
  }

  closeModal() {
    document.getElementById("studyModeModal").classList.add("hidden")
    document.body.style.overflow = "auto"
    if (this.currentSession) {
      this.endSession()
    }
  }

  showModeSelection() {
    document.getElementById("studyModeSelection").classList.remove("hidden")
    document.getElementById("activeStudySession").classList.add("hidden")
    document.getElementById("sessionComplete").classList.add("hidden")
  }

  startStudyMode(mode) {
    const cardGoal = document.getElementById("cardGoal").value
    const timeGoal = Number.parseInt(document.getElementById("timeGoal").value)
    const difficultyGoal = document.getElementById("difficultyGoal").value

    this.currentSession = {
      mode,
      startTime: Date.now(),
      cardGoal: cardGoal === "all" ? this.flashcards.length : Number.parseInt(cardGoal),
      timeLimit: timeGoal * 60, // Convert to seconds
      difficulty: difficultyGoal,
      currentCardIndex: 0,
      studiedCards: [],
      stats: { correct: 0, incorrect: 0, skipped: 0 },
      isPaused: false,
      timeRemaining: timeGoal * 60,
    }

    this.prepareStudyCards()
    this.showActiveSession()
    this.startTimer()
    this.displayCurrentCard()
  }

  prepareStudyCards() {
    let cards = [...this.flashcards]

    // Filter by difficulty
    if (this.currentSession.difficulty !== "all") {
      cards = cards.filter((card) => card.difficulty === this.currentSession.difficulty)
    }

    // Apply study mode specific logic
    switch (this.currentSession.mode) {
      case "spacedRepetition":
        cards = this.sortBySpacedRepetition(cards)
        break
      case "focusedStudy":
        cards = this.sortByDifficulty(cards)
        break
      case "timedChallenge":
        cards = this.shuffleArray(cards)
        break
      default:
        cards = this.shuffleArray(cards)
    }

    // Limit cards based on goal
    this.currentSession.cards = cards.slice(0, this.currentSession.cardGoal)
  }

  sortBySpacedRepetition(cards) {
    const now = Date.now()
    return cards.sort((a, b) => {
      const aData = this.spacedRepetitionData[a.question] || { nextReview: 0, interval: 1, easeFactor: 2.5 }
      const bData = this.spacedRepetitionData[b.question] || { nextReview: 0, interval: 1, easeFactor: 2.5 }
      return aData.nextReview - bData.nextReview
    })
  }

  sortByDifficulty(cards) {
    const difficultyOrder = { hard: 0, medium: 1, easy: 2 }
    return cards.sort((a, b) => {
      const aOrder = difficultyOrder[a.difficulty] || 1
      const bOrder = difficultyOrder[b.difficulty] || 1
      return aOrder - bOrder
    })
  }

  shuffleArray(array) {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  showActiveSession() {
    document.getElementById("studyModeSelection").classList.add("hidden")
    document.getElementById("activeStudySession").classList.remove("hidden")
    document.getElementById("sessionComplete").classList.add("hidden")

    const modeNames = {
      quickReview: "Quick Review",
      spacedRepetition: "Spaced Repetition",
      focusedStudy: "Focused Study",
      timedChallenge: "Timed Challenge",
    }

    document.getElementById("sessionTitle").textContent = modeNames[this.currentSession.mode]
    this.updateSessionProgress()
  }

  displayCurrentCard() {
    if (this.currentSession.currentCardIndex >= this.currentSession.cards.length) {
      this.completeSession()
      return
    }

    const card = this.currentSession.cards[this.currentSession.currentCardIndex]
    const container = document.getElementById("studyCardContainer")

    container.innerHTML = `
      <div class="bg-white rounded-xl border-2 border-gray-200 shadow-lg p-8 text-center min-h-[300px] flex flex-col justify-center">
        <div class="mb-4">
          <span class="inline-block bg-${this.getDifficultyColor(card.difficulty)}-100 text-${this.getDifficultyColor(card.difficulty)}-800 text-sm font-medium px-3 py-1 rounded-full">
            ${card.difficulty || "Medium"}
          </span>
        </div>
        <div id="cardContent">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Question:</h3>
          <p class="text-lg text-gray-800 leading-relaxed mb-6">${card.question}</p>
          <button id="revealAnswer" class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
            Reveal Answer
          </button>
        </div>
        <div id="answerContent" class="hidden">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Answer:</h3>
          <p class="text-lg text-gray-800 leading-relaxed">${card.answer}</p>
        </div>
      </div>
    `

    document.getElementById("revealAnswer").addEventListener("click", () => {
      document.getElementById("cardContent").classList.add("hidden")
      document.getElementById("answerContent").classList.remove("hidden")
    })
  }

  getDifficultyColor(difficulty) {
    const colors = { easy: "green", medium: "yellow", hard: "red" }
    return colors[difficulty] || "gray"
  }

  markCard(difficulty) {
    const card = this.currentSession.cards[this.currentSession.currentCardIndex]

    // Update spaced repetition data
    this.updateSpacedRepetition(card, difficulty)

    // Update session stats
    if (difficulty === "easy") {
      this.currentSession.stats.correct++
    } else if (difficulty === "hard") {
      this.currentSession.stats.incorrect++
    }

    this.currentSession.studiedCards.push({
      card,
      difficulty,
      timestamp: Date.now(),
    })

    this.nextCard()
  }

  skipCard() {
    this.currentSession.stats.skipped++
    this.nextCard()
  }

  nextCard() {
    this.currentSession.currentCardIndex++
    this.updateSessionProgress()

    if (this.currentSession.currentCardIndex >= this.currentSession.cards.length) {
      this.completeSession()
    } else {
      this.displayCurrentCard()
    }
  }

  updateSpacedRepetition(card, difficulty) {
    const cardKey = card.question
    const data = this.spacedRepetitionData[cardKey] || {
      interval: 1,
      easeFactor: 2.5,
      nextReview: Date.now(),
    }

    // SM-2 Algorithm implementation
    const quality = difficulty === "easy" ? 5 : difficulty === "medium" ? 3 : 1

    if (quality >= 3) {
      if (data.repetitions === 0) {
        data.interval = 1
      } else if (data.repetitions === 1) {
        data.interval = 6
      } else {
        data.interval = Math.round(data.interval * data.easeFactor)
      }
      data.repetitions = (data.repetitions || 0) + 1
    } else {
      data.repetitions = 0
      data.interval = 1
    }

    data.easeFactor = data.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    if (data.easeFactor < 1.3) data.easeFactor = 1.3

    data.nextReview = Date.now() + data.interval * 24 * 60 * 60 * 1000

    this.spacedRepetitionData[cardKey] = data
    localStorage.setItem("spacedRepetition", JSON.stringify(this.spacedRepetitionData))
  }

  updateSessionProgress() {
    const current = this.currentSession.currentCardIndex + 1
    const total = this.currentSession.cards.length
    const percentage = (this.currentSession.currentCardIndex / total) * 100

    document.getElementById("sessionProgress").textContent = `Card ${current} of ${total}`
    document.getElementById("sessionProgressBar").style.width = `${percentage}%`
  }

  startTimer() {
    if (this.currentSession.timeLimit === 0) return

    this.timerInterval = setInterval(() => {
      if (!this.currentSession.isPaused) {
        this.currentSession.timeRemaining--

        if (this.currentSession.timeRemaining <= 0) {
          this.completeSession()
          return
        }

        this.updateTimerDisplay()
      }
    }, 1000)
  }

  updateTimerDisplay() {
    const minutes = Math.floor(this.currentSession.timeRemaining / 60)
    const seconds = this.currentSession.timeRemaining % 60
    document.getElementById("sessionTimer").textContent =
      `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }

  pauseSession() {
    this.currentSession.isPaused = !this.currentSession.isPaused
    const button = document.getElementById("pauseSession")
    button.textContent = this.currentSession.isPaused ? "Resume" : "Pause"
    button.className = this.currentSession.isPaused
      ? "bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
      : "bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
  }

  endSession() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval)
    }
    this.completeSession()
  }

  completeSession() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval)
    }

    // Save session data
    const sessionData = {
      ...this.currentSession,
      endTime: Date.now(),
      duration: Date.now() - this.currentSession.startTime,
    }

    this.studySessions.push(sessionData)
    localStorage.setItem("studySessions", JSON.stringify(this.studySessions))

    // Update streak
    this.updateStudyStreak()

    // Show completion screen
    this.showSessionComplete()
  }

  showSessionComplete() {
    document.getElementById("activeStudySession").classList.add("hidden")
    document.getElementById("sessionComplete").classList.remove("hidden")

    const stats = this.currentSession.stats
    const total = stats.correct + stats.incorrect
    const accuracy = total > 0 ? Math.round((stats.correct / total) * 100) : 0

    document.getElementById("sessionCorrect").textContent = stats.correct
    document.getElementById("sessionIncorrect").textContent = stats.incorrect
    document.getElementById("sessionSkipped").textContent = stats.skipped
    document.getElementById("sessionAccuracy").textContent = accuracy + "%"
  }

  updateStudyStreak() {
    const today = new Date().toDateString()
    const lastStudyDate = this.studyStreak.lastStudyDate

    if (lastStudyDate === today) {
      // Already studied today, don't update streak
      return
    }

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    if (lastStudyDate === yesterday.toDateString()) {
      // Studied yesterday, continue streak
      this.studyStreak.count++
    } else if (lastStudyDate !== today) {
      // Missed a day, reset streak
      this.studyStreak.count = 1
    }

    this.studyStreak.lastStudyDate = today
    localStorage.setItem("studyStreak", JSON.stringify(this.studyStreak))
    this.updateStreakDisplay()
  }

  updateStreakDisplay() {
    document.getElementById("studyStreak").textContent = this.studyStreak.count
  }

  getTotalCardsStudied() {
    return this.studySessions.reduce((total, session) => {
      return total + (session.studiedCards?.length || 0)
    }, 0)
  }

  getAverageAccuracy() {
    if (this.studySessions.length === 0) return 0

    const totalAccuracy = this.studySessions.reduce((sum, session) => {
      const stats = session.stats || { correct: 0, incorrect: 0 }
      const total = stats.correct + stats.incorrect
      const accuracy = total > 0 ? (stats.correct / total) * 100 : 0
      return sum + accuracy
    }, 0)

    return Math.round(totalAccuracy / this.studySessions.length)
  }

  restartSession() {
    this.showModeSelection()
  }

  showProgressReport() {
    // This could open a detailed progress modal
    alert("Progress report feature coming soon!")
  }
}

// Export for use in other modules
window.StudyModeManager = StudyModeManager
