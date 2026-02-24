// Initialize Lucide Icons
lucide.createIcons();

// DOM Elements
const openInputBtn = document.getElementById('open-input-btn');
const closeInputBtn = document.getElementById('close-input-btn');
const inputHub = document.getElementById('input-hub');
const smartInputField = document.getElementById('smart-input-field');
const aiConfirmPopup = document.getElementById('ai-confirm-popup');
const confirmMsg = document.getElementById('confirm-msg');
const btnConfirm = document.getElementById('btn-confirm');
const btnUndo = document.getElementById('btn-undo');
const timelineList = document.getElementById('timeline-list');
const budgetRemaining = document.getElementById('budget-remaining');

// State
let currentBudget = 2450;
const expenses = [];

// Event Listeners
openInputBtn.addEventListener('click', () => {
    inputHub.style.display = 'flex';
    smartInputField.focus();
});

closeInputBtn.addEventListener('click', () => {
    inputHub.style.display = 'none';
    resetInput();
});

smartInputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const text = smartInputField.value;
        processAI(text);
    }
});

btnConfirm.addEventListener('click', () => {
    addExpense(lastProcessedExpense);
    inputHub.style.display = 'none';
    resetInput();
});

btnUndo.addEventListener('click', () => {
    resetInput();
});

let lastProcessedExpense = null;

// AI Logic Mockup
function processAI(text) {
    // Basic regex for amount extraction (looks for numbers)
    const amountMatch = text.match(/\d+/);
    const amount = amountMatch ? parseInt(amountMatch[0]) : 0;
    
    // Semantic Classification
    let category = "אחר";
    let type = "want";
    let icon = "shopping-bag";
    let merchant = "הוצאה כללית";

    if (text.includes("דלק") || text.includes("נסיעה") || text.includes("מונית")) {
        category = "תחבורה";
        type = "need";
        icon = "fuel";
        merchant = text.includes("דלק") ? "תחנת דלק" : "תחבורה";
    } else if (text.includes("אוכל") || text.includes("וולט") || text.includes("מסעדה")) {
        category = "אוכל";
        type = "want";
        icon = "utensils";
        merchant = text.includes("וולט") ? "Wolt" : "מסעדה";
    } else if (text.includes("סופר") || text.includes("קניות")) {
        category = "קניות";
        type = "need";
        icon = "shopping-cart";
        merchant = "סופרמרקט";
    }

    lastProcessedExpense = {
        amount,
        merchant,
        category,
        type,
        icon,
        date: "היום, " + new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })
    };

    // Show confirmation
    confirmMsg.innerText = `זיהיתי ${amount}₪ על ${merchant}, לאשר?`;
    aiConfirmPopup.style.display = 'block';
}

function addExpense(expense) {
    expenses.unshift(expense);
    currentBudget -= expense.amount;
    
    // Update UI
    updateBudgetUI();
    renderTimeline();
}

function updateBudgetUI() {
    budgetRemaining.innerText = `₪${currentBudget.toLocaleString()}`;
    
    // Change color based on status (simple logic)
    const meterRing = document.querySelector('.meter-ring');
    if (currentBudget < 500) {
        meterRing.style.borderTopColor = 'var(--accent-red)';
    } else if (currentBudget < 1000) {
        meterRing.style.borderTopColor = 'var(--accent-purple)';
    } else {
        meterRing.style.borderTopColor = 'var(--accent-green)';
    }
}

function renderTimeline() {
    timelineList.innerHTML = '';
    expenses.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'timeline-item glass-card';
        item.innerHTML = `
            <div style="display: flex; gap: 12px; align-items: center;">
                <div style="background: rgba(255,255,255,0.1); padding: 8px; border-radius: 12px;">
                    <i data-lucide="${exp.icon}" size="20"></i>
                </div>
                <div>
                    <p style="font-weight: 600;">${exp.merchant}</p>
                    <p style="font-size: 0.8rem; color: var(--text-secondary);">${exp.date}</p>
                </div>
            </div>
            <div style="text-align: left;">
                <p style="font-weight: 700;">₪${exp.amount}</p>
                <span class="tag tag-${exp.type}">${exp.type === 'need' ? 'הוצאה חיונית' : 'פינוק'}</span>
            </div>
        `;
        timelineList.appendChild(item);
    });
    lucide.createIcons();
}

function resetInput() {
    smartInputField.value = '';
    aiConfirmPopup.style.display = 'none';
}

// Quick Audio Visualizer Mockup
const recordBtn = document.getElementById('record-btn');
let isRecording = false;

recordBtn.addEventListener('click', () => {
    isRecording = !isRecording;
    if (isRecording) {
        recordBtn.style.background = 'var(--accent-red)';
        recordBtn.style.boxShadow = '0 0 20px var(--accent-red)';
        smartInputField.placeholder = 'מקשיב...';
    } else {
        recordBtn.style.background = 'rgba(255,255,255,0.1)';
        recordBtn.style.boxShadow = 'none';
        smartInputField.placeholder = "למשל: '50 שקל על דלק'...";
        // For demo, we simulate a recognized sentence
        smartInputField.value = "וולט ב-80 שקל";
        processAI("וולט ב-80 שקל");
    }
});
