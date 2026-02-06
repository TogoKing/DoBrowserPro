// Background Service Worker
console.log('[Do Browser] Background service worker initialized');

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('[Do Browser] Extension installed');
        // Open welcome page
        chrome.tabs.create({ url: 'welcome.html' });
    } else if (details.reason === 'update') {
        console.log('[Do Browser] Extension updated');
    }
});

// Handle tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete') {
        // Inject content script
        chrome.scripting.executeScript({
            target: { tabId: tabId },
            files: ['content.js']
        }).catch(err => {
            // Ignore errors for restricted pages
        });
    }
});

// Handle messages from popup or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getSettings') {
        chrome.storage.local.get('doSettings', (result) => {
            sendResponse(result.doSettings || {});
        });
        return true;
    }
    
    if (request.action === 'saveSettings') {
        chrome.storage.local.set({ doSettings: request.settings }, () => {
            sendResponse({ success: true });
        });
        return true;
    }
    
    if (request.action === 'log') {
        console.log(`[Do Browser] ${request.message}`);
    }
});

// Initialize default settings
chrome.storage.local.get('doSettings', (result) => {
    if (!result.doSettings) {
        const defaultSettings = {
            apiProvider: 'openai',
            apiKey: '',
            apiUrl: 'http://localhost:11434'
        };
        chrome.storage.local.set({ doSettings: defaultSettings });
    }
});
