// Data for Strategy Chart
const strategyData = {
    labels: ['2023', '2024', '2025 (P)', '2026 (P)', '2027 (P)'],
    datasets: [
        {
            label: 'Euríbor (%)',
            data: [4.15, 3.65, 2.35, 2.22, 2.10],
            borderColor: '#4f46e5',
            backgroundColor: 'rgba(79, 70, 229, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 6,
            pointBackgroundColor: '#fff'
        },
        {
            label: 'Hipoteca Mixta (Fijo)',
            data: [2.80, 2.65, 2.45, 2.30, 2.20],
            borderColor: '#facc15',
            borderDash: [5, 5],
            tension: 0,
            fill: false
        }
    ]
};

// Data for Solvency Pie Chart
let solvencyChart;
let mortgageQuiz = [];
let currentQ = 0;
let score = 0;

async function loadQuizData() {
    try {
        const response = await fetch('./data/quiz.json');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        mortgageQuiz = await response.json();
    } catch (error) {
        console.error('Error loading quiz data:', error);
        // Fallback data if JSON fails to load
        mortgageQuiz = [
            {
                question: "¿Cuál es el ratio de endeudamiento (DTI) máximo recomendado?",
                options: ["30-35%", "50%", "15%", "60%"],
                answer: 0,
                tip: "El banco rechazará tu hipoteca si tus deudas superan el 35% de tus ingresos netos."
            }
        ];
    }
}

function initCharts() {
    if (typeof Chart === 'undefined') {
        console.error('Chart.js no esta disponible. Revisa la carga del CDN.');
        return;
    }

    const ctxStrategy = document.getElementById('strategyChart').getContext('2d');
    new Chart(ctxStrategy, {
        type: 'line',
        data: strategyData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: '#94a3b8', font: { family: 'Outfit', size: 12 } } }
            },
            scales: {
                y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            }
        }
    });

    const ctxSolvency = document.getElementById('solvencyChart').getContext('2d');
    solvencyChart = new Chart(ctxSolvency, {
        type: 'doughnut',
        data: {
            labels: ['Hipoteca', 'Otras Deudas', 'Libre'],
            datasets: [{
                data: [35, 5, 60],
                backgroundColor: ['#4f46e5', '#ef4444', 'rgba(255, 255, 255, 0.05)'],
                borderWidth: 0,
                cutout: '75%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            }
        }
    });

    updateSolvency();
    updateSavings();
}

function updateSolvency() {
    const income = parseFloat(document.getElementById('income').value) || 0;
    const existingDebts = parseFloat(document.getElementById('debts').value) || 0;

    // Calculate 35% recommendation
    const maxMortgage = income * 0.35;
    const currentDTI = ((existingDebts + maxMortgage) / income) * 100;

    document.getElementById('dti-ratio').innerText = currentDTI.toFixed(1) + '%';

    const msg = document.getElementById('dti-msg');
    const blindStatus = document.getElementById('blind-status');

    if (currentDTI > 40) {
        msg.innerText = "¡ALERTA! Tu ratio supera el límite bancario (40%). Reduce deudas o ahorra más entrada.";
        msg.style.color = "#ef4444";
        blindStatus.innerText = "Vulnerable";
        blindStatus.classList.remove('success');
    } else {
        msg.innerText = "¡Solvencia Impecable! Eres el cliente que los bancos aman.";
        msg.style.color = "#10b981";
        blindStatus.innerText = "Óptimo";
        blindStatus.classList.add('success');
    }

    // Update Solvency Chart data
    const mortgagePercent = (maxMortgage / income) * 100;
    const debtsPercent = (existingDebts / income) * 100;
    const freePercent = 100 - mortgagePercent - debtsPercent;

    solvencyChart.data.datasets[0].data = [mortgagePercent, debtsPercent, freePercent];
    solvencyChart.update();

    syncTable();
}

function syncTable() {
    const price = parseFloat(document.getElementById('house-price').value) || 0;
    const income = parseFloat(document.getElementById('income').value) || 0;
    const existingDebts = parseFloat(document.getElementById('debts').value) || 0;
    const years = parseFloat(document.getElementById('loan-term').value) || 30;
    const annualRate = (parseFloat(document.getElementById('loan-rate').value) || 2.5) / 100;

    const entry = price * 0.20;
    const expenses = price * 0.12;
    const loan = price - entry;

    // Formula for PMT: P * (r * (1 + r)^n) / ((1 + r)^n - 1)
    const monthlyRate = annualRate / 12;
    if (annualRate === 0) { // Corner case for 0% interest
        var quota = loan / (years * 12);
    } else {
        var quota = (loan * (monthlyRate * Math.pow(1 + monthlyRate, years * 12))) / (Math.pow(1 + monthlyRate, years * 12) - 1);
    }

    const months = years * 12;
    const totalPaid = quota * months;
    const totalInterests = totalPaid - loan;

    const dti = ((existingDebts + quota) / income) * 100;

    document.getElementById('td-price').innerText = price.toLocaleString() + ' €';
    document.getElementById('td-entry').innerText = entry.toLocaleString() + ' €';
    document.getElementById('td-expenses').innerText = expenses.toLocaleString() + ' €';
    document.getElementById('td-loan').innerText = loan.toLocaleString() + ' €';
    document.getElementById('td-quota').innerText = quota.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €';
    document.getElementById('td-interests').innerText = totalInterests.toLocaleString(undefined, {maximumFractionDigits: 0}) + ' €';
    document.getElementById('td-dti').innerText = dti.toFixed(1) + ' %';

    const status = document.getElementById('td-dti-status');
    status.innerText = dti < 35 ? "Aprobado" : "Riesgo";
    status.className = dti < 35 ? "success" : "danger";

    // Update Quota label in table
    document.querySelector('#data-table tr.highlight td:first-child').innerText = `Cuota Mensual (${years} años)`;

    // Visual update of years/rate in table
    document.querySelector('#data-table tr.highlight td:nth-child(3)').innerText = `Tipo ${ (annualRate * 100).toFixed(1) }% a ${years} años.`;
}

function updateSavings() {
    const price = parseFloat(document.getElementById('house-price').value) || 0;

    const entry = price * 0.20;
    const expenses = price * 0.12;
    const total = entry + expenses;

    document.getElementById('val-entry').innerText = entry.toLocaleString() + ' €';
    document.getElementById('val-expenses').innerText = expenses.toLocaleString() + ' €';
    document.getElementById('val-total').innerText = total.toLocaleString() + ' €';

    // Update Progress (Simulated: total / 100,000 baseline)
    const progress = Math.min((total / 100000) * 100, 100);
    document.getElementById('savings-progress').style.width = progress + '%';

    syncTable();
}

function setStrategy(type) {
    const buttons = document.querySelectorAll('.btn-sm');
    buttons.forEach(btn => btn.classList.remove('active'));

    const tip = document.getElementById('dynamic-tip');

    if (type === 'mixed') {
        buttons[0].classList.add('active');
        document.getElementById('loan-rate').value = 1.95; // Tasa mixta agresiva
        tip.innerText = "Hipoteca Mixta: Escudo de 3 años fijo al 1.95% y luego variable. Prepárate para subrogar en 2027.";
    } else {
        buttons[1].classList.add('active');
        document.getElementById('loan-rate').value = 2.90; // Tasa fija competitiva
        tip.innerText = "Fija Tradicional: Seguridad comercial al 2.9%. Sin riesgo, pero sin ventana de bajada si el mercado cae.";
    }
    syncTable();
}

// Quiz Logic
function loadQuiz() {
    if (!mortgageQuiz || mortgageQuiz.length === 0) return;

    const q = mortgageQuiz[currentQ];
    document.getElementById('question-text').innerText = q.question;
    document.getElementById('quiz-progress').innerText = `Pregunta ${currentQ + 1} de ${mortgageQuiz.length}`;

    const container = document.getElementById('options-container');
    container.innerHTML = '';

    q.options.forEach((opt, idx) => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.innerText = opt;
        div.onclick = () => checkAnswer(idx);
        container.appendChild(div);
    });

    document.getElementById('quiz-feedback').innerText = '';
}

function checkAnswer(idx) {
    const q = mortgageQuiz[currentQ];
    const options = document.querySelectorAll('.quiz-option');
    const feedback = document.getElementById('quiz-feedback');

    if (idx === q.answer) {
        options[idx].classList.add('correct');
        feedback.innerText = "¡Correcto! " + q.tip;
        feedback.style.color = "#10b981";
        score++;
    } else {
        options[idx].classList.add('wrong');
        options[q.answer].classList.add('correct');
        feedback.innerText = "Error. " + q.tip;
        feedback.style.color = "#ef4444";
    }

    // Disable all options
    options.forEach(opt => opt.style.pointerEvents = 'none');

    // Update Score Badge
    const badge = document.getElementById('quiz-score-badge');
    const rank = score === mortgageQuiz.length ? "Experto" : score > 2 ? "Avanzado" : "Iniciado";
    badge.innerText = `Nivel: ${rank} (${score}/${mortgageQuiz.length})`;

    // Next question after 3 seconds
    setTimeout(() => {
        currentQ++;
        if (currentQ < mortgageQuiz.length) {
            loadQuiz();
        } else {
            finishQuiz();
        }
    }, 4500);
}

function finishQuiz() {
    const box = document.getElementById('quiz-box');
    box.innerHTML = `<h3>¡Test Finalizado!</h3><p>Has respondido correctamente ${score} de ${mortgageQuiz.length} preguntas.</p>`;
    document.getElementById('quiz-feedback').innerText = score === 5 ? "¡Eres un Tiburón Hipotecario!" : "Sigue estudiando con HipoTevi.";
}

// Window load init
document.addEventListener('DOMContentLoaded', async () => {
    await loadQuizData();
    try {
        initCharts();
    } catch (error) {
        console.error('Error initializing charts:', error);
    }
    loadQuiz();
});
