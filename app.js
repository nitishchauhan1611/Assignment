const state = {
    role: 'admin',
    query: '',
    transactions: [
        { id: 1, date: '2026-03-28', label: 'Apple Store', category: 'Tech', amount: -1299.00, type: 'expense' },
        { id: 2, date: '2026-04-01', label: 'Salary Deposit', category: 'Income', amount: 5000.00, type: 'income' },
        { id: 3, date: '2026-03-15', label: 'Grocery Store', category: 'Food', amount: -150.50, type: 'expense' },
        { id: 4, date: '2026-03-20', label: 'Freelance Project', category: 'Income', amount: 1200.00, type: 'income' },
        { id: 5, date: '2026-03-10', label: 'Gym Member', category: 'Health', amount: -60.00, type: 'expense' }
    ]
};

const USD = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

function render() {
    // Totals
    const inc = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const exp = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
    
    document.getElementById('totalBalance').innerText = USD(inc - exp);
    document.getElementById('totalIncome').innerText = USD(inc);
    document.getElementById('totalExpenses').innerText = USD(exp);

    // RBAC
    const isAdmin = state.role === 'admin';
    document.getElementById('adminActions').style.display = isAdmin ? 'block' : 'none';
    document.getElementById('viewerNotice').style.display = isAdmin ? 'none' : 'block';

    // Table
    const filtered = state.transactions.filter(t => t.label.toLowerCase().includes(state.query.toLowerCase()));
    const tbody = document.getElementById('txBody');
    tbody.innerHTML = '';

    filtered.forEach(t => {
        const row = `
            <tr>
                <td style="color: #94a3b8; font-family: monospace;">${t.date}</td>
                <td style="font-weight: 700;">${t.label}</td>
                <td><span style="background: #f1f5f9; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 800;">${t.category}</span></td>
                <td class="text-right" style="font-family: monospace; font-weight: 700; color: ${t.type === 'income' ? '#10b981' : '#1e293b'}">
                    ${t.type === 'income' ? '+' : ''}${USD(t.amount)}
                </td>
                <td class="text-center">
                    ${isAdmin ? `<button onclick="deleteTx(${t.id})" style="border:none; background:none; cursor:pointer; color:#cbd5e1;"><i data-lucide="trash-2" style="width:16px;"></i></button>` : '<i data-lucide="lock" style="width:14px; color:#e2e8f0;"></i>'}
                </td>
            </tr>`;
        tbody.insertAdjacentHTML('beforeend', row);
    });

    // Chart
    const chart = document.getElementById('visualChart');
    chart.innerHTML = '';
    const maxAmt = Math.max(...state.transactions.map(t => Math.abs(t.amount)));
    state.transactions.slice(0, 8).forEach(t => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${(Math.abs(t.amount) / maxAmt) * 100}%`;
        if(t.type === 'income') bar.style.background = '#cbd5e1';
        chart.appendChild(bar);
    });

    lucide.createIcons();
}

// Events
document.getElementById('roleSelector').onchange = (e) => { state.role = e.target.value; render(); };
document.getElementById('txSearch').oninput = (e) => { state.query = e.target.value; render(); };
function deleteTx(id) { state.transactions = state.transactions.filter(t => t.id !== id); render(); }

render();