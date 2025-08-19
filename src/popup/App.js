import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  CircularProgress, 
  List, 
  ListItem, 
  ListItemText, 
  Divider, 
  Paper, 
  AppBar, 
  Toolbar, 
  IconButton,
  Tabs,
  Tab,
  Alert,
  Snackbar
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import RefreshIcon from '@mui/icons-material/Refresh';
import EmailIcon from '@mui/icons-material/Email';

const FIVERR_CATEGORIES = [
  { id: 'graphics-design', name: 'Graphics & Design' },
  { id: 'online-marketing', name: 'Digital Marketing' },
  { id: 'writing-translation', name: 'Writing & Translation' },
  { id: 'video-animation', name: 'Video & Animation' },
  { id: 'music-audio', name: 'Music & Audio' },
  { id: 'programming-tech', name: 'Programming & Tech' },
  { id: 'business', name: 'Business' },
  { id: 'lifestyle', name: 'Lifestyle' },
];

function App() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  useEffect(() => {
    // Check if we're on a Fiverr page
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const currentUrl = tabs[0].url;
      if (!currentUrl.includes('fiverr.com')) {
        setStatus({
          type: 'error',
          message: 'Please navigate to Fiverr.com to use this extension'
        });
      }
    });
  }, []);

  const handleCategoryChange = (event, newValue) => {
    setSelectedCategory(newValue);
  };

  const navigateToCategory = () => {
    const category = FIVERR_CATEGORIES[selectedCategory];
    chrome.tabs.update({ 
      url: `https://www.fiverr.com/categories/${category.id}` 
    });
  };

  const scrapeEmails = () => {
    setLoading(true);
    setEmails([]);
    setStatus({ type: 'info', message: 'Scraping emails...' });

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: 'scrapeEmails' },
        (response) => {
          setLoading(false);
          
          if (chrome.runtime.lastError) {
            setStatus({
              type: 'error',
              message: 'Error: ' + chrome.runtime.lastError.message
            });
            return;
          }

          if (response && response.emails && response.emails.length > 0) {
            setEmails(response.emails);
            setStatus({
              type: 'success',
              message: `Found ${response.emails.length} email(s)`
            });
          } else {
            setStatus({
              type: 'info',
              message: 'No emails found. Try navigating to a seller\'s gig page with reviews.'
            });
          }
        }
      );
    });
  };

  const downloadEmails = () => {
    if (emails.length === 0) {
      setStatus({
        type: 'error',
        message: 'No emails to download'
      });
      return;
    }

    const emailsText = emails.join('\n');
    const blob = new Blob([emailsText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fiverr-emails.txt';
    a.click();
    URL.revokeObjectURL(url);
    
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <AppBar position="static">
        <Toolbar>
          <EmailIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Fiverr Email Scraper
          </Typography>
          <IconButton color="inherit" onClick={scrapeEmails} disabled={loading}>
            <RefreshIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 2 }}>
        <Paper sx={{ mb: 2 }}>
          <Tabs 
            value={selectedCategory} 
            onChange={handleCategoryChange}
            variant="scrollable"
            scrollButtons="auto"
          >
            {FIVERR_CATEGORIES.map((category, index) => (
              <Tab key={category.id} label={category.name} />
            ))}
          </Tabs>
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
            <Button 
              variant="contained" 
              color="primary" 
              onClick={navigateToCategory}
            >
              Go to Category
            </Button>
          </Box>
        </Paper>

        {status.message && (
          <Alert severity={status.type} sx={{ mb: 2 }}>
            {status.message}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography variant="h6" gutterBottom>
              Scraped Emails ({emails.length})
            </Typography>
            
            <Paper variant="outlined" sx={{ mb: 2, maxHeight: 300, overflow: 'auto' }}>
              {emails.length > 0 ? (
                <List>
                  {emails.map((email, index) => (
                    <React.Fragment key={index}>
                      <ListItem>
                        <ListItemText primary={email} />
                      </ListItem>
                      {index < emails.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Box sx={{ p: 2, textAlign: 'center' }}>
                  <Typography color="text.secondary">
                    No emails found yet. Click the refresh button to start scraping.
                  </Typography>
                </Box>
              )}
            </Paper>

            <Button
              variant="contained"
              color="primary"
              startIcon={<DownloadIcon />}
              onClick={downloadEmails}
              disabled={emails.length === 0}
              fullWidth
            >
              Download Emails
            </Button>
          </>
        )}
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message="Emails downloaded successfully"
      />
    </Box>
  );
}

export default App;