// Background script for Fiverr Email Scraper extension

// Listen for installation event
chrome.runtime.onInstalled.addListener(() => {
  console.log('Fiverr Email Scraper extension installed');
});

// Initialize extension data in storage
chrome.storage.local.set({ emails: [] }, () => {
  console.log('Email storage initialized');
});

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveEmails') {
    chrome.storage.local.set({ emails: request.emails }, () => {
      console.log('Emails saved to storage');
      sendResponse({ success: true });
    });
    return true; // Keep the message channel open for async response
  }
  
  if (request.action === 'getEmails') {
    chrome.storage.local.get(['emails'], (result) => {
      sendResponse({ emails: result.emails || [] });
    });
    return true; // Keep the message channel open for async response
  }
});