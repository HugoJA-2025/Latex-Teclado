document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('latex-keyboard-container');
    if (!container) return;
    
    container.innerHTML = `
    <div class="latex-keyboard">
        <div class="symbol-btn" data-symbol="\\alpha">α</div>
        <div class="symbol-btn" data-symbol="\\beta">β</div>
        <!-- Más botones... -->
    </div>
    `;

    // Event delegation para manejar clics
    container.addEventListener('click', (e) => {
        if (e.target.classList.contains('symbol-btn')) {
            const symbol = e.target.getAttribute('data-symbol');
            navigator.clipboard.writeText(symbol)
                .then(() => showToast(`✔ ${symbol} copiado`));
        }
    });
});

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'latex-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}