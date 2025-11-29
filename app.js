// Knowledge Base Agent - JavaScript

const { useState, useRef, useEffect } = React;

// Icon Components
const Icon = ({ name, className = "w-5 h-5" }) => {
  const icons = {
    upload: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>,
    send: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>,
    trash: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>,
    file: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
    loader: <svg className={`${className} animate-spin`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
    copy: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
    check: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>,
    alert: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    message: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    search: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
    moon: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>,
    sun: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
    refresh: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
  };
  return icons[name] || null;
};

const KnowledgeBaseAgent = () => {
  const [documents, setDocuments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [showHome, setShowHome] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Gemini API Configuration
  const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

  useEffect(() => {
    if (window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  // Clean and structure document content
  const cleanDocumentContent = (text) => {
    let cleaned = text
      .replace(/\s+/g, ' ')
      .replace(/\n+/g, '\n')
      .trim();
    
    const boilerplatePatterns = [
      /visvesvaraya technological university[^.]*\./gi,
      /submitted.*partial.*fulfillment[^.]*\./gi,
      /bachelor of engineering[^.]*\./gi,
      /under the guidance[^.]*\./gi,
      /belagavi\s*-?\s*\d+/gi,
      /\d{4}\s*-\s*\d{4}/g,
    ];
    
    boilerplatePatterns.forEach(pattern => {
      cleaned = cleaned.replace(pattern, '');
    });
    
    return cleaned.trim();
  };

  // Call Gemini API for intelligent responses
  const callGeminiAPI = async (question, context, fullDocContent) => {
    const cleanedContent = cleanDocumentContent(fullDocContent || context);
    
    const prompt = `You are an intelligent document analysis assistant. Carefully read and understand the following document content, then answer the user's question accurately and comprehensively.

=== DOCUMENT CONTENT START ===
${cleanedContent}
=== DOCUMENT CONTENT END ===

USER'S QUESTION: "${question}"

INSTRUCTIONS FOR YOUR RESPONSE:
1. Analyze the ENTIRE document content provided above
2. Provide a clear, well-structured answer based ONLY on information found in the document
3. If asking about "main topics" or "summary", identify and list ALL major themes, skills, experiences, or sections mentioned
4. Use bullet points (•) for lists and organize information logically
5. For resumes/CVs: Extract education, skills, experience, projects, and achievements
6. For technical documents: Explain concepts clearly
7. If information is not found in the document, say so clearly
8. Be comprehensive but concise

YOUR ANSWER:`;

    const apiKeys = [
      'AIzaSyBHkH1gGzpLBxVLrYsmIU3cWYPGJnxPOpo',
      'AIzaSyD-1qHPzWcCQXTMcM0hl8fOsOQ1ggzMXl0'
    ];

    for (const apiKey of apiKeys) {
      try {
        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }],
            generationConfig: {
              temperature: 0.1,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 4096,
            },
            safetySettings: [
              { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
              { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
              { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
              { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
            ]
          })
        });

        if (response.ok) {
          const data = await response.json();
          
          if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            const aiResponse = data.candidates[0].content.parts[0].text;
            console.log('Gemini API Response received successfully');
            return aiResponse;
          }
        }
      } catch (error) {
        console.log('API key failed, trying next...', error.message);
      }
    }
    
    console.log('All API keys failed, using local extraction');
    return generateSmartLocalAnswer(question, fullDocContent || context);
  };

  // Intelligent local answer generation when API fails
  const generateSmartLocalAnswer = (question, content) => {
    const questionLower = question.toLowerCase();
    const cleanContent = cleanDocumentContent(content);
    
    const isSkillsQuestion = /skill|技能|abilities|competenc|proficien|know|technolog/i.test(questionLower);
    const isEducationQuestion = /education|degree|university|college|school|study|学历/i.test(questionLower);
    const isExperienceQuestion = /experience|work|job|intern|project|employ/i.test(questionLower);
    const isSummaryQuestion = /main|topic|summary|summar|overview|about|discuss|cover|what is|what are/i.test(questionLower);
    
    let answer = "";
    
    if (isSkillsQuestion) {
      answer = extractSkills(cleanContent);
    } else if (isEducationQuestion) {
      answer = extractEducation(cleanContent);
    } else if (isExperienceQuestion) {
      answer = extractExperience(cleanContent);
    } else if (isSummaryQuestion) {
      answer = generateDocumentSummary(cleanContent);
    } else {
      answer = searchAndExtract(questionLower, cleanContent);
    }
    
    return answer || "I couldn't find specific information related to your question. Please try asking in a different way.";
  };

  // Extract skills from document
  const extractSkills = (content) => {
    const skillPatterns = [
      /(?:technical\s*)?skills?\s*[:\-]?\s*([^.]*(?:python|javascript|java|react|html|css|sql|power\s*bi|pandas|numpy|tensorflow|django|node|angular|vue|mongodb|mysql|git|docker|aws|azure)[^.]*)/gi,
      /languages?\s*[:\-]?\s*([^.]*)/gi,
      /(?:data\s*)?tools?\s*[:\-]?\s*([^.]*)/gi,
      /development\s*[:\-]?\s*([^.]*)/gi,
      /frameworks?\s*[:\-]?\s*([^.]*)/gi,
    ];
    
    let skills = new Set();
    skillPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) {
        matches.forEach(m => {
          const cleaned = m.replace(/^[^:]*:\s*/, '').trim();
          if (cleaned.length > 5 && cleaned.length < 200) {
            skills.add(cleaned);
          }
        });
      }
    });
    
    const commonSkills = ['Python', 'JavaScript', 'React', 'HTML', 'CSS', 'SQL', 'Power BI', 'Pandas', 'NumPy', 'TensorFlow', 'Django', 'Node.js', 'Git', 'MySQL', 'MongoDB', 'Scikit-learn', 'Matplotlib', 'Machine Learning', 'Deep Learning', 'Data Analysis'];
    commonSkills.forEach(skill => {
      if (content.toLowerCase().includes(skill.toLowerCase())) {
        skills.add(skill);
      }
    });
    
    if (skills.size > 0) {
      let answer = "📋 **Skills found in the document:**\n\n";
      Array.from(skills).forEach((skill, idx) => {
        answer += `• ${skill}\n`;
      });
      return answer;
    }
    return "";
  };

  // Extract education from document
  const extractEducation = (content) => {
    const educationPatterns = [
      /(?:education|qualification)[^]*?(?=experience|skill|project|$)/gi,
      /(?:b\.?e\.?|b\.?tech|bachelor|master|m\.?tech|phd|diploma)[^.]*\./gi,
      /(?:university|college|institute|school)[^.]*\./gi,
      /cgpa\s*[:\-]?\s*[\d.]+/gi,
      /percentage\s*[:\-]?\s*[\d.]+%?/gi,
    ];
    
    let education = [];
    educationPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) {
        matches.forEach(m => {
          const cleaned = m.trim();
          if (cleaned.length > 10 && cleaned.length < 300 && !education.includes(cleaned)) {
            education.push(cleaned);
          }
        });
      }
    });
    
    if (education.length > 0) {
      let answer = "📋 **Education details found:**\n\n";
      education.slice(0, 5).forEach((edu, idx) => {
        answer += `${idx + 1}. ${edu}\n\n`;
      });
      return answer;
    }
    return "";
  };

  // Extract experience/projects from document
  const extractExperience = (content) => {
    const expPatterns = [
      /(?:experience|internship|project)[^]*?(?=education|skill|$)/gi,
      /(?:intern|worked|developed|built|created|implemented)[^.]*\./gi,
      /(?:project|application|system|website|platform)[^.]*\./gi,
    ];
    
    let experiences = [];
    expPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) {
        matches.forEach(m => {
          const cleaned = m.trim();
          if (cleaned.length > 20 && cleaned.length < 400 && !experiences.some(e => e.includes(cleaned.slice(0, 50)))) {
            experiences.push(cleaned);
          }
        });
      }
    });
    
    if (experiences.length > 0) {
      let answer = "📋 **Experience/Projects found:**\n\n";
      experiences.slice(0, 6).forEach((exp, idx) => {
        answer += `${idx + 1}. ${exp}\n\n`;
      });
      return answer;
    }
    return "";
  };

  // Generate document summary
  const generateDocumentSummary = (content) => {
    const sections = {
      education: extractEducation(content),
      skills: extractSkills(content),
      experience: extractExperience(content),
    };
    
    let answer = "📋 **Document Summary:**\n\n";
    
    if (content.toLowerCase().includes('education') || content.toLowerCase().includes('skill') || content.toLowerCase().includes('experience')) {
      answer += "This appears to be a **Resume/CV** containing:\n\n";
      
      if (sections.education) {
        answer += "**📚 Education:**\n" + sections.education.replace(/📋.*?\n\n/, '') + "\n";
      }
      
      if (sections.skills) {
        answer += "**💻 Technical Skills:**\n" + sections.skills.replace(/📋.*?\n\n/, '') + "\n";
      }
      
      if (sections.experience) {
        answer += "**💼 Experience/Projects:**\n" + sections.experience.replace(/📋.*?\n\n/, '') + "\n";
      }
    } else {
      const sentences = content.match(/[^.!?]+[.!?]+/g) || [];
      const importantSentences = sentences
        .filter(s => s.length > 30 && s.length < 300)
        .slice(0, 10);
      
      answer += "**Main content from the document:**\n\n";
      importantSentences.forEach((s, idx) => {
        answer += `${idx + 1}. ${s.trim()}\n\n`;
      });
    }
    
    return answer;
  };

  // Search and extract relevant content
  const searchAndExtract = (question, content) => {
    const keywords = question
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(w => w.length > 3);
    
    const sentences = content.match(/[^.!?]+[.!?]+/g) || [];
    
    const scored = sentences.map(s => {
      let score = 0;
      const sLower = s.toLowerCase();
      keywords.forEach(kw => {
        if (sLower.includes(kw.toLowerCase())) score += 10;
      });
      if (s.length > 40 && s.length < 300) score += 5;
      return { text: s.trim(), score };
    });
    
    const relevant = scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
    
    if (relevant.length > 0) {
      let answer = "📋 **Relevant information found:**\n\n";
      relevant.forEach((item, idx) => {
        answer += `${idx + 1}. ${item.text}\n\n`;
      });
      return answer;
    }
    
    return "";
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem('theme', !darkMode ? 'dark' : 'light');
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // Improved text chunking with overlap for better context
  const chunkText = (text, chunkSize = 800, overlap = 150) => {
    let cleanedText = text
      .replace(/\s+/g, ' ')
      .replace(/\.{2,}/g, '.')
      .trim();
    
    const chunks = [];
    const sentences = cleanedText.match(/[^.!?\n]+[.!?\n]+/g) || [cleanedText];
    let currentChunk = '';
    
    for (const sentence of sentences) {
      const trimmedSentence = sentence.trim();
      if (trimmedSentence.length < 10) continue;
      
      if ((currentChunk + trimmedSentence).length > chunkSize && currentChunk.length > 0) {
        chunks.push(currentChunk.trim());
        const words = currentChunk.split(' ');
        const overlapWords = words.slice(-Math.floor(overlap / 5)).join(' ');
        currentChunk = overlapWords + ' ' + trimmedSentence;
      } else {
        currentChunk += ' ' + trimmedSentence;
      }
    }
    
    if (currentChunk.trim().length > 20) {
      chunks.push(currentChunk.trim());
    }
    
    if (chunks.length === 0) {
      for (let i = 0; i < cleanedText.length; i += chunkSize - overlap) {
        const chunk = cleanedText.slice(i, i + chunkSize).trim();
        if (chunk.length > 20) chunks.push(chunk);
      }
    }
    
    return chunks;
  };

  // Check if text is boilerplate/metadata
  const isBoilerplate = (text) => {
    const boilerplatePatterns = [
      /visvesvaraya technological university/i,
      /submitted.*partial.*fulfillment/i,
      /bachelor of engineering/i,
      /under the guidance/i,
      /submitted by/i,
      /a report on/i,
      /certificate/i,
      /declaration/i,
      /acknowledgement/i,
      /table of contents/i,
      /list of figures/i,
      /list of tables/i,
      /^\d+\s*$/,
      /page\s*\d+/i,
      /^\s*\d{4}\s*-\s*\d{4}\s*$/,
      /belagavi.*\d{6}/i,
      /institute of technology/i,
      /prof\./i,
      /department of/i,
    ];
    
    for (const pattern of boilerplatePatterns) {
      if (pattern.test(text)) return true;
    }
    
    const upperCount = (text.match(/[A-Z]/g) || []).length;
    const lowerCount = (text.match(/[a-z]/g) || []).length;
    if (upperCount > lowerCount * 2 && text.length < 100) return true;
    
    if (text.split(/\s+/).length < 8) return true;
    
    return false;
  };

  const extractTextFromPDF = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = async function(e) {
        try {
          const typedArray = new Uint8Array(e.target.result);
          const pdf = await window.pdfjsLib.getDocument(typedArray).promise;
          let fullText = '';
          
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n\n';
          }
          
          resolve(fullText);
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read PDF file'));
      reader.readAsArrayBuffer(file);
    });
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    setProcessing(true);
    setUploadProgress(`Uploading ${files.length} file(s)...`);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setUploadProgress(`Processing ${file.name} (${i + 1}/${files.length})...`);
      
      try {
        let text = '';
        const fileType = file.name.split('.').pop().toLowerCase();
        
        if (fileType === 'pdf') {
          setUploadProgress(`Extracting text from ${file.name}...`);
          text = await extractTextFromPDF(file);
        } else {
          text = await file.text();
        }
        
        if (!text || text.trim().length === 0) {
          alert(`No text content found in ${file.name}`);
          continue;
        }
        
        setUploadProgress(`Creating chunks for ${file.name}...`);
        const chunks = chunkText(text);
        
        const newDoc = {
          id: Date.now() + Math.random(),
          name: file.name,
          size: file.size,
          uploadDate: new Date().toISOString(),
          content: text,
          chunks: chunks,
          type: fileType
        };

        setDocuments(prev => [...prev, newDoc]);
        setUploadProgress(`✓ ${file.name} uploaded successfully!`);
      } catch (error) {
        console.error('Error processing file:', error);
        alert(`Error processing ${file.name}: ${error.message}`);
      }
    }

    setProcessing(false);
    setUploadProgress('');
    e.target.value = '';
  };

  const deleteDocument = (id) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  // Simple stemming function
  const stem = (word) => {
    word = word.toLowerCase();
    const suffixes = ['ing', 'ed', 'es', 's', 'tion', 'ment', 'ness', 'able', 'ible', 'ly', 'ity'];
    for (const suffix of suffixes) {
      if (word.endsWith(suffix) && word.length > suffix.length + 2) {
        return word.slice(0, -suffix.length);
      }
    }
    return word;
  };

  // Extract key terms
  const extractKeyTerms = (question) => {
    const stopWords = new Set(['what', 'how', 'when', 'where', 'who', 'why', 'which', 'does', 'did', 'do', 'is', 'are', 'was', 'were', 'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'this', 'that', 'these', 'those', 'document', 'documents', 'explain', 'explains', 'show', 'shows', 'tell', 'tells', 'say', 'says', 'can', 'could', 'would', 'should', 'may', 'might', 'will', 'shall', 'have', 'has', 'had', 'been', 'being', 'be', 'it', 'its', 'they', 'them', 'their', 'we', 'our', 'you', 'your', 'i', 'me', 'my', 'he', 'she', 'him', 'her', 'his', 'please', 'also', 'just', 'only', 'more', 'most', 'some', 'any', 'all', 'each', 'every', 'both', 'few', 'many', 'much', 'such', 'no', 'not', 'very', 'too', 'so', 'than', 'then', 'now', 'here', 'there', 'main', 'topics', 'discussed', 'summary', 'summarize', 'overview']);
    
    const words = question.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !stopWords.has(w));
    
    const terms = [];
    words.forEach(word => {
      terms.push({ term: word, weight: 2 });
      const stemmed = stem(word);
      if (stemmed !== word && stemmed.length > 2) {
        terms.push({ term: stemmed, weight: 1 });
      }
    });
    
    return terms;
  };

  // Detect if question is asking for summary/overview
  const isSummaryQuestion = (question) => {
    const summaryPatterns = [
      /main\s*(topics?|points?|ideas?|themes?)/i,
      /what\s*(is|are)\s*(this|the)\s*(document|paper|report|article)/i,
      /summarize/i,
      /summary/i,
      /overview/i,
      /about\s*what/i,
      /what.*about/i,
      /key\s*(points?|findings?|concepts?)/i,
      /discussed/i,
      /covered/i,
      /explain.*document/i,
    ];
    return summaryPatterns.some(p => p.test(question));
  };

  // Find relevant chunks from documents
  const findRelevantChunks = (question, topK = 20) => {
    if (documents.length === 0) return [];

    const allChunks = [];
    documents.forEach(doc => {
      doc.chunks.forEach((chunk, idx) => {
        if (!isBoilerplate(chunk) && chunk.length > 50) {
          allChunks.push({
            text: chunk,
            docName: doc.name,
            docId: doc.id,
            chunkIndex: idx
          });
        }
      });
    });

    const keyTerms = extractKeyTerms(question);
    const isSummary = isSummaryQuestion(question);
    
    if (isSummary || keyTerms.length === 0) {
      const scored = allChunks.map(chunk => {
        let score = 0;
        score += Math.min(chunk.text.length / 10, 50);
        
        if (/\b(is|are|refers to|defined as|means|involves|includes|provides|describes|explains)\b/i.test(chunk.text)) {
          score += 30;
        }
        
        const numberRatio = (chunk.text.match(/\d/g) || []).length / chunk.text.length;
        if (numberRatio > 0.15) score -= 20;
        
        return { ...chunk, score };
      });
      
      return scored.sort((a, b) => b.score - a.score).slice(0, topK);
    }

    const scored = allChunks.map(chunk => {
      const chunkLower = chunk.text.toLowerCase();
      let score = 0;
      let matchedTerms = new Set();

      keyTerms.forEach(({ term, weight }) => {
        const exactRegex = new RegExp(`\\b${term}\\b`, 'gi');
        const exactMatches = chunkLower.match(exactRegex);
        if (exactMatches) {
          score += exactMatches.length * 15 * weight;
          matchedTerms.add(term);
        }
        
        if (chunkLower.includes(term)) {
          score += 5 * weight;
          matchedTerms.add(term);
        }
      });

      const coverageBonus = matchedTerms.size * matchedTerms.size * 10;
      score += coverageBonus;

      if (chunk.text.length > 150 && chunk.text.length < 800) {
        score += 5;
      }

      return { ...chunk, score, matchedTerms: matchedTerms.size };
    });

    return scored
      .filter(c => c.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  };

  const askQuestion = async () => {
    if (!query.trim()) return;

    if (documents.length === 0) {
      alert('Please upload documents first!');
      return;
    }

    setLoading(true);
    const userMessage = { role: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    const currentQuery = query;
    setQuery('');

    try {
      const fullDocContent = documents.map(doc => {
        return `=== Document: ${doc.name} ===\n${doc.content}`;
      }).join('\n\n');

      const relevantChunks = findRelevantChunks(currentQuery);
      
      const chunkContext = relevantChunks
        .map(chunk => chunk.text)
        .join('\n\n');

      const aiResponse = await callGeminiAPI(currentQuery, chunkContext, fullDocContent);
      
      const uniqueSources = [];
      const seenDocs = new Set();
      documents.forEach(doc => {
        if (!seenDocs.has(doc.name)) {
          seenDocs.add(doc.name);
          const preview = doc.content.slice(0, 200).replace(/\s+/g, ' ').trim();
          uniqueSources.push({ 
            name: doc.name, 
            text: preview + '...'
          });
        }
      });

      const assistantMessage = {
        role: 'assistant',
        content: aiResponse,
        sources: uniqueSources.slice(0, 3)
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Error generating answer: ${error.message}`,
        error: true
      }]);
    }

    setLoading(false);
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const retryQuestion = (question) => {
    setQuery(question);
  };

  const clearChat = () => {
    setMessages([]);
  };

  if (showHome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-3 xs:p-4 sm:p-6 safe-area-padding">
        <div className="max-w-5xl w-full text-center">
          <div className="mb-6 sm:mb-8 animate-fade-in">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl opacity-40"></div>
                <div className="relative bg-white px-5 py-4 xs:px-6 xs:py-5 sm:px-8 sm:py-6 rounded-xl sm:rounded-2xl shadow-2xl">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="text-3xl xs:text-4xl sm:text-5xl">🧠</div>
                    <div className="flex flex-col">
                      <span className="text-lg xs:text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">KB</span>
                      <span className="text-[10px] xs:text-xs font-semibold text-gray-500 tracking-widest">AGENT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 sm:mb-4 tracking-tight px-2">
              Knowledge Base Agent
            </h1>
            <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-blue-200 mb-2 font-medium px-2">
              Your Intelligent Document Assistant
            </p>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto px-4">
              Upload, analyze, and get instant answers from your documents with advanced AI-powered insights
            </p>

            <button
              onClick={() => setShowHome(false)}
              className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 xs:px-10 xs:py-5 sm:px-12 sm:py-6 rounded-lg sm:rounded-xl text-base xs:text-lg sm:text-xl font-bold shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 sm:gap-3 mx-auto mb-8 sm:mb-12 md:mb-16 cursor-pointer"
            >
              Get Started
              <Icon name="send" className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12 px-2">
            <div className="bg-white/5 backdrop-blur-lg rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 border border-white/10 hover:border-blue-400/50 active:border-blue-400/50 transition-all">
              <div className="bg-blue-500/20 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Icon name="upload" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-300" />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-1 sm:mb-2">Multi-Format Support</h3>
              <p className="text-slate-300 text-xs sm:text-sm">Upload PDF, TXT, and Markdown files seamlessly</p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 border border-white/10 hover:border-cyan-400/50 active:border-cyan-400/50 transition-all">
              <div className="bg-cyan-500/20 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Icon name="search" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-cyan-300" />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-1 sm:mb-2">AI-Powered Search</h3>
              <p className="text-slate-300 text-xs sm:text-sm">Advanced AI for accurate content analysis</p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 border border-white/10 hover:border-blue-400/50 active:border-blue-400/50 transition-all sm:col-span-2 md:col-span-1">
              <div className="bg-blue-500/20 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Icon name="message" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-300" />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-1 sm:mb-2">Smart Answers</h3>
              <p className="text-slate-300 text-xs sm:text-sm">Intelligent responses with source citations</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 text-slate-400 text-xs sm:text-sm flex-wrap px-4">
            <span className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse"></div>
              AI Powered
            </span>
            <span className="hidden xs:inline">•</span>
            <span>Free to Use</span>
            <span>•</span>
            <span>No Setup Required</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'} p-2 xs:p-3 sm:p-4 transition-colors duration-300 safe-area-padding`}>
      <div className="max-w-7xl mx-auto">
        <div className={`${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'} rounded-lg shadow-lg p-3 xs:p-4 sm:p-6 mb-3 xs:mb-4 sm:mb-6`}>
          <div className="flex items-center justify-between flex-wrap gap-2 xs:gap-3">
            <div className="flex items-center gap-2 xs:gap-3 flex-1 min-w-0">
              <div className="relative hidden sm:block flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur-lg opacity-30"></div>
                <div className={`relative ${darkMode ? 'bg-gray-700' : 'bg-white'} border-2 ${darkMode ? 'border-gray-600' : 'border-gray-100'} px-3 py-2 md:px-4 md:py-3 rounded-xl shadow-lg`}>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl md:text-3xl">🧠</div>
                    <div className="flex flex-col">
                      <span className="text-base md:text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">KB</span>
                      <span className={`text-[10px] md:text-xs font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'} tracking-widest -mt-1`}>AGENT</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-2xl sm:hidden flex-shrink-0">🧠</div>
              <div className="min-w-0">
                <h1 className={`text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} truncate`}>Knowledge Base Agent</h1>
                <p className={`text-xs xs:text-sm sm:text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'} truncate`}>Upload • Analyze • Get Instant Answers</p>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`p-2.5 xs:p-3 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'} transition-all cursor-pointer flex-shrink-0`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Icon name="sun" className="w-5 h-5" /> : <Icon name="moon" className="w-5 h-5" />}
            </button>
          </div>
          
          {uploadProgress && (
            <div className={`mt-4 p-3 ${darkMode ? 'bg-blue-900/50 border-blue-700' : 'bg-blue-50 border-blue-200'} border rounded-lg flex items-center gap-2`}>
              <Icon name="loader" className="w-4 h-4 text-blue-600" />
              <span className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>{uploadProgress}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className={`lg:col-span-1 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'} rounded-lg shadow-lg p-4 sm:p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} flex items-center gap-2`}>
                <Icon name="file" className="w-5 h-5" />
                <span className="hidden sm:inline">Documents</span> ({documents.length})
              </h2>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".txt,.md,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={processing}
                className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition cursor-pointer"
                title="Upload documents"
              >
                {processing ? <Icon name="loader" className="w-5 h-5" /> : <Icon name="upload" className="w-5 h-5" />}
              </button>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {documents.length === 0 ? (
                <div className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <Icon name="file" className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="font-medium">No documents uploaded</p>
                  <p className="text-sm mt-1">Click + to upload .txt, .md or .pdf files</p>
                  <div className={`mt-4 text-xs text-left ${darkMode ? 'bg-blue-900/30 border-blue-800' : 'bg-blue-50'} p-3 rounded-lg border ${darkMode ? 'border-blue-800' : 'border-blue-100'}`}>
                    <p className={`font-semibold ${darkMode ? 'text-blue-300' : 'text-blue-800'} mb-1`}>💡 Tips:</p>
                    <p className={darkMode ? 'text-blue-200' : 'text-blue-700'}>• Upload PDF, text or markdown files</p>
                    <p className={darkMode ? 'text-blue-200' : 'text-blue-700'}>• Ask specific questions</p>
                    <p className={darkMode ? 'text-blue-200' : 'text-blue-700'}>• AI analyzes your docs automatically</p>
                  </div>
                </div>
              ) : (
                documents.map(doc => (
                  <div key={doc.id} className={`p-3 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} rounded-lg border hover:border-indigo-300 transition flex items-center justify-between`}>
                    <div className="flex-1 min-w-0">
                      <p className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'} truncate flex items-center gap-2`}>
                        <Icon name="file" className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                        <span className="truncate">{doc.name}</span>
                      </p>
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
                        {(doc.size / 1024).toFixed(1)} KB • {doc.chunks.length} chunks
                      </p>
                    </div>
                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className={`p-2 text-red-600 ${darkMode ? 'hover:bg-red-900/30' : 'hover:bg-red-50'} rounded transition cursor-pointer`}
                      title="Delete document"
                    >
                      <Icon name="trash" className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className={`lg:col-span-2 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'} rounded-lg shadow-lg flex flex-col h-[450px] xs:h-[500px] sm:h-[550px] md:h-[600px]`}>
            <div className={`p-3 sm:p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center justify-between`}>
              <h2 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} flex items-center gap-2`}>
                <Icon name="message" className="w-5 h-5" />
                <span className="hidden sm:inline">Ask Questions</span>
                <span className="sm:hidden">Chat</span>
              </h2>
              {messages.length > 0 && (
                <button
                  onClick={clearChat}
                  className={`text-sm px-3 py-1 ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'} rounded transition cursor-pointer`}
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4">
              {messages.length === 0 ? (
                <div className={`text-center py-12 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <Icon name="search" className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-4 opacity-30" />
                  <p className="text-base sm:text-lg font-medium mb-2">Ask me anything about your documents!</p>
                  <div className={`text-xs sm:text-sm mt-4 space-y-2 max-w-md mx-auto px-4`}>
                    <div className={`${darkMode ? 'bg-indigo-900/30 border-indigo-800' : 'bg-indigo-50'} p-3 rounded-lg text-left border ${darkMode ? 'border-indigo-800' : 'border-indigo-100'}`}>
                      <p className={`font-semibold ${darkMode ? 'text-indigo-300' : 'text-indigo-800'} mb-1`}>📝 Example Questions:</p>
                      <p className={darkMode ? 'text-indigo-200' : 'text-indigo-700'}>"What are the main topics discussed?"</p>
                      <p className={darkMode ? 'text-indigo-200' : 'text-indigo-700'}>"Summarize the key findings"</p>
                      <p className={darkMode ? 'text-indigo-200' : 'text-indigo-700'}>"What does the document say about [topic]?"</p>
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-full sm:max-w-3xl ${msg.role === 'user' ? 'bg-indigo-600 text-white' : msg.error ? `${darkMode ? 'bg-red-900/30 border-red-800' : 'bg-red-50 border-red-200'} border` : `${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`} rounded-lg p-3 sm:p-4 shadow`}>
                      {msg.error && <Icon name="alert" className="w-5 h-5 text-red-600 mb-2" />}
                      <p className={`whitespace-pre-wrap text-sm sm:text-base break-words ${msg.error ? 'text-red-800' : msg.role === 'user' ? 'text-white' : darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                        {msg.content}
                      </p>
                      
                      {msg.sources && msg.sources.length > 0 && (
                        <div className={`mt-3 pt-3 border-t ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                          <p className={`text-xs sm:text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2 flex items-center gap-1`}>
                            <Icon name="file" className="w-4 h-4" />
                            Sources:
                          </p>
                          <div className="space-y-2">
                            {msg.sources.map((source, i) => (
                              <div key={i} className={`text-xs ${darkMode ? 'bg-gray-600 border-gray-500' : 'bg-white border-gray-200'} p-2 rounded border`}>
                                <p className="font-semibold text-indigo-600 mb-1 truncate">{source.name}</p>
                                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} line-clamp-2`}>{source.text}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {msg.role === 'assistant' && !msg.error && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            onClick={() => copyToClipboard(msg.content, idx)}
                            className={`text-xs flex items-center gap-1 px-2 py-1 rounded ${darkMode ? 'bg-gray-600 hover:bg-gray-500 text-gray-200' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} transition cursor-pointer`}
                          >
                            {copiedId === idx ? <Icon name="check" className="w-3 h-3" /> : <Icon name="copy" className="w-3 h-3" />}
                            {copiedId === idx ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      )}
                      
                      {msg.role === 'user' && (
                        <button
                          onClick={() => retryQuestion(msg.content)}
                          className="mt-2 text-xs flex items-center gap-1 text-indigo-200 hover:text-white transition cursor-pointer"
                        >
                          <Icon name="refresh" className="w-3 h-3" />
                          Retry
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
              {loading && (
                <div className="flex justify-start">
                  <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg p-4 flex items-center gap-2`}>
                    <Icon name="loader" className="w-5 h-5 text-indigo-600" />
                    <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Analyzing with AI...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className={`p-3 sm:p-4 border-t ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-gray-50'}`}>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !loading && askQuestion()}
                  placeholder={documents.length === 0 ? "Upload documents to start..." : "Ask a question..."}
                  disabled={loading || documents.length === 0}
                  className={`flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border ${darkMode ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none disabled:bg-gray-100 disabled:cursor-not-allowed transition`}
                />
                <button
                  onClick={askQuestion}
                  disabled={loading || !query.trim() || documents.length === 0}
                  className="px-4 sm:px-6 py-2 sm:py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center gap-2 font-medium cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Icon name="loader" className="w-4 sm:w-5 h-4 sm:h-5" />
                      <span className="hidden sm:inline">Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Icon name="send" className="w-4 sm:w-5 h-4 sm:h-5" />
                      <span className="hidden sm:inline">Send</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Render the app
ReactDOM.createRoot(document.getElementById('root')).render(<KnowledgeBaseAgent />);