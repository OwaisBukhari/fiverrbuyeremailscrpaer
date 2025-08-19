// Content script that runs on Fiverr pages

// Function to extract emails from review sections
function scrapeEmails() {
  const emails = [];
  // Expanded selector list to target review elements across different Fiverr page layouts
  const reviewElements = document.querySelectorAll('.review-list .review-item-component-wrapper .review-item-component, .review-list .review-item-component, div.review-list li.review-item-component, .review-item, .review-card, [data-testid="review-card"], .review-list-container .review, .reviews-wrap .review, ._66nk3816s, div[class*="_66nk38"], div[class*="review"], div[class*="_78briq"], li.review-item-component');
  
  if (reviewElements.length === 0) {
    console.log('No review elements found on this page');
    // Try to find any review section to help with debugging
    const anyReviewSection = document.querySelector('.review-list, .reviews-wrap, .reviews-section, [data-testid="reviews-container"], div[class*="review"], div[class*="_66nk38"]');
    if (anyReviewSection) {
      console.log('Found review section but no individual reviews');
      console.log('Review section HTML:', anyReviewSection.outerHTML.substring(0, 500));
      
      // Check specifically for the structure mentioned by the user
      const reviewList = document.querySelector('.review-list');
      if (reviewList) {
        console.log('Found .review-list element');
        const wrappers = reviewList.querySelectorAll('.review-item-component-wrapper');
        console.log(`Found ${wrappers.length} .review-item-component-wrapper elements`);
        const components = reviewList.querySelectorAll('.review-item-component');
        console.log(`Found ${components.length} .review-item-component elements`);
      }
    }
    return { emails };
  }
  
  console.log(`Found ${reviewElements.length} review elements`);
  
  // Debug: Log the first few review elements
  for (let i = 0; i < Math.min(3, reviewElements.length); i++) {
    console.log(`Review element ${i} HTML:`, reviewElements[i].outerHTML.substring(0, 300));
  }
  
  // Process each review element
  reviewElements.forEach(review => {
    // First check for figure elements with title attribute containing username
    const figureElement = review.querySelector('figure[title]');
    if (figureElement && figureElement.getAttribute('title')) {
      const username = figureElement.getAttribute('title').trim();
      console.log('Found username from figure title:', username);
      const cleanUsername = username.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (cleanUsername) {
        const email = `${cleanUsername}@gmail.com`;
        if (!emails.includes(email)) {
          emails.push(email);
        }
        return;
      }
    }
    
    // Expanded selector list for username elements
    const usernameElement = review.querySelector(
      '.username, .reviewer-name, .display-name, .buyer-name, [data-testid="username"], .profile-name, .reviewer-username'
    );
    
    if (!usernameElement) {
      console.log('No username element found in review');
      // Try more specific selectors based on the HTML structure
      const specificUsernameElement = review.querySelector('p._5plgh7k._66nk381f9._66nk381cr._66nk388._66nk382, figcaption._5plgh7k._66nk387._66nk381fj._66nk381d1, figure[class*="_78briq"][title]');
      
      if (specificUsernameElement) {
        const username = specificUsernameElement.textContent.trim();
        if (username) {
          console.log('Found username with specific selector:', username);
          const cleanUsername = username.toLowerCase().replace(/[^a-z0-9]/g, '');
          if (cleanUsername) {
            const email = `${cleanUsername}@gmail.com`;
            if (!emails.includes(email)) {
              emails.push(email);
            }
          }
          return;
        }
      }
      
      // Try alternative selectors
      const allParagraphs = review.querySelectorAll('p');
      console.log(`Found ${allParagraphs.length} paragraph elements in review`);
      
      if (allParagraphs.length > 0) {
        // Log the first few paragraphs to see if they contain usernames
        for (let i = 0; i < Math.min(3, allParagraphs.length); i++) {
          console.log(`Paragraph ${i} text:`, allParagraphs[i].textContent);
          console.log(`Paragraph ${i} classes:`, allParagraphs[i].className);
        }
        
        // Try to find username in paragraphs
        for (const p of allParagraphs) {
          const text = p.textContent.trim();
          // Skip paragraphs with known non-username text and time elements
          if (text && !text.includes('@') && text.length < 50 && 
              !text.includes('Repeat Client') && 
              !text.includes('United States') &&
              !text.includes('Client') &&
              !text.includes('week ago') &&
              !text.includes('month ago') &&
              !text.includes('day ago') &&
              !text.includes('hour ago') &&
              !text.includes('minute ago') &&
              !text.includes('ago') &&
              !text.includes('seconds') &&
              !text.includes('minutes') &&
              !text.includes('hours') &&
              !text.includes('days') &&
              !text.includes('weeks') &&
              !text.includes('months') &&
              !p.closest('.country') &&
              !p.querySelector('time') &&
              !p.classList.contains('_66nk381ez') &&
              !p.classList.contains('_66nk381f4') &&
              !p.querySelector('time') &&
              !p.className.includes('_66nk381ez') &&
              !p.className.includes('_66nk382')) {
            console.log('Potential username found in paragraph:', text);
            const username = text;
            const cleanUsername = username.toLowerCase().replace(/[^a-z0-9]/g, '');
            if (cleanUsername) {
              const email = `${cleanUsername}@gmail.com`;
              if (!emails.includes(email)) {
                emails.push(email);
              }
            }
          }
        }
      }
      return;
    }
    
    const username = usernameElement.textContent.trim();
    if (!username) return;
    
    console.log('Found username:', username);
    console.log('Username element classes:', usernameElement.className);
    
    // Create email by appending @gmail.com to username
    // Remove spaces and special characters from username
    const cleanUsername = username
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
      
    if (cleanUsername) {
      const email = `${cleanUsername}@gmail.com`;
      if (!emails.includes(email)) {
        emails.push(email);
      }
    }
  });
  
  console.log(`Found ${emails.length} potential emails`);
  return { emails };
}

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'scrapeEmails') {
    const result = scrapeEmails();
    sendResponse(result);
  }
  return true; // Keep the message channel open for async response
});

// Log when content script is loaded
console.log('Fiverr Email Scraper content script loaded');