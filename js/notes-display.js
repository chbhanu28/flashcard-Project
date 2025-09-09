// Notes Display Interface for StudyCards
class NotesDisplayManager {
  constructor() {
    this.notesData = null
    this.currentView = "overview"
    this.searchQuery = ""
    this.selectedCategory = "all"
    this.initializeModal()
  }

  initializeModal() {
    // Create notes modal HTML structure
    const modalHTML = `
      <div id="notesModal" class="fixed inset-0 bg-black bg-opacity-50 hidden z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex">
          <!-- Sidebar Navigation -->
          <div class="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
            <!-- Header -->
            <div class="p-6 border-b border-gray-200">
              <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold text-gray-900 font-manrope">Study Notes</h2>
                <button id="closeNotesModal" class="text-gray-400 hover:text-gray-600 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              
              <!-- Search Bar -->
              <div class="relative">
                <input 
                  type="text" 
                  id="notesSearch" 
                  placeholder="Search notes..." 
                  class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                <svg class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
            </div>

            <!-- Navigation Menu -->
            <div class="flex-1 overflow-y-auto">
              <nav class="p-4 space-y-2">
                <button id="overviewTab" class="nav-item w-full text-left px-4 py-3 rounded-lg font-medium transition-colors bg-cyan-100 text-cyan-800">
                  <svg class="w-4 h-4 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                  Overview
                </button>
                
                <button id="definitionsTab" class="nav-item w-full text-left px-4 py-3 rounded-lg font-medium transition-colors text-gray-700 hover:bg-gray-100">
                  <svg class="w-4 h-4 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                  Definitions
                </button>
                
                <button id="conceptsTab" class="nav-item w-full text-left px-4 py-3 rounded-lg font-medium transition-colors text-gray-700 hover:bg-gray-100">
                  <svg class="w-4 h-4 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                  Key Concepts
                </button>
                
                <button id="keyTermsTab" class="nav-item w-full text-left px-4 py-3 rounded-lg font-medium transition-colors text-gray-700 hover:bg-gray-100">
                  <svg class="w-4 h-4 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                  </svg>
                  Key Terms
                </button>
                
                <button id="summaryTab" class="nav-item w-full text-left px-4 py-3 rounded-lg font-medium transition-colors text-gray-700 hover:bg-gray-100">
                  <svg class="w-4 h-4 inline mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  Summary
                </button>
              </nav>
            </div>

            <!-- Export Options -->
            <div class="p-4 border-t border-gray-200">
              <button id="exportNotes" class="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Export Notes
              </button>
            </div>
          </div>

          <!-- Main Content Area -->
          <div class="flex-1 flex flex-col">
            <!-- Content Header -->
            <div class="bg-white border-b border-gray-200 p-6">
              <div class="flex justify-between items-center">
                <div>
                  <h3 id="contentTitle" class="text-2xl font-bold text-gray-900 font-manrope">Overview</h3>
                  <p id="contentSubtitle" class="text-gray-600 mt-1">Complete analysis of your study materials</p>
                </div>
                <div class="flex items-center space-x-3">
                  <select id="categoryFilter" class="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option value="all">All Categories</option>
                    <option value="definition">Definitions</option>
                    <option value="principle">Principles</option>
                    <option value="process">Processes</option>
                    <option value="example">Examples</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Scrollable Content -->
            <div class="flex-1 overflow-y-auto p-6">
              <div id="notesContent">
                <!-- Content will be dynamically loaded here -->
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
    document.getElementById("closeNotesModal").addEventListener("click", () => this.closeModal())

    // Navigation tabs
    document.getElementById("overviewTab").addEventListener("click", () => this.switchView("overview"))
    document.getElementById("definitionsTab").addEventListener("click", () => this.switchView("definitions"))
    document.getElementById("conceptsTab").addEventListener("click", () => this.switchView("concepts"))
    document.getElementById("keyTermsTab").addEventListener("click", () => this.switchView("keyTerms"))
    document.getElementById("summaryTab").addEventListener("click", () => this.switchView("summary"))

    // Search functionality
    document.getElementById("notesSearch").addEventListener("input", (e) => this.handleSearch(e.target.value))

    // Category filter
    document
      .getElementById("categoryFilter")
      .addEventListener("change", (e) => this.handleCategoryFilter(e.target.value))

    // Export functionality
    document.getElementById("exportNotes").addEventListener("click", () => this.exportNotes())

    // Close modal on outside click
    document.getElementById("notesModal").addEventListener("click", (e) => {
      if (e.target.id === "notesModal") {
        this.closeModal()
      }
    })

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => this.handleKeyboard(e))
  }

  openModal(analysisData) {
    this.notesData = analysisData

    if (!this.notesData || (!this.notesData.allDefinitions && !this.notesData.allConcepts)) {
      alert("No notes data available. Please upload and analyze some content first.")
      return
    }

    document.getElementById("notesModal").classList.remove("hidden")
    document.body.style.overflow = "hidden"

    this.switchView("overview")
  }

  closeModal() {
    document.getElementById("notesModal").classList.add("hidden")
    document.body.style.overflow = "auto"
  }

  switchView(view) {
    this.currentView = view

    // Update navigation active state
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("bg-cyan-100", "text-cyan-800")
      item.classList.add("text-gray-700", "hover:bg-gray-100")
    })

    const activeTab = document.getElementById(`${view}Tab`)
    if (activeTab) {
      activeTab.classList.remove("text-gray-700", "hover:bg-gray-100")
      activeTab.classList.add("bg-cyan-100", "text-cyan-800")
    }

    // Update content
    this.renderContent()
  }

  renderContent() {
    const contentArea = document.getElementById("notesContent")
    const titleElement = document.getElementById("contentTitle")
    const subtitleElement = document.getElementById("contentSubtitle")

    switch (this.currentView) {
      case "overview":
        titleElement.textContent = "Overview"
        subtitleElement.textContent = "Complete analysis of your study materials"
        contentArea.innerHTML = this.renderOverview()
        break
      case "definitions":
        titleElement.textContent = "Definitions"
        subtitleElement.textContent = `${this.notesData.allDefinitions?.length || 0} key definitions identified`
        contentArea.innerHTML = this.renderDefinitions()
        break
      case "concepts":
        titleElement.textContent = "Key Concepts"
        subtitleElement.textContent = `${this.notesData.allConcepts?.length || 0} important concepts extracted`
        contentArea.innerHTML = this.renderConcepts()
        break
      case "keyTerms":
        titleElement.textContent = "Key Terms"
        subtitleElement.textContent = `${this.notesData.allKeyTerms?.length || 0} significant terms identified`
        contentArea.innerHTML = this.renderKeyTerms()
        break
      case "summary":
        titleElement.textContent = "Summary"
        subtitleElement.textContent = "Condensed overview of all materials"
        contentArea.innerHTML = this.renderSummary()
        break
    }
  }

  renderOverview() {
    const stats = {
      totalFiles: this.notesData.totalFiles || 0,
      totalWords: this.notesData.totalWordCount || 0,
      readingTime: this.notesData.totalReadingTime || 0,
      definitions: this.notesData.allDefinitions?.length || 0,
      concepts: this.notesData.allConcepts?.length || 0,
      keyTerms: this.notesData.allKeyTerms?.length || 0,
    }

    return `
      <div class="space-y-6">
        <!-- Statistics Cards -->
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div class="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200">
            <div class="text-2xl font-bold text-cyan-700">${stats.totalFiles}</div>
            <div class="text-sm text-cyan-600">Files Analyzed</div>
          </div>
          <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
            <div class="text-2xl font-bold text-purple-700">${stats.totalWords.toLocaleString()}</div>
            <div class="text-sm text-purple-600">Total Words</div>
          </div>
          <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
            <div class="text-2xl font-bold text-green-700">${stats.readingTime}</div>
            <div class="text-sm text-green-600">Minutes Reading</div>
          </div>
          <div class="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
            <div class="text-2xl font-bold text-orange-700">${stats.definitions}</div>
            <div class="text-sm text-orange-600">Definitions</div>
          </div>
          <div class="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
            <div class="text-2xl font-bold text-indigo-700">${stats.concepts}</div>
            <div class="text-sm text-indigo-600">Key Concepts</div>
          </div>
          <div class="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-200">
            <div class="text-2xl font-bold text-teal-700">${stats.keyTerms}</div>
            <div class="text-sm text-teal-600">Key Terms</div>
          </div>
        </div>

        <!-- Overall Summary -->
        <div class="bg-white rounded-xl border border-gray-200 p-6">
          <h4 class="text-lg font-semibold text-gray-900 mb-3 font-manrope">Content Summary</h4>
          <p class="text-gray-700 leading-relaxed">${this.notesData.overallSummary || "No summary available."}</p>
        </div>

        <!-- Quick Access -->
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border border-cyan-200">
            <h4 class="text-lg font-semibold text-gray-900 mb-3 font-manrope">Top Definitions</h4>
            <div class="space-y-2">
              ${
                this.notesData.allDefinitions
                  ?.slice(0, 3)
                  .map(
                    (def) => `
                <div class="text-sm">
                  <span class="font-medium text-gray-900">${def.term}:</span>
                  <span class="text-gray-600">${def.definition.substring(0, 80)}${def.definition.length > 80 ? "..." : ""}</span>
                </div>
              `,
                  )
                  .join("") || '<p class="text-gray-500 text-sm">No definitions available</p>'
              }
            </div>
          </div>

          <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 class="text-lg font-semibold text-gray-900 mb-3 font-manrope">Key Terms</h4>
            <div class="flex flex-wrap gap-2">
              ${
                this.notesData.allKeyTerms
                  ?.slice(0, 8)
                  .map(
                    (term) => `
                <span class="inline-block bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 border border-purple-200">
                  ${term.term}
                </span>
              `,
                  )
                  .join("") || '<p class="text-gray-500 text-sm">No key terms available</p>'
              }
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderDefinitions() {
    if (!this.notesData.allDefinitions || this.notesData.allDefinitions.length === 0) {
      return '<div class="text-center py-12 text-gray-500">No definitions found in the analyzed content.</div>'
    }

    const filteredDefinitions = this.filterContent(this.notesData.allDefinitions, "term", "definition")

    return `
      <div class="space-y-4">
        ${filteredDefinitions
          .map(
            (def, index) => `
          <div class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <h4 class="text-lg font-semibold text-gray-900 mb-2 font-manrope">${def.term}</h4>
                <p class="text-gray-700 leading-relaxed">${def.definition}</p>
                ${
                  def.confidence
                    ? `
                  <div class="mt-3 flex items-center">
                    <span class="text-xs text-gray-500 mr-2">Confidence:</span>
                    <div class="w-20 bg-gray-200 rounded-full h-2">
                      <div class="bg-cyan-600 h-2 rounded-full" style="width: ${def.confidence * 100}%"></div>
                    </div>
                    <span class="text-xs text-gray-500 ml-2">${Math.round(def.confidence * 100)}%</span>
                  </div>
                `
                    : ""
                }
              </div>
              <div class="ml-4 flex-shrink-0">
                <span class="inline-block bg-cyan-100 text-cyan-800 text-xs font-medium px-2 py-1 rounded-full">
                  Definition
                </span>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `
  }

  renderConcepts() {
    if (!this.notesData.allConcepts || this.notesData.allConcepts.length === 0) {
      return '<div class="text-center py-12 text-gray-500">No key concepts found in the analyzed content.</div>'
    }

    const filteredConcepts = this.filterContent(this.notesData.allConcepts, "concept")

    return `
      <div class="space-y-4">
        ${filteredConcepts
          .map(
            (concept, index) => `
          <div class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center mb-3">
                  <span class="inline-block bg-${this.getConceptColor(concept.type)}-100 text-${this.getConceptColor(concept.type)}-800 text-xs font-medium px-2 py-1 rounded-full mr-3">
                    ${concept.type || "General"}
                  </span>
                  ${
                    concept.importance
                      ? `
                    <div class="flex items-center">
                      <span class="text-xs text-gray-500 mr-2">Importance:</span>
                      <div class="w-16 bg-gray-200 rounded-full h-1.5">
                        <div class="bg-purple-600 h-1.5 rounded-full" style="width: ${concept.importance * 100}%"></div>
                      </div>
                    </div>
                  `
                      : ""
                  }
                </div>
                <p class="text-gray-700 leading-relaxed">${concept.concept}</p>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `
  }

  renderKeyTerms() {
    if (!this.notesData.allKeyTerms || this.notesData.allKeyTerms.length === 0) {
      return '<div class="text-center py-12 text-gray-500">No key terms found in the analyzed content.</div>'
    }

    const filteredTerms = this.filterContent(this.notesData.allKeyTerms, "term")

    return `
      <div class="grid gap-4">
        ${filteredTerms
          .map(
            (term, index) => `
          <div class="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between">
              <div class="flex-1">
                <h4 class="text-lg font-medium text-gray-900 font-manrope">${term.term}</h4>
                <div class="flex items-center mt-2 space-x-4">
                  <div class="flex items-center">
                    <span class="text-sm text-gray-500 mr-2">Frequency:</span>
                    <span class="text-sm font-medium text-gray-700">${term.count}</span>
                  </div>
                  ${
                    term.importance
                      ? `
                    <div class="flex items-center">
                      <span class="text-sm text-gray-500 mr-2">Importance:</span>
                      <div class="w-20 bg-gray-200 rounded-full h-2">
                        <div class="bg-teal-600 h-2 rounded-full" style="width: ${Math.min(term.importance * 10, 100)}%"></div>
                      </div>
                      <span class="text-sm text-gray-500 ml-2">${term.importance.toFixed(2)}</span>
                    </div>
                  `
                      : ""
                  }
                </div>
              </div>
              <div class="ml-4">
                <span class="inline-block bg-teal-100 text-teal-800 text-xs font-medium px-2 py-1 rounded-full">
                  Key Term
                </span>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `
  }

  renderSummary() {
    return `
      <div class="space-y-6">
        <div class="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
          <h4 class="text-lg font-semibold text-gray-900 mb-3 font-manrope">Overall Summary</h4>
          <p class="text-gray-700 leading-relaxed">${this.notesData.overallSummary || "No summary available."}</p>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h4 class="text-lg font-semibold text-gray-900 mb-4 font-manrope">Most Important Definitions</h4>
            <div class="space-y-3">
              ${
                this.notesData.allDefinitions
                  ?.slice(0, 5)
                  .map(
                    (def) => `
                <div class="border-l-4 border-cyan-500 pl-4">
                  <h5 class="font-medium text-gray-900">${def.term}</h5>
                  <p class="text-sm text-gray-600 mt-1">${def.definition.substring(0, 120)}${def.definition.length > 120 ? "..." : ""}</p>
                </div>
              `,
                  )
                  .join("") || '<p class="text-gray-500">No definitions available</p>'
              }
            </div>
          </div>

          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h4 class="text-lg font-semibold text-gray-900 mb-4 font-manrope">Key Concepts</h4>
            <div class="space-y-3">
              ${
                this.notesData.allConcepts
                  ?.slice(0, 5)
                  .map(
                    (concept) => `
                <div class="border-l-4 border-purple-500 pl-4">
                  <span class="inline-block bg-${this.getConceptColor(concept.type)}-100 text-${this.getConceptColor(concept.type)}-800 text-xs font-medium px-2 py-1 rounded-full mb-2">
                    ${concept.type || "General"}
                  </span>
                  <p class="text-sm text-gray-700">${concept.concept.substring(0, 150)}${concept.concept.length > 150 ? "..." : ""}</p>
                </div>
              `,
                  )
                  .join("") || '<p class="text-gray-500">No concepts available</p>'
              }
            </div>
          </div>
        </div>
      </div>
    `
  }

  getConceptColor(type) {
    const colors = {
      definition: "blue",
      principle: "purple",
      process: "green",
      example: "orange",
      general: "gray",
    }
    return colors[type] || "gray"
  }

  filterContent(items, ...searchFields) {
    if (!this.searchQuery && this.selectedCategory === "all") {
      return items
    }

    return items.filter((item) => {
      // Search filter
      const matchesSearch =
        !this.searchQuery ||
        searchFields.some((field) => item[field]?.toLowerCase().includes(this.searchQuery.toLowerCase()))

      // Category filter
      const matchesCategory =
        this.selectedCategory === "all" ||
        item.type === this.selectedCategory ||
        item.category === this.selectedCategory

      return matchesSearch && matchesCategory
    })
  }

  handleSearch(query) {
    this.searchQuery = query
    this.renderContent()
  }

  handleCategoryFilter(category) {
    this.selectedCategory = category
    this.renderContent()
  }

  exportNotes() {
    const notesText = this.generateExportText()
    const blob = new Blob([notesText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)

    const a = document.createElement("a")
    a.href = url
    a.download = `study-notes-${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  generateExportText() {
    let text = "STUDY NOTES\n"
    text += "=" + "=".repeat(50) + "\n\n"

    text += `Generated on: ${new Date().toLocaleDateString()}\n`
    text += `Total Files: ${this.notesData.totalFiles || 0}\n`
    text += `Total Words: ${this.notesData.totalWordCount || 0}\n\n`

    text += "SUMMARY\n"
    text += "-".repeat(20) + "\n"
    text += `${this.notesData.overallSummary || "No summary available."}\n\n`

    if (this.notesData.allDefinitions?.length > 0) {
      text += "DEFINITIONS\n"
      text += "-".repeat(20) + "\n"
      this.notesData.allDefinitions.forEach((def) => {
        text += `${def.term}: ${def.definition}\n\n`
      })
    }

    if (this.notesData.allConcepts?.length > 0) {
      text += "KEY CONCEPTS\n"
      text += "-".repeat(20) + "\n"
      this.notesData.allConcepts.forEach((concept) => {
        text += `[${concept.type || "General"}] ${concept.concept}\n\n`
      })
    }

    if (this.notesData.allKeyTerms?.length > 0) {
      text += "KEY TERMS\n"
      text += "-".repeat(20) + "\n"
      this.notesData.allKeyTerms.forEach((term) => {
        text += `${term.term} (frequency: ${term.count})\n`
      })
    }

    return text
  }

  handleKeyboard(e) {
    if (!document.getElementById("notesModal").classList.contains("hidden")) {
      switch (e.key) {
        case "Escape":
          e.preventDefault()
          this.closeModal()
          break
        case "1":
          e.preventDefault()
          this.switchView("overview")
          break
        case "2":
          e.preventDefault()
          this.switchView("definitions")
          break
        case "3":
          e.preventDefault()
          this.switchView("concepts")
          break
        case "4":
          e.preventDefault()
          this.switchView("keyTerms")
          break
        case "5":
          e.preventDefault()
          this.switchView("summary")
          break
      }
    }
  }
}

// Export for use in other modules
window.NotesDisplayManager = NotesDisplayManager
