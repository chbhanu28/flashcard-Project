// Content Analysis Engine for StudyCards
class ContentAnalysisEngine {
  constructor() {
    this.stopWords = new Set([
      "the",
      "a",
      "an",
      "and",
      "or",
      "but",
      "in",
      "on",
      "at",
      "to",
      "for",
      "of",
      "with",
      "by",
      "is",
      "are",
      "was",
      "were",
      "be",
      "been",
      "being",
      "have",
      "has",
      "had",
      "do",
      "does",
      "did",
      "will",
      "would",
      "could",
      "should",
      "may",
      "might",
      "can",
      "this",
      "that",
      "these",
      "those",
      "i",
      "you",
      "he",
      "she",
      "it",
      "we",
      "they",
      "me",
      "him",
      "her",
      "us",
      "them",
      "my",
      "your",
      "his",
      "her",
      "its",
      "our",
      "their",
      "myself",
      "yourself",
      "himself",
      "herself",
      "itself",
      "ourselves",
      "yourselves",
      "themselves",
    ])

    this.keywordPatterns = [
      // Definition patterns
      /(.+?)\s+(?:is|are|means?|refers?\s+to|defined?\s+as|can\s+be\s+described\s+as)\s+(.+?)(?:\.|$)/gi,
      // Process patterns
      /(?:the\s+)?(?:process|procedure|method|steps?)\s+(?:of|for|to)\s+(.+?)\s+(?:involves?|includes?|consists?\s+of|requires?)\s+(.+?)(?:\.|$)/gi,
      // Important concepts
      /(?:important|key|main|primary|essential|fundamental|critical|significant)\s+(.+?)(?:\.|$)/gi,
      // Examples
      /(?:for\s+example|such\s+as|including|like)\s+(.+?)(?:\.|$)/gi,
    ]
  }

  async analyzeFile(file) {
    try {
      const text = await this.extractText(file)
      const analysis = this.performTextAnalysis(text)
      return {
        fileName: file.name,
        fileType: file.type,
        originalText: text,
        ...analysis,
      }
    } catch (error) {
      console.error("Error analyzing file:", error)
      throw new Error(`Failed to analyze ${file.name}: ${error.message}`)
    }
  }

  async extractText(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        if (file.type === "text/plain") {
          resolve(e.target.result)
        } else if (file.type === "application/pdf") {
          // For PDF files, we'll simulate text extraction
          // In a real implementation, you'd use PDF.js or similar
          resolve(this.simulatePDFExtraction(file.name))
        } else {
          reject(new Error("Unsupported file type"))
        }
      }

      reader.onerror = () => reject(new Error("Failed to read file"))
      reader.readAsText(file)
    })
  }

  simulatePDFExtraction(fileName) {
    // Simulate PDF text extraction with sample content
    return `
    Introduction to ${fileName.replace(".pdf", "")}
    
    This document covers fundamental concepts and principles that are essential for understanding the subject matter.
    
    Key Definitions:
    - Primary concept: A fundamental idea that forms the basis of understanding
    - Secondary principle: Supporting ideas that build upon primary concepts
    - Application: The practical use of theoretical knowledge
    
    Important Processes:
    The learning process involves several stages: comprehension, analysis, synthesis, and application.
    Each stage builds upon the previous one to create a comprehensive understanding.
    
    Examples and Applications:
    For example, when studying this material, students should focus on connecting theoretical concepts with practical applications.
    This approach helps reinforce learning and improves retention.
    
    Summary:
    Understanding these concepts requires active engagement with the material and regular practice.
    The key to success is consistent study and application of learned principles.
    `
  }

  performTextAnalysis(text) {
    const sentences = this.splitIntoSentences(text)
    const keyTerms = this.extractKeyTerms(text)
    const definitions = this.extractDefinitions(text)
    const concepts = this.identifyKeyConcepts(text)
    const summary = this.generateSummary(sentences, keyTerms)
    const flashcardData = this.generateFlashcardData(definitions, concepts, keyTerms)

    return {
      sentences,
      keyTerms,
      definitions,
      concepts,
      summary,
      flashcardData,
      wordCount: text.split(/\s+/).length,
      readingTime: Math.ceil(text.split(/\s+/).length / 200), // Assuming 200 words per minute
    }
  }

  splitIntoSentences(text) {
    return text
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 10)
      .slice(0, 50) // Limit to first 50 sentences for performance
  }

  extractKeyTerms(text) {
    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .split(/\s+/)
      .filter((word) => word.length > 3 && !this.stopWords.has(word))

    const frequency = {}
    words.forEach((word) => {
      frequency[word] = (frequency[word] || 0) + 1
    })

    return Object.entries(frequency)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 20)
      .map(([term, count]) => ({ term, count, importance: this.calculateImportance(term, count, words.length) }))
  }

  calculateImportance(term, frequency, totalWords) {
    const relativeFreq = frequency / totalWords
    const lengthBonus = Math.min(term.length / 10, 1)
    return Math.round((relativeFreq * 1000 + lengthBonus * 100) * 100) / 100
  }

  extractDefinitions(text) {
    const definitions = []

    this.keywordPatterns.forEach((pattern) => {
      let match
      while ((match = pattern.exec(text)) !== null && definitions.length < 10) {
        const term = match[1]?.trim()
        const definition = match[2]?.trim()

        if (term && definition && term.length < 100 && definition.length < 300) {
          definitions.push({
            term: this.cleanText(term),
            definition: this.cleanText(definition),
            confidence: this.calculateDefinitionConfidence(term, definition),
          })
        }
      }
    })

    return definitions.sort((a, b) => b.confidence - a.confidence).slice(0, 8)
  }

  identifyKeyConcepts(text) {
    const concepts = []
    const sentences = this.splitIntoSentences(text)

    sentences.forEach((sentence) => {
      const importance = this.calculateSentenceImportance(sentence)
      if (importance > 0.6) {
        concepts.push({
          concept: this.cleanText(sentence),
          importance,
          type: this.classifyConceptType(sentence),
        })
      }
    })

    return concepts.sort((a, b) => b.importance - a.importance).slice(0, 10)
  }

  calculateSentenceImportance(sentence) {
    const importantWords = [
      "important",
      "key",
      "main",
      "primary",
      "essential",
      "fundamental",
      "critical",
      "significant",
      "principle",
      "concept",
      "theory",
      "definition",
      "process",
      "method",
    ]
    const questionWords = ["what", "how", "why", "when", "where", "which"]

    let score = 0
    const lowerSentence = sentence.toLowerCase()

    // Boost for important keywords
    importantWords.forEach((word) => {
      if (lowerSentence.includes(word)) score += 0.2
    })

    // Boost for question-like sentences
    questionWords.forEach((word) => {
      if (lowerSentence.includes(word)) score += 0.1
    })

    // Boost for sentences with numbers or lists
    if (/\d+/.test(sentence) || /[:-]/.test(sentence)) score += 0.1

    // Penalty for very short or very long sentences
    if (sentence.length < 20 || sentence.length > 200) score -= 0.2

    return Math.max(0, Math.min(1, score))
  }

  classifyConceptType(sentence) {
    const lowerSentence = sentence.toLowerCase()

    if (
      lowerSentence.includes("definition") ||
      lowerSentence.includes("means") ||
      lowerSentence.includes("refers to")
    ) {
      return "definition"
    } else if (
      lowerSentence.includes("process") ||
      lowerSentence.includes("steps") ||
      lowerSentence.includes("method")
    ) {
      return "process"
    } else if (
      lowerSentence.includes("example") ||
      lowerSentence.includes("such as") ||
      lowerSentence.includes("like")
    ) {
      return "example"
    } else if (lowerSentence.includes("important") || lowerSentence.includes("key") || lowerSentence.includes("main")) {
      return "principle"
    }

    return "general"
  }

  generateSummary(sentences, keyTerms) {
    const topSentences = sentences
      .map((sentence) => ({
        text: sentence,
        score: this.calculateSentenceImportance(sentence),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.text)

    const topTerms = keyTerms.slice(0, 5).map((item) => item.term)

    return {
      keySentences: topSentences,
      mainTopics: topTerms,
      overview: `This content focuses on ${topTerms.slice(0, 3).join(", ")} and related concepts. ${topSentences[0] || "The material covers fundamental principles and applications."}`,
    }
  }

  generateFlashcardData(definitions, concepts, keyTerms) {
    const flashcards = []

    // Create flashcards from definitions
    definitions.forEach((def) => {
      flashcards.push({
        type: "definition",
        question: `What is ${def.term}?`,
        answer: def.definition,
        difficulty: "medium",
        category: "definitions",
      })
    })

    // Create flashcards from key concepts
    concepts.slice(0, 5).forEach((concept) => {
      if (concept.type === "principle") {
        flashcards.push({
          type: "concept",
          question: `Explain the key principle: ${this.extractMainSubject(concept.concept)}`,
          answer: concept.concept,
          difficulty: "hard",
          category: "principles",
        })
      }
    })

    // Create flashcards from key terms
    keyTerms.slice(0, 5).forEach((term) => {
      flashcards.push({
        type: "term",
        question: `Define or explain: ${term.term}`,
        answer: `${term.term} is a key concept that appears ${term.count} times in the material.`,
        difficulty: "easy",
        category: "vocabulary",
      })
    })

    return flashcards.slice(0, 15) // Limit to 15 flashcards per file
  }

  extractMainSubject(text) {
    const words = text.split(" ")
    return words.slice(0, 5).join(" ") + (words.length > 5 ? "..." : "")
  }

  cleanText(text) {
    return text
      .replace(/\s+/g, " ")
      .replace(/[^\w\s.,!?-]/g, "")
      .trim()
  }

  // Batch analysis for multiple files
  async analyzeMultipleFiles(files, progressCallback) {
    const results = []
    const total = files.length

    for (let i = 0; i < files.length; i++) {
      try {
        if (progressCallback) {
          progressCallback({
            current: i + 1,
            total,
            fileName: files[i].name,
            stage: "analyzing",
          })
        }

        const analysis = await this.analyzeFile(files[i])
        results.push(analysis)

        // Small delay to prevent UI blocking
        await new Promise((resolve) => setTimeout(resolve, 100))
      } catch (error) {
        console.error(`Failed to analyze ${files[i].name}:`, error)
        results.push({
          fileName: files[i].name,
          error: error.message,
          success: false,
        })
      }
    }

    return results
  }

  // Combine analysis from multiple files
  combineAnalyses(analyses) {
    const validAnalyses = analyses.filter((a) => !a.error)

    if (validAnalyses.length === 0) {
      return { error: "No files could be analyzed successfully" }
    }

    const combined = {
      totalFiles: validAnalyses.length,
      totalWordCount: validAnalyses.reduce((sum, a) => sum + (a.wordCount || 0), 0),
      totalReadingTime: validAnalyses.reduce((sum, a) => sum + (a.readingTime || 0), 0),
      allKeyTerms: [],
      allDefinitions: [],
      allConcepts: [],
      allFlashcards: [],
      overallSummary: "",
    }

    // Combine and deduplicate key terms
    const termMap = new Map()
    validAnalyses.forEach((analysis) => {
      analysis.keyTerms?.forEach((term) => {
        const existing = termMap.get(term.term)
        if (existing) {
          existing.count += term.count
          existing.importance = Math.max(existing.importance, term.importance)
        } else {
          termMap.set(term.term, { ...term })
        }
      })
    })

    combined.allKeyTerms = Array.from(termMap.values())
      .sort((a, b) => b.importance - a.importance)
      .slice(0, 30)

    // Combine definitions and concepts
    validAnalyses.forEach((analysis) => {
      if (analysis.definitions) combined.allDefinitions.push(...analysis.definitions)
      if (analysis.concepts) combined.allConcepts.push(...analysis.concepts)
      if (analysis.flashcardData) combined.allFlashcards.push(...analysis.flashcardData)
    })

    // Remove duplicates and sort
    combined.allDefinitions = this.removeDuplicateDefinitions(combined.allDefinitions)
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 20)

    combined.allConcepts = combined.allConcepts.sort((a, b) => b.importance - a.importance).slice(0, 25)

    combined.allFlashcards = this.removeDuplicateFlashcards(combined.allFlashcards).slice(0, 50)

    // Generate overall summary
    const topTopics = combined.allKeyTerms.slice(0, 5).map((t) => t.term)
    combined.overallSummary = `Analysis of ${combined.totalFiles} files covering ${topTopics.join(", ")} and related topics. Total content: ${combined.totalWordCount} words, estimated reading time: ${combined.totalReadingTime} minutes.`

    return combined
  }

  removeDuplicateDefinitions(definitions) {
    const seen = new Set()
    return definitions.filter((def) => {
      const key = def.term.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }

  removeDuplicateFlashcards(flashcards) {
    const seen = new Set()
    return flashcards.filter((card) => {
      const key = card.question.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }
}

// Export for use in other modules
window.ContentAnalysisEngine = ContentAnalysisEngine
