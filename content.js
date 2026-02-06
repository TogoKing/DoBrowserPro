// Content Script - Runs on every page
let isAutomating = false;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'executeAutomation') {
        executeAutomation(request.prompt, request.config)
            .then(result => {
                sendResponse({ success: true, result });
            })
            .catch(error => {
                sendResponse({ success: false, error: error.message });
            });
        return true; // Keep the message channel open for async response
    } else if (request.action === 'stopAutomation') {
        isAutomating = false;
        sendResponse({ success: true });
    }
});

async function executeAutomation(prompt, config) {
    isAutomating = true;
    const actions = [];
    
    try {
        // Log the start
        log(`Analyzing prompt: "${prompt}"`);
        
        // Parse the prompt and execute actions
        const result = await parseAndExecutePrompt(prompt);
        
        log('Automation completed', 'success');
        return result;
    } catch (error) {
        log(`Automation error: ${error.message}`, 'error');
        throw error;
    } finally {
        isAutomating = false;
    }
}

async function parseAndExecutePrompt(prompt) {
    const lowerPrompt = prompt.toLowerCase();
    const result = {
        actions: [],
        data: null
    };
    
    try {
        // Click actions
        if (lowerPrompt.includes('click')) {
            const clickResult = await handleClickAction(prompt);
            result.actions.push('click');
            result.data = clickResult;
        }
        
        // Type/Fill actions
        if (lowerPrompt.includes('type') || lowerPrompt.includes('fill') || lowerPrompt.includes('enter')) {
            const typeResult = await handleTypeAction(prompt);
            result.actions.push('type');
            result.data = typeResult;
        }
        
        // Extract/Scrape actions
        if (lowerPrompt.includes('extract') || lowerPrompt.includes('scrape') || lowerPrompt.includes('get')) {
            const extractResult = await handleExtractAction(prompt);
            result.actions.push('extract');
            result.data = extractResult;
        }
        
        // Screenshot action
        if (lowerPrompt.includes('screenshot') || lowerPrompt.includes('capture')) {
            const screenshotResult = await handleScreenshot();
            result.actions.push('screenshot');
            result.data = screenshotResult;
        }
        
        // Navigate action
        if (lowerPrompt.includes('go to') || lowerPrompt.includes('navigate')) {
            const navResult = await handleNavigate(prompt);
            result.actions.push('navigate');
            result.data = navResult;
        }
        
        // Scroll action
        if (lowerPrompt.includes('scroll')) {
            const scrollResult = await handleScroll(prompt);
            result.actions.push('scroll');
            result.data = scrollResult;
        }
        
        // Wait action
        if (lowerPrompt.includes('wait')) {
            const waitResult = await handleWait(prompt);
            result.actions.push('wait');
        }
        
        // If no specific action found, try generic approach
        if (result.actions.length === 0) {
            log('No specific action recognized, attempting generic automation', 'warning');
            result.data = await handleGenericAction(prompt);
        }
        
        return result;
    } catch (error) {
        log(`Error parsing prompt: ${error.message}`, 'error');
        throw error;
    }
}

async function handleClickAction(prompt) {
    log('Executing click action...');
    
    // Try to find clickable element
    const selectors = [
        'button',
        'a',
        '[role="button"]',
        'input[type="submit"]',
        'input[type="button"]'
    ];
    
    for (const selector of selectors) {
        const element = document.querySelector(selector);
        if (element) {
            element.click();
            log(`Clicked element: ${element.tagName}`, 'success');
            await delay(500);
            return { clicked: element.tagName };
        }
    }
    
    log('No clickable element found', 'warning');
    return null;
}

async function handleTypeAction(prompt) {
    log('Executing type action...');
    
    // Find input or textarea
    const input = document.querySelector('input:not([type="hidden"]), textarea');
    if (input) {
        input.focus();
        
        // Extract text to type from prompt
        const textMatch = prompt.match(/type\s+['"](.*?)['"]|type\s+(.+?)(?:\s+and|\s+then|$)/i);
        const textToType = textMatch ? (textMatch[1] || textMatch[2]) : 'test input';
        
        input.value = textToType;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        
        log(`Typed: "${textToType}"`, 'success');
        await delay(300);
        
        // Press Enter if mentioned
        if (prompt.toLowerCase().includes('press enter') || prompt.toLowerCase().includes('submit')) {
            input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter' }));
            log('Pressed Enter', 'success');
            await delay(500);
        }
        
        return { typed: textToType };
    }
    
    log('No input field found', 'warning');
    return null;
}

async function handleExtractAction(prompt) {
    log('Extracting data from page...');
    
    const data = {
        title: document.title,
        url: window.location.href,
        text: document.body.innerText.substring(0, 500),
        links: Array.from(document.querySelectorAll('a')).map(a => ({
            text: a.textContent,
            href: a.href
        })).slice(0, 10),
        images: Array.from(document.querySelectorAll('img')).map(img => ({
            src: img.src,
            alt: img.alt
        })).slice(0, 5)
    };
    
    log(`Extracted: ${Object.keys(data).length} data types`, 'success');
    return data;
}

async function handleScreenshot() {
    log('Taking screenshot...');
    
    try {
        const canvas = await html2canvas(document.body);
        const dataUrl = canvas.toDataURL('image/png');
        log('Screenshot taken successfully', 'success');
        return { screenshot: dataUrl.substring(0, 100) + '...' };
    } catch (error) {
        log('Screenshot failed (html2canvas not available)', 'warning');
        return null;
    }
}

async function handleNavigate(prompt) {
    log('Executing navigate action...');
    
    // Extract URL from prompt
    const urlMatch = prompt.match(/(?:go to|navigate to|visit)\s+(?:https?:\/\/)?([^\s]+)/i);
    if (urlMatch) {
        let url = urlMatch[1];
        if (!url.startsWith('http')) {
            url = 'https://' + url;
        }
        window.location.href = url;
        log(`Navigating to: ${url}`, 'success');
        await delay(2000);
        return { navigated: url };
    }
    
    log('No URL found in prompt', 'warning');
    return null;
}

async function handleScroll(prompt) {
    log('Executing scroll action...');
    
    const scrollMatch = prompt.match(/scroll\s+(up|down|to\s+top|to\s+bottom)/i);
    const direction = scrollMatch ? scrollMatch[1].toLowerCase() : 'down';
    
    if (direction.includes('down')) {
        window.scrollBy(0, window.innerHeight);
        log('Scrolled down', 'success');
    } else if (direction.includes('up')) {
        window.scrollBy(0, -window.innerHeight);
        log('Scrolled up', 'success');
    } else if (direction.includes('top')) {
        window.scrollTo(0, 0);
        log('Scrolled to top', 'success');
    } else if (direction.includes('bottom')) {
        window.scrollTo(0, document.body.scrollHeight);
        log('Scrolled to bottom', 'success');
    }
    
    await delay(500);
    return { scrolled: direction };
}

async function handleWait(prompt) {
    log('Executing wait action...');
    
    const timeMatch = prompt.match(/wait\s+(\d+)\s*(seconds?|ms|milliseconds?)/i);
    const time = timeMatch ? parseInt(timeMatch[1]) * (timeMatch[2].includes('ms') ? 1 : 1000) : 2000;
    
    log(`Waiting ${time}ms...`);
    await delay(time);
    log('Wait completed', 'success');
    
    return { waited: time };
}

async function handleGenericAction(prompt) {
    log('Attempting generic action interpretation...', 'warning');
    
    // Try to find and interact with common elements
    const buttons = document.querySelectorAll('button, a, [role="button"]');
    if (buttons.length > 0) {
        buttons[0].click();
        log(`Clicked first interactive element`, 'success');
        await delay(500);
        return { action: 'clicked_first_element' };
    }
    
    return null;
}

// Utility functions
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function log(message, type = 'info') {
    console.log(`[Do Browser] ${message}`);
    chrome.runtime.sendMessage({
        action: 'log',
        message: message,
        type: type
    }).catch(() => {
        // Ignore errors if popup is not open
    });
}

// Inject helper functions into page context
function injectHelpers() {
    const script = document.createElement('script');
    script.textContent = `
        window.doBrowser = {
            click: function(selector) {
                const el = document.querySelector(selector);
                if (el) el.click();
                return el;
            },
            type: function(selector, text) {
                const el = document.querySelector(selector);
                if (el) {
                    el.value = text;
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                }
                return el;
            },
            extract: function(selector) {
                const el = document.querySelector(selector);
                return el ? el.textContent : null;
            },
            getAll: function(selector) {
                return Array.from(document.querySelectorAll(selector)).map(el => el.textContent);
            }
        };
    `;
    document.documentElement.appendChild(script);
}

// Initialize
injectHelpers();
log('Do Browser content script loaded', 'success');
