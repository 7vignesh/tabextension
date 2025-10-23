/**
 * Configuration file for Tab Summarizer Extension
 * 
 * Instructions to get your Google Gemini API key:
 * 1. Go to https://makersuite.google.com/app/apikey
 * 2. Sign in with your Google account
 * 3. Click "Create API Key"
 * 4. Copy the key and paste it below (replace 'YOUR_API_KEY_HERE')
 * 5. Save this file AS config.js (remove .example)
 * 6. Reload the extension
 * 
 * IMPORTANT: Keep this API key secret! Don't share it publicly.
 * Gemini API is FREE with generous limits!
 */

const CONFIG = {
  // Replace this with your actual Gemini API key
  GEMINI_API_KEY: 'YOUR_API_KEY_HERE',
  
  // Gemini API endpoint
  GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
  
  // Model to use for summarization
  MODEL: 'gemini-1.5-flash',
  
  // Maximum characters to send to API
  MAX_CONTENT_LENGTH: 3000,
  
  // Maximum tokens for summary response
  MAX_SUMMARY_TOKENS: 100
};
