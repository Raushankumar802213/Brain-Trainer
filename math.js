let comboCount = 0;
let mathTimer;

function startMath() {
    clearGame();
    let questionText = "";

    // Probability logic for true randomness
    let rand = Math.random();

    if (rand < 0.4) {
        // Option 1: 3 numbers (+ and - mix) -> e.g., 25 + 18 - 9
        let n1 = Math.floor(Math.random() * 40) + 10;
        let n2 = Math.floor(Math.random() * 30) + 5;
        let n3 = Math.floor(Math.random() * 20) + 2;
        let op1 = Math.random() > 0.5 ? '+' : '-';
        let op2 = Math.random() > 0.5 ? '+' : '-';
        questionText = `${n1} ${op1} ${n2} ${op2} ${n3}`;
    } 
    else if (rand < 0.8) {
        // Option 2: Multiplication + Addition -> e.g., 7 * 6 + 15
        let n1 = Math.floor(Math.random() * 10) + 3;
        let n2 = Math.floor(Math.random() * 9) + 2;
        let n3 = Math.floor(Math.random() * 30) + 5;
        let op = Math.random() > 0.5 ? '+' : '-';
        questionText = `${n1} * ${n2} ${op} ${n3}`;
    }
    else {
        // Option 3: Brackets Logic -> e.g., (12 + 8) * 3
        let n1 = Math.floor(Math.random() * 15) + 5;
        let n2 = Math.floor(Math.random() * 10) + 5;
        let n3 = Math.floor(Math.random() * 5) + 2;
        questionText = `(${n1} + ${n2}) * ${n3}`;
    }

    // BODMAS Calculation
    currentAns = eval(questionText); 

    document.getElementById("gameArea").innerHTML = `
        ${getHeader()}
        <div id="countdown" style="font-size: 28px; color: #ff4757; font-weight: bold; margin-bottom:10px;">⏳ 7s</div>
        <div style="font-size: 18px; color: #eccc68; margin-bottom:5px;">Combo: ${"🔥".repeat(comboCount)}</div>
        <div style="font-size: 40px; margin: 15px 0; font-weight: bold; color: white; letter-spacing: 2px;">
            ${questionText.replace(/\*/g, '×')} = ?
        </div>
        <input id="ans" type="number" autofocus onkeyup="if(event.key==='Enter') checkMathAns()">
        <br><button onclick="checkMathAns()" style="margin-top:15px; padding: 10px 40px;">Submit</button>
    `;

    // Timer Logic
    let timeLeft = 7;
    if (mathTimer) clearInterval(mathTimer);
    mathTimer = setInterval(() => {
        timeLeft--;
        let tDisp = document.getElementById("countdown");
        if(tDisp) tDisp.innerText = `⏳ ${timeLeft}s`;
        
        if (timeLeft <= 0) {
            clearInterval(mathTimer);
            score = Math.max(0, score - 5); 
            comboCount = 0;
            startMath(); 
        }
    }, 1000);
    
    document.getElementById("ans").focus();
}

function checkMathAns() {
    let val = document.getElementById("ans").value;
    if (val !== "" && parseInt(val) === currentAns) {
        clearInterval(mathTimer);
        comboCount++;
        score += (comboCount >= 5) ? 20 : 10;
        startMath();
    } else if (val !== "") {
        clearInterval(mathTimer);
        lives--;
        comboCount = 0;
        if (lives > 0) startMath(); else gameOver();
    }
}