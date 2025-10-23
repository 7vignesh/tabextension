/**
 * Tab Summarizer - Popup Script
 * 
 * This script handles the popup UI and orchestrates the tab summarization process:
 * 1. Gets all open tabs
 * 2. Injects content script into each tab
 * 3. Extracts text content from each tab
 * 4. Generates AI-powered summaries using Google Gemini API
 * 5. Displays results in the popup
 */

// DOM elements
const tabListElement = document.getElementById('tabList');
const refreshBtn = document.getElementById('refreshBtn');

// Event listeners
document.addEventListener('DOMContentLoaded', loadTabs);
refreshBtn.addEventListener('click', () => {
  refreshBtn.disabled = true;
  loadTabs();
});

/**
 * Main function to load and summarize all tabs
 */
async function loadTabs() {
  try {
    // Show loading state
    tabListElement.innerHTML = '<div class="status"><div class="spinner"></div> Analyzing tabs...</div>';
    
    // Get all tabs in the current window
    const tabs = await chrome.tabs.query({ currentWindow: true });
    
    if (tabs.length === 0) {
      tabListElement.innerHTML = '<div class="status">No tabs found.</div>';
      return;
    }

    // Clear the list and prepare for new content
    tabListElement.innerHTML = '';

    // Process each tab
    for (const tab of tabs) {
      await processTab(tab);
    }

    // Re-enable refresh button
    refreshBtn.disabled = false;

  } catch (error) {
    console.error('Error loading tabs:', error);
    tabListElement.innerHTML = `<div class="status error">Error: ${error.message}</div>`;
    refreshBtn.disabled = false;
  }
}

/**
 * Process a single tab: create UI element, extract content, and summarize
 * @param {chrome.tabs.Tab} tab - The tab object to process
 */
async function processTab(tab) {
  // Create tab item element
  const tabItem = createTabElement(tab);
  tabListElement.appendChild(tabItem);

  // Skip special Chrome URLs that can't be accessed
  if (isSpecialUrl(tab.url)) {
    displayError(tabItem, 'Cannot access special Chrome pages');
    return;
  }

  try {
    // Extract content from the tab
    const content = await extractTabContent(tab.id);
    
    // Generate AI-powered summary from extracted content
    const summary = await generateAISummary(content);
    
    // Display the summary
    displaySummary(tabItem, summary);

  } catch (error) {
    console.error(`Error processing tab ${tab.id}:`, error);
    displayError(tabItem, `Could not generate summary: ${error.message}`);
  }
}

/**
 * Create the HTML element for a tab item
 * @param {chrome.tabs.Tab} tab - The tab object
 * @returns {HTMLElement} The created tab element
 */
function createTabElement(tab) {
  const tabItem = document.createElement('div');
  tabItem.className = 'tab-item';
  tabItem.style.cursor = 'pointer';
  tabItem.innerHTML = `
    <div class="tab-title">
      <img class="tab-favicon" src="${tab.favIconUrl || 'icon.png'}" alt="">
      <span>${escapeHtml(tab.title || 'Untitled')}</span>
    </div>
    <div class="tab-url">${escapeHtml(tab.url || '')}</div>
    <div class="tab-summary loading">
      <div class="spinner"></div> Extracting content...
    </div>
  `;
  
  // Add click event to switch to this tab
  tabItem.addEventListener('click', async () => {
    try {
      // Switch to the tab's window and activate the tab
      await chrome.tabs.update(tab.id, { active: true });
      await chrome.windows.update(tab.windowId, { focused: true });
      // Close the popup (optional - remove this line if you want popup to stay open)
      window.close();
    } catch (error) {
      console.error('Error switching to tab:', error);
    }
  });
  
  return tabItem;
}

/**
 * Extract text content from a tab by injecting a content script
 * @param {number} tabId - The ID of the tab
 * @returns {Promise<string>} The extracted text content
 */
async function extractTabContent(tabId) {
  try {
    // Inject and execute content script to extract page text
    const results = await chrome.scripting.executeScript({
      target: { tabId: tabId },
      func: extractPageContent
    });

    if (results && results[0] && results[0].result) {
      return results[0].result;
    }

    throw new Error('No content extracted');

  } catch (error) {
    throw new Error(`Failed to inject script: ${error.message}`);
  }
}

/**
 * Content script function that runs in the context of the web page
 * Extracts visible text content from the page body, focusing on main content
 * 
 * @returns {string} The first ~3000 characters of main content
 */
function extractPageContent() {
  // Try to find the main content area first
  let mainContent = null;
  
  // Common selectors for main content
  const contentSelectors = [
    'article',
    'main',
    '[role="main"]',
    '.main-content',
    '.content',
    '.post-content',
    '.article-content',
    '.entry-content',
    '#content',
    '#main-content'
  ];
  
  // Try each selector to find main content
  for (const selector of contentSelectors) {
    mainContent = document.querySelector(selector);
    if (mainContent && mainContent.innerText && mainContent.innerText.length > 200) {
      break;
    }
  }
  
  // If no main content found, use body but skip navigation
  if (!mainContent) {
    mainContent = document.body;
  }
  
  // Clone to avoid modifying the actual page
  const clonedContent = mainContent.cloneNode(true);
  
  // Remove unwanted elements
  const unwantedSelectors = [
    'script', 'style', 'noscript', 'iframe', 
    'nav', 'header', 'footer', 'aside',
    '.navigation', '.navbar', '.menu', '.sidebar',
    '.advertisement', '.ads', '.ad', '.cookie',
    '.social-share', '.related-posts', '.comments'
  ];
  
  unwantedSelectors.forEach(selector => {
    const elements = clonedContent.querySelectorAll(selector);
    elements.forEach(el => el.remove());
  });
  
  // Get text content
  let text = clonedContent.innerText || clonedContent.textContent || '';
  
  // Clean up whitespace and common junk
  text = text
    .replace(/\s+/g, ' ')
    .replace(/accept.*cookies?.*?(?=\.|$)/gi, '')
    .replace(/sign\s+in|log\s+in|subscribe|newsletter/gi, '')
    .trim();
  
  // Get first 3000 characters for better context
  return text.substring(0, 3000);
}

/**
 * Generate an AI-powered summary using Google Gemini API
 * 
 * @param {string} content - The extracted text content
 * @returns {Promise<string>} A concise AI-generated summary
 */
async function generateAISummary(content) {
  if (!content || content.trim().length === 0) {
    return 'No readable content found.';
  }

  // Check if API key is set
  if (!CONFIG || CONFIG.GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    return 'Please set your Gemini API key in config.js';
  }

  try {
    const apiUrl = `${CONFIG.GEMINI_API_URL}?key=${CONFIG.GEMINI_API_KEY}`;
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a helpful assistant that summarizes webpage content. Create a clear, informative summary in 2-3 concise sentences. Focus on the main topic and key points, not navigation or UI elements.\n\nPlease summarize the main content of this webpage:\n\n${content.substring(0, CONFIG.MAX_CONTENT_LENGTH)}`
          }]
        }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: CONFIG.MAX_SUMMARY_TOKENS
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'API request failed');
    }

    const data = await response.json();
    const summary = data.candidates[0]?.content?.parts[0]?.text?.trim() || 'No summary generated.';
    
    return summary;

  } catch (error) {
    console.error('Gemini API error:', error);
    // Fallback to simple summary if API fails
    return generateFallbackSummary(content);
  }
}

/**
 * Generate a simple fallback summary when API fails
 * @param {string} content - The extracted text content
 * @returns {string} A simple summary
 */
function generateFallbackSummary(content) {
  const cleanedContent = content
    .replace(/accept.*cookies?/gi, '')
    .replace(/sign\s+in|log\s+in|register|subscribe/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const sentences = cleanedContent.match(/[^.!?]+[.!?]+/g) || [];
  
  if (sentences.length === 0) {
    return cleanedContent.substring(0, 80).trim() + '...';
  }

  let summary = sentences[0]?.trim() || '';
  if (summary.length > 80) {
    summary = summary.substring(0, 80).trim() + '...';
  }

  return summary || 'No content available.';
}

/**
 * Generate a simple heuristic-based summary from text content
 * 
 * This is a basic implementation that extracts the first few sentences.
 * 
 * TODO: Replace this with AI-based summarization for better results.
 * Example integration point for OpenAI API:
 * - Send 'content' to OpenAI API
 * - Use model like GPT-3.5-turbo or GPT-4
 * - Prompt: "Summarize the following text in 2-3 sentences: {content}"
 * - Return the AI-generated summary
 * 
 * @param {string} content - The extracted text content
 * @returns {string} A 1 sentence summary
 */
function generateSummary(content) {
  if (!content || content.trim().length === 0) {
    return 'No readable content found.';
  }

  // Clean up common web junk (navigation, cookies notices, etc.)
  let cleanedContent = content
    .replace(/accept.*cookies?/gi, '')
    .replace(/sign\s+in|log\s+in|register|subscribe/gi, '')
    .replace(/menu|navigation|skip to|search/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Split into sentences (improved regex)
  const sentences = cleanedContent.match(/[^.!?]+[.!?]+/g) || [];
  
  if (sentences.length === 0) {
    // If no sentences found, return first 80 chars of cleaned content
    return cleanedContent.substring(0, 80).trim() + '...';
  }

  // Find the first meaningful sentence (longer than 20 chars, not just navigation)
  let summary = '';
  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (trimmed.length > 20 && !trimmed.match(/^(home|menu|click|welcome)/i)) {
      summary = trimmed;
      break;
    }
  }

  // Fallback to first sentence if no meaningful one found
  if (!summary) {
    summary = sentences[0].trim();
  }

  // Limit to 80 characters for conciseness
  if (summary.length > 80) {
    summary = summary.substring(0, 80).trim() + '...';
  }

  return summary;
}

/**
 * Display the summary in the tab item element
 * @param {HTMLElement} tabItem - The tab item element
 * @param {string} summary - The summary text to display
 */
function displaySummary(tabItem, summary) {
  const summaryElement = tabItem.querySelector('.tab-summary');
  summaryElement.className = 'tab-summary';
  summaryElement.textContent = summary;
}

/**
 * Display an error message in the tab item element
 * @param {HTMLElement} tabItem - The tab item element
 * @param {string} message - The error message to display
 */
function displayError(tabItem, message) {
  const summaryElement = tabItem.querySelector('.tab-summary');
  summaryElement.className = 'tab-summary error';
  summaryElement.textContent = message;
}

/**
 * Check if a URL is a special Chrome URL that can't be accessed
 * @param {string} url - The URL to check
 * @returns {boolean} True if it's a special URL
 */
function isSpecialUrl(url) {
  if (!url) return true;
  const specialPrefixes = ['chrome://', 'chrome-extension://', 'edge://', 'about:', 'view-source:'];
  return specialPrefixes.some(prefix => url.startsWith(prefix));
}

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} text - The text to escape
 * @returns {string} The escaped text
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
