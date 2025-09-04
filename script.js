// Populate board select
const boardSelect = document.getElementById('boardSelect');
for (let i = 1; i <= 100; i++) {
    const o = document.createElement('option');
    o.value = i;
    o.textContent = `Board ${i}`;
    boardSelect.appendChild(o);
}

// Game state
let bingoBoard=[],winner="",activeParticipants=0,paymentValue=0,wonAmount=0,totalETB=0,winningsViewed=false;
const "https://asse-bingo-2018-be.onrender.com"

function showPage(n){
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page'+n).classList.add('active');
}

function generateId(){
    const n = document.getElementById('playerName').value.trim();
    let i = n.split(' ').map(x => x[0]).join('').toUpperCase() || 'X';
    document.getElementById('generatedId').value = i + Math.floor(Math.random()*9000+1000);
}

// Start game
document.getElementById('startBtn').addEventListener('click', async ()=>{
    const name = document.getElementById('playerName').value.trim();
    const phone = document.getElementById('playerPhone').value.trim();
    const payment = document.getElementById('playerPayment').value;
    const board = document.getElementById('boardSelect').value;
    if (!name || !phone || !payment || !board) { alert("❌ Please fill all fields!"); return; }

    generateId();
    
    // Register user to backend
    const res = await fetch(https://asse-bingo-2018-be.onrender.com)/register`, {
        method: "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({
            name, phone, payment, board, id: document.getElementById('generatedId').value
        })
    });
    const data = await res.json();
    console.log("Registered:", data);

    generateBoard();
    fillSummary();
    showPage(2);

    activeParticipants++;
    paymentValue = Number(payment);
    document.getElementById('activeBtn').textContent = `👥 Active: ${activeParticipants}`;

    connectWebSocket();
});

// Your other game functions remain similar...
// WebSocket connection for live numbers
let ws;
function connectWebSocket() {
    ws = new WebSocket(https://asse-bingo-2018-be.onrender.com)/live`);
    ws.onmessage = (msg) => {
        const number = msg.data;
        document.getElementById('calledNumber').textContent = number;
    }
}
