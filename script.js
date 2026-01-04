// DOM Elements
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

// Tab Switching Function
function switchTab(tabId) {
    // Update active tab
    tabs.forEach(t => t.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Activate selected tab
    const tab = document.querySelector(`.tab[data-tab="${tabId}"]`);
    const content = document.getElementById(tabId);
    
    if (tab && content) {
        tab.classList.add('active');
        content.classList.add('active');
        
        // Update URL hash for SEO
        window.location.hash = tabId;
        
        // Focus on first input in the active tab
        setTimeout(() => {
            const firstInput = content.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 100);
    }
}

// Tab click event
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');
        switchTab(tabId);
    });
});

// Check URL hash on load
window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);
    if (hash && ['percentage', 'number', 'change'].includes(hash)) {
        switchTab(hash);
    }
    
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
});

// ============ CALCULATOR 1: What is X% of Y? ============
document.getElementById('calculate-percent').addEventListener('click', calculatePercentage);
document.getElementById('percent-value').addEventListener('input', calculatePercentage);
document.getElementById('percent-of').addEventListener('input', calculatePercentage);

function calculatePercentage() {
    const percent = parseFloat(document.getElementById('percent-value').value);
    const number = parseFloat(document.getElementById('percent-of').value);
    const resultElement = document.getElementById('percent-result');
    const copyBtn = document.getElementById('copy-percent');
    
    // Clear previous formatting
    resultElement.className = '';
    
    if (isNaN(percent) || isNaN(number)) {
        resultElement.textContent = 'Please enter valid numbers in both fields';
        resultElement.classList.add('error');
        copyBtn.disabled = true;
        return;
    }
    
    if (percent < 0 || number < 0) {
        resultElement.textContent = 'Please enter positive numbers';
        resultElement.classList.add('error');
        copyBtn.disabled = true;
        return;
    }
    
    const result = (percent / 100) * number;
    const formattedResult = formatNumber(result);
    const formattedNumber = formatNumber(number);
    
    // Create nicely formatted result with spacing
    resultElement.innerHTML = `
        <div class="result-line">
            <span class="highlight">${percent}%</span> of <span class="highlight">${formattedNumber}</span> is:
        </div>
        <div class="result-value">${formattedResult}</div>
        <div class="result-formula">(${percent} ÷ 100) × ${formattedNumber} = ${formattedResult}</div>
    `;
    
    resultElement.classList.add('success');
    copyBtn.disabled = false;
    copyBtn.setAttribute('data-copy-text', `${percent}% of ${formattedNumber} is ${formattedResult}`);
}

// ============ CALCULATOR 2: X is what percent of Y? ============
document.getElementById('calculate-number').addEventListener('click', calculateWhatPercent);
document.getElementById('num-is').addEventListener('input', calculateWhatPercent);
document.getElementById('num-of').addEventListener('input', calculateWhatPercent);

function calculateWhatPercent() {
    const part = parseFloat(document.getElementById('num-is').value);
    const whole = parseFloat(document.getElementById('num-of').value);
    const resultElement = document.getElementById('number-result');
    const copyBtn = document.getElementById('copy-number');
    
    // Clear previous formatting
    resultElement.className = '';
    
    if (isNaN(part) || isNaN(whole)) {
        resultElement.textContent = 'Please enter valid numbers in both fields';
        resultElement.classList.add('error');
        copyBtn.disabled = true;
        return;
    }
    
    if (whole === 0) {
        resultElement.textContent = 'Cannot divide by zero. Please enter a non-zero value.';
        resultElement.classList.add('error');
        copyBtn.disabled = true;
        return;
    }
    
    if (part < 0 || whole < 0) {
        resultElement.textContent = 'Please enter positive numbers';
        resultElement.classList.add('error');
        copyBtn.disabled = true;
        return;
    }
    
    const percent = (part / whole) * 100;
    const formattedPercent = formatNumber(percent, 2);
    const formattedPart = formatNumber(part);
    const formattedWhole = formatNumber(whole);
    
    // Create nicely formatted result with spacing
    resultElement.innerHTML = `
        <div class="result-line">
            <span class="highlight">${formattedPart}</span> is what percent of <span class="highlight">${formattedWhole}</span>?
        </div>
        <div class="result-value">${formattedPercent}%</div>
        <div class="result-formula">(${formattedPart} ÷ ${formattedWhole}) × 100 = ${formattedPercent}%</div>
    `;
    
    resultElement.classList.add('success');
    copyBtn.disabled = false;
    copyBtn.setAttribute('data-copy-text', `${formattedPart} is ${formattedPercent}% of ${formattedWhole}`);
}

// ============ CALCULATOR 3: Percentage Change ============
document.getElementById('calculate-change').addEventListener('click', calculateChange);
document.getElementById('old-value').addEventListener('input', calculateChange);
document.getElementById('new-value').addEventListener('input', calculateChange);

function calculateChange() {
    const oldValue = parseFloat(document.getElementById('old-value').value);
    const newValue = parseFloat(document.getElementById('new-value').value);
    const resultElement = document.getElementById('change-result');
    const copyBtn = document.getElementById('copy-change');
    
    // Clear previous formatting
    resultElement.className = '';
    
    if (isNaN(oldValue) || isNaN(newValue)) {
        resultElement.textContent = 'Please enter valid numbers in both fields';
        resultElement.classList.add('error');
        copyBtn.disabled = true;
        return;
    }
    
    if (oldValue === 0) {
        resultElement.textContent = 'Old value cannot be zero for percentage change calculation';
        resultElement.classList.add('error');
        copyBtn.disabled = true;
        return;
    }
    
    const change = ((newValue - oldValue) / oldValue) * 100;
    const changeType = change >= 0 ? 'increase' : 'decrease';
    const absChange = Math.abs(change);
    const formattedChange = formatNumber(absChange, 2);
    const changeAmount = newValue - oldValue;
    const formattedOld = formatNumber(oldValue);
    const formattedNew = formatNumber(newValue);
    const formattedChangeAmount = formatNumber(changeAmount);
    
    // Create nicely formatted result with spacing
    resultElement.innerHTML = `
        <div class="result-line">
            From <span class="highlight">${formattedOld}</span> to <span class="highlight">${formattedNew}</span>:
        </div>
        <div class="result-value ${changeType}">${formattedChange}% ${changeType}</div>
        <div class="result-details">
            <div class="detail-item">
                <span class="detail-label">Change Amount:</span>
                <span class="detail-value ${changeAmount >= 0 ? 'positive' : 'negative'}">
                    ${changeAmount >= 0 ? '+' : ''}${formattedChangeAmount}
                </span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Formula:</span>
                <span class="detail-formula">
                    [(${formattedNew} - ${formattedOld}) ÷ ${formattedOld}] × 100 = ${formattedChange}%
                </span>
            </div>
        </div>
    `;
    
    resultElement.classList.add('success');
    copyBtn.disabled = false;
    copyBtn.setAttribute('data-copy-text', `From ${formattedOld} to ${formattedNew} is a ${formattedChange}% ${changeType}. Change amount: ${changeAmount >= 0 ? '+' : ''}${formattedChangeAmount}`);
}

// ============ COPY TO CLIPBOARD FUNCTIONALITY ============
document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const textToCopy = this.getAttribute('data-copy-text');
        
        if (!textToCopy) return;
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            // Visual feedback
            const originalText = this.innerHTML;
            const originalBg = this.style.backgroundColor;
            
            this.innerHTML = '<i class="fas fa-check"></i> Copied!';
            this.style.backgroundColor = '#2ecc71';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.backgroundColor = originalBg;
                this.disabled = false;
            }, 1500);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Failed to copy to clipboard. Please try again.');
        });
    });
});

// ============ KEYBOARD SHORTCUTS (FIXED) ============
document.addEventListener('keydown', (e) => {
    // Only activate if not typing in an input
    const isTyping = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';
    
    // Tab switching with numbers (1, 2, 3) - FIXED
    if (!isTyping && (e.key === '1' || e.key === '2' || e.key === '3')) {
        e.preventDefault(); // Prevent default behavior
        
        const tabMap = {
            '1': 'percentage',
            '2': 'number', 
            '3': 'change'
        };
        
        const tabId = tabMap[e.key];
        if (tabId) {
            switchTab(tabId);
            
            // Visual feedback
            const tab = document.querySelector(`.tab[data-tab="${tabId}"]`);
            if (tab) {
                const originalBg = tab.style.backgroundColor;
                tab.style.backgroundColor = '#e3f2fd';
                setTimeout(() => {
                    tab.style.backgroundColor = originalBg;
                }, 300);
            }
        }
    }
    
    // Enter to calculate (when not in input)
    if (!isTyping && e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        
        const activeTab = document.querySelector('.tab.active').getAttribute('data-tab');
        const calculateBtn = document.querySelector(`#${activeTab} .calculate-btn`);
        
        if (calculateBtn) {
            // Visual feedback
            const originalBg = calculateBtn.style.backgroundColor;
            calculateBtn.style.backgroundColor = '#2980b9';
            calculateBtn.style.transform = 'scale(0.98)';
            
            // Trigger calculation
            calculateBtn.click();
            
            setTimeout(() => {
                calculateBtn.style.backgroundColor = originalBg;
                calculateBtn.style.transform = '';
            }, 200);
        }
    }
    
    // Escape to clear inputs
    if (!isTyping && e.key === 'Escape') {
        const activeContent = document.querySelector('.tab-content.active');
        const inputs = activeContent.querySelectorAll('input');
        inputs.forEach(input => input.value = '');
        
        // Clear results
        const resultElement = activeContent.querySelector('.result-box p');
        if (resultElement) {
            resultElement.textContent = 'Enter values to calculate';
            resultElement.className = '';
        }
        
        // Disable copy button
        const copyBtn = activeContent.querySelector('.copy-btn');
        if (copyBtn) copyBtn.disabled = true;
        
        // Focus on first input
        if (inputs[0]) inputs[0].focus();
    }
});

// ============ FORMATTING FUNCTIONS ============
function formatNumber(num, decimals = 2) {
    if (isNaN(num)) return '0';
    
    // Round to specified decimals
    const factor = Math.pow(10, decimals);
    const rounded = Math.round(num * factor) / factor;
    
    // Format with commas and proper decimals
    return rounded.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: decimals
    });
}

// ============ FOOTER FUNCTIONS ============
function showPrivacyPolicy() {
    alert('Privacy Policy: We do not collect or store any personal data. All calculations are performed locally in your browser.');
}

function showTerms() {
    alert('Terms of Use: This calculator is provided free of charge for personal and educational use. Results should be verified independently for important calculations.');
}

// ============ INITIALIZE ON PAGE LOAD ============
document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard shortcut hint
    const keyboardSection = document.querySelector('.keyboard-shortcuts ul');
    if (keyboardSection) {
        const shortcutItem = document.createElement('li');
        shortcutItem.innerHTML = `
            <kbd>1</kbd>, <kbd>2</kbd>, <kbd>3</kbd> - Switch calculator tabs
            <span class="shortcut-hint">(Try it now!)</span>
        `;
        keyboardSection.appendChild(shortcutItem);
    }
    
    // Initialize first calculator
    setTimeout(() => {
        const firstInput = document.querySelector('.tab-content.active input');
        if (firstInput) firstInput.focus();
    }, 500);
});