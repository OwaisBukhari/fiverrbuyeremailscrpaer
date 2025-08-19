# Fiverr Email Scraper Chrome Extension

A Chrome extension that allows you to scrape emails from Fiverr seller reviews. The extension creates potential email addresses by appending "@gmail.com" to usernames found in review sections.

## Features

- Modern Material UI interface
- Navigate to specific Fiverr categories
- Scrape emails from seller reviews
- Download scraped emails as a text file
- Simple and intuitive user interface

## Installation

### Development Mode

1. Clone or download this repository
2. Install dependencies:
   ```
   npm install
   ```
3. Build the extension:
   ```
   npm run build
   ```
4. Open Chrome and navigate to `chrome://extensions/`
5. Enable "Developer mode" in the top right corner
6. Click "Load unpacked" and select the `dist` folder from this project

### Usage

1. Navigate to Fiverr.com
2. Browse to a seller's gig page with reviews
3. Click on the extension icon in your browser toolbar
4. Click the refresh icon to start scraping emails
5. Use the "Download Emails" button to save the scraped emails as a text file

## Development

- Run the development build with watch mode:
  ```
  npm run watch
  ```

## Technologies Used

- React
- Material UI
- Chrome Extension API
- Webpack

## Notes

- This extension creates potential email addresses by appending "@gmail.com" to usernames found in reviews
- The actual email addresses may not be accurate as they are generated based on usernames
- Use responsibly and respect privacy policies and terms of service