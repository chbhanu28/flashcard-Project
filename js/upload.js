// File Upload System for StudyCards
class FileUploadManager {
  constructor() {
    this.uploadedFiles = []
    this.analysisEngine = new ContentAnalysisEngine() // Added content analysis engine
    this.analysisResults = [] // Store analysis results
    this.initializeElements()
    this.bindEvents()
  }

  initializeElements() {
    this.dropZone = document.getElementById("dropZone")
    this.fileInput = document.getElementById("fileInput")
    this.uploadBtn = document.getElementById("uploadBtn")
    this.fileList = document.getElementById("fileList")
    this.fileItems = document.getElementById("fileItems")
    this.progressSection = document.getElementById("progressSection")
    this.resultsPreview = document.getElementById("resultsPreview")
    this.uploadContent = document.getElementById("uploadContent")
    this.uploadLoading = document.getElementById("uploadLoading")
  }

  bindEvents() {
    // Drag and drop events
    this.dropZone.addEventListener("dragover", this.handleDragOver.bind(this))
    this.dropZone.addEventListener("dragleave", this.handleDragLeave.bind(this))
    this.dropZone.addEventListener("drop", this.handleDrop.bind(this))
    this.dropZone.addEventListener("click", () => this.fileInput.click())

    // File input change
    this.fileInput.addEventListener("change", this.handleFileSelect.bind(this))

    // Upload button
    this.uploadBtn.addEventListener("click", () => this.fileInput.click())

    // Dark mode toggle
    document.getElementById("darkModeToggle").addEventListener("click", this.toggleDarkMode.bind(this))
  }

  handleDragOver(e) {
    e.preventDefault()
    this.dropZone.classList.add("drag-over")
  }

  handleDragLeave(e) {
    e.preventDefault()
    this.dropZone.classList.remove("drag-over")
  }

  handleDrop(e) {
    e.preventDefault()
    this.dropZone.classList.remove("drag-over")
    const files = Array.from(e.dataTransfer.files)
    this.processFiles(files)
  }

  handleFileSelect(e) {
    const files = Array.from(e.target.files)
    this.processFiles(files)
  }

  processFiles(files) {
    // Filter valid files
    const validFiles = files.filter((file) => {
      const validTypes = ["application/pdf", "text/plain"]
      const maxSize = 10 * 1024 * 1024 // 10MB
      return validTypes.includes(file.type) && file.size <= maxSize
    })

    if (validFiles.length === 0) {
      this.showError("Please select valid PDF or TXT files under 10MB.")
      return
    }

    // Add files to uploaded list
    validFiles.forEach((file) => {
      if (!this.uploadedFiles.find((f) => f.name === file.name)) {
        this.uploadedFiles.push({
          file: file,
          name: file.name,
          size: this.formatFileSize(file.size),
          type: file.type,
          status: "uploaded",
        })
      }
    })

    this.updateFileList()
    this.startProcessing()
  }

  updateFileList() {
    if (this.uploadedFiles.length === 0) {
      this.fileList.classList.add("hidden")
      return
    }

    this.fileList.classList.remove("hidden")
    this.fileItems.innerHTML = ""

    this.uploadedFiles.forEach((fileData, index) => {
      const fileItem = document.createElement("div")
      fileItem.className = "flex items-center justify-between p-3 bg-gray-50 rounded-lg"
      fileItem.innerHTML = `
                <div class="flex items-center">
                    <div class="flex-shrink-0 w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center mr-3">
                        <svg class="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                        </svg>
                    </div>
                    <div>
                        <p class="text-sm font-medium text-gray-900">${fileData.name}</p>
                        <p class="text-sm text-gray-500">${fileData.size}</p>
                    </div>
                </div>
                <button onclick="fileUploadManager.removeFile(${index})" class="text-gray-400 hover:text-red-500 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            `
      this.fileItems.appendChild(fileItem)
    })
  }

  removeFile(index) {
    this.uploadedFiles.splice(index, 1)
    this.updateFileList()
  }

  startProcessing() {
    // Show loading state
    this.uploadContent.classList.add("hidden")
    this.uploadLoading.classList.remove("hidden")
    this.progressSection.classList.remove("hidden")

    this.performRealAnalysis()
  }

  async performRealAnalysis() {
    try {
      // Extract file objects from uploaded files
      const files = this.uploadedFiles.map((fileData) => fileData.file)

      // Perform analysis with progress tracking
      const results = await this.analysisEngine.analyzeMultipleFiles(files, (progress) => {
        this.updateAnalysisProgress(progress)
      })

      this.analysisResults = results

      // Complete analysis step
      setTimeout(() => {
        this.completeAnalysisStep()
      }, 500)

      // Start flashcard generation
      setTimeout(() => {
        this.generateFlashcards()
      }, 1500)
    } catch (error) {
      console.error("Analysis failed:", error)
      this.showError("Failed to analyze content. Please try again.")
      this.resetUploadState()
    }
  }

  updateAnalysisProgress(progress) {
    const analysisStep = document.getElementById("analysisStep")
    const progressText = analysisStep.querySelector("p")
    progressText.textContent = `Analyzing ${progress.fileName} (${progress.current}/${progress.total})`
  }

  async generateFlashcards() {
    // Combine all analysis results
    const combinedAnalysis = this.analysisEngine.combineAnalyses(this.analysisResults)

    if (combinedAnalysis.error) {
      this.showError(combinedAnalysis.error)
      return
    }

    // Complete flashcard step
    this.completeFlashcardStep()

    // Show results with real data
    setTimeout(() => {
      this.showResults(combinedAnalysis)
    }, 1000)
  }

  completeAnalysisStep() {
    const analysisStep = document.getElementById("analysisStep")
    analysisStep.classList.remove("opacity-50")
    analysisStep.querySelector(".animate-spin").outerHTML = `
            <svg class="w-4 h-4 text-cyan-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
            </svg>
        `
    analysisStep.querySelector(".bg-gray-100").className =
      "flex-shrink-0 w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center mr-3"
  }

  completeFlashcardStep() {
    const flashcardStep = document.getElementById("flashcardStep")
    flashcardStep.classList.remove("opacity-50")
    flashcardStep.querySelector("span").outerHTML = `
            <svg class="w-4 h-4 text-cyan-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
            </svg>
        `
    flashcardStep.querySelector(".bg-gray-100").className =
      "flex-shrink-0 w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center mr-3"
  }

  showResults(analysisData = null) {
    // Hide loading and show results
    this.uploadContent.classList.remove("hidden")
    this.uploadLoading.classList.add("hidden")
    this.resultsPreview.classList.remove("hidden")

    if (analysisData) {
      document.getElementById("summaryText").textContent =
        analysisData.overallSummary ||
        "Your uploaded materials have been analyzed and key concepts have been identified."

      // Show a sample flashcard from the generated ones
      const sampleCard = analysisData.allFlashcards[0]
      if (sampleCard) {
        document.getElementById("sampleQuestion").textContent = sampleCard.question
        document.getElementById("sampleAnswer").textContent = sampleCard.answer
      } else {
        document.getElementById("sampleQuestion").textContent =
          "What are the main topics covered in your study material?"
        document.getElementById("sampleAnswer").textContent =
          analysisData.allKeyTerms
            ?.slice(0, 3)
            .map((t) => t.term)
            .join(", ") || "Key concepts from your uploaded content"
      }

      // Store analysis data for flashcard viewer
      this.currentAnalysis = analysisData
    } else {
      // Fallback to placeholder content
      document.getElementById("summaryText").textContent =
        "Your uploaded materials cover key concepts in the subject area. The content has been analyzed and structured into digestible learning segments with emphasis on important definitions, processes, and relationships between concepts."

      document.getElementById("sampleQuestion").textContent =
        "What is the primary function of the concept discussed in your study material?"

      document.getElementById("sampleAnswer").textContent =
        "The primary function involves the systematic approach to understanding and applying the key principles outlined in the material."
    }

    // Bind view all button
    document.getElementById("viewAllBtn").addEventListener("click", () => {
      if (this.currentAnalysis) {
        this.showFlashcardViewer(this.currentAnalysis)
      } else {
        alert("Flashcard viewer will be implemented in the next step!")
      }
    })

    document.getElementById("viewNotesBtn").addEventListener("click", () => {
      if (this.currentAnalysis) {
        this.showNotesViewer(this.currentAnalysis)
      } else {
        alert("Notes viewer not available!")
      }
    })

    // Bind notes viewer button
    document.getElementById("notesViewerBtn").addEventListener("click", () => {
      if (this.currentAnalysis) {
        this.showNotesViewer(this.currentAnalysis)
      } else {
        alert("Notes viewer will be implemented in the next step!")
      }
    })
  }

  showFlashcardViewer(analysisData) {
    if (!window.flashcardGenerator) {
      window.flashcardGenerator = new FlashcardGenerator()
    }
    window.flashcardGenerator.openModal(analysisData)
  }

  showNotesViewer(analysisData) {
    if (!window.notesDisplayManager) {
      window.notesDisplayManager = new NotesDisplayManager()
    }
    window.notesDisplayManager.openModal(analysisData)
  }

  resetUploadState() {
    this.uploadContent.classList.remove("hidden")
    this.uploadLoading.classList.add("hidden")
    this.progressSection.classList.add("hidden")
  }

  formatFileSize(bytes) {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  showError(message) {
    // Create error notification
    const errorDiv = document.createElement("div")
    errorDiv.className =
      "fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-lg z-50"
    errorDiv.innerHTML = `
            <div class="flex items-center">
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-red-500 hover:text-red-700">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        `
    document.body.appendChild(errorDiv)

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentElement) {
        errorDiv.remove()
      }
    }, 5000)
  }

  toggleDarkMode() {
    document.documentElement.classList.toggle("dark")
    localStorage.setItem("darkMode", document.documentElement.classList.contains("dark"))
  }
}

// Initialize the file upload manager when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.fileUploadManager = new FileUploadManager()

  // Check for saved dark mode preference
  if (localStorage.getItem("darkMode") === "true") {
    document.documentElement.classList.add("dark")
  }
})

// Placeholder for ContentAnalysisEngine class
class ContentAnalysisEngine {
  async analyzeMultipleFiles(files, progressCallback) {
    // Simulate analysis
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          allFlashcards: [{ question: "Sample Question", answer: "Sample Answer" }],
          allKeyTerms: [{ term: "Key Term 1" }, { term: "Key Term 2" }],
          overallSummary: "Sample Summary",
          totalFiles: files.length,
        })
      }, 2000)
    })
  }

  combineAnalyses(results) {
    // Simulate combining analyses
    return {
      allFlashcards: results.flatMap((result) => result.allFlashcards),
      allKeyTerms: results.flatMap((result) => result.allKeyTerms),
      overallSummary: results.map((result) => result.overallSummary).join(" "),
      totalFiles: results.length,
    }
  }
}

// Placeholder for FlashcardGenerator class
class FlashcardGenerator {
  openModal(analysisData) {
    console.log("Analysis data for flashcard viewer:", analysisData)
    alert(
      `Generated ${analysisData.allFlashcards.length} flashcards from ${analysisData.totalFiles} files. Flashcard viewer will be implemented in the next step!`,
    )
  }
}

// Placeholder for NotesDisplayManager class
class NotesDisplayManager {
  openModal(analysisData) {
    console.log("Analysis data for notes viewer:", analysisData)
    alert(`Generated notes from ${analysisData.totalFiles} files. Notes viewer will be implemented in the next step!`)
  }
}
