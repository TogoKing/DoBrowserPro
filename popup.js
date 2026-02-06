// DOM Elements
const promptInput = document.getElementById('prompt');
const runBtn = document.getElementById('runBtn');
const stopBtn = document.getElementById('stopBtn');
const settingsBtn = document.getElementById('settingsBtn');
const closeSettingsBtn = document.getElementById('closeSettings');
const settingsPanel = document.getElementById('settingsPanel');
const saveSettingsBtn = document.getElementById('saveSettings');
const logsDiv = document.getElementById('logs');
const clearLogsBtn = document.getElementById('clearLogs');
const statusDiv = document.getElementById('status');
const statusText = document.getElementById('statusText');

// Settings Elements
const apiProviderSelect = document.getElementById('apiProvider');
const apiKeyInput = document.getElementById('apiKey');
const apiUrlInput = document.getElementById('apiUrl');

let isRunning = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    addLog('Do Browser initialized', 'success');
});

// Settings Management
settingsBtn.addEventListener('click', () => {
    settingsPanel.classList.toggle('hidden');
});

closeSettingsBtn.addEventListener('click', () => {
    settingsPanel.classList.add('hidden');
});

saveSettingsBtn.addEventListener('click', async () => {
    const settings = {
        apiProvider: apiProviderSelect.value,
        apiKey: apiKeyInput.value,
        apiUrl: apiUrlInput.value
    };
    
    await chrome.storage.local.set({ doSettings: settings });
    addLog('Settings saved successfully', 'success');
    settingsPanel.classList.add('hidden');
});

async function loadSettings() {
    const result = await chrome.storage.local.get('doSettings');
    const settings = result.doSettings || {
        apiProvider: 'openai',
        apiKey: '',
        apiUrl: 'http://localhost:11434'
    };
    
    apiProviderSelect.value = settings.apiProvider;
    apiKeyInput.value = settings.apiKey;
    apiUrlInput.value = settings.apiUrl;
}

// Run Automation
runBtn.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        addLog('Please enter a prompt', 'error');
        return;
    }
    
    const settings = await chrome.storage.local.get('doSettings');
    const config = settings.doSettings;
    
    if (!config.apiKey && config.apiProvider !== 'local') {
        addLog('Please configure API key in settings', 'error');
        return;
    }
    
    isRunning = true;
    runBtn.classList.add('hidden');
    stopBtn.classList.remove('hidden');
    statusDiv.classList.remove('hidden');
    
    addLog(`Starting automation: "${prompt}"`, 'success');
    
    try {
        // Get current tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        // Send message to content script
        const response = await chrome.tabs.sendMessage(tab.id, {
            action: 'executeAutomation',
            prompt: prompt,
            config: config
        });
        
        if (response.success) {
            addLog('Automation completed successfully', 'success');
            if (response.result) {
                addLog(`Result: ${JSON.stringify(response.result).substring(0, 100)}...`, 'success');
            }
        } else {
            addLog(`Error: ${response.error}`, 'error');
        }
    } catch (error) {
        addLog(`Error: ${error.message}`, 'error');
    } finally {
        isRunning = false;
        runBtn.classList.remove('hidden');
        stopBtn.classList.add('hidden');
        statusDiv.classList.add('hidden');
    }
});

stopBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.tabs.sendMessage(tab.id, { action: 'stopAutomation' });
    
    isRunning = false;
    runBtn.classList.remove('hidden');
    stopBtn.classList.add('hidden');
    statusDiv.classList.add('hidden');
    addLog('Automation stopped', 'warning');
});

clearLogsBtn.addEventListener('click', () => {
    logsDiv.innerHTML = '';
    addLog('Logs cleared', 'success');
});

// Logging
function addLog(message, type = 'info') {
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    entry.innerHTML = `
        <span class="log-time">${time}</span>
        <span class="log-message">${escapeHtml(message)}</span>
    `;
    logsDiv.appendChild(entry);
    logsDiv.scrollTop = logsDiv.scrollHeight;
    
    // Keep only last 100 logs
    const entries = logsDiv.querySelectorAll('.log-entry');
    if (entries.length > 100) {
        entries[0].remove();
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'log') {
        addLog(request.message, request.type);
    }
});
