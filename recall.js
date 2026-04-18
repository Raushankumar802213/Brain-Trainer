// ================= GLOBAL SETTINGS =================
const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const lower = "abcdefghijkmnpqrstuvwxyz";
const numbers = "23456789";
const symbols = "!@#$%&*><?\":~";

// ================= SMART CAPTCHA GENERATOR =================
function generateSmartCaptcha(length, symbolCount) {
    const lettersNumbers = upper + lower + numbers;
    let resultArr = [];

    // Step 1: Pehle letters aur numbers se bharo
    for (let i = 0; i < length; i++) {
        resultArr.push(lettersNumbers[Math.floor(Math.random() * lettersNumbers.length)]);
    }

    // Step 2: Random positions par symbols daalo
    let actualSymbols = Math.min(symbolCount, length - 1); // Length se zyada symbols na ho jayein
    for (let i = 0; i < actualSymbols; i++) {
        let pos = Math.floor(Math.random() * length);
        let sym = symbols[Math.floor(Math.random() * symbols.length)];
        resultArr[pos] = sym;
    }

    return resultArr.join("");
}

// ================= START RECALL GAME =================
function startRecall() {
    clearGame();
    
    // Safety: Purane math timers ko clear karein
    if (typeof mathTimer !== 'undefined') clearInterval(mathTimer);

    // 🎯 SMART DIFFICULTY SYSTEM (Every 5 score)
    // Har 5 score par length 1-unit badhegi (e.g. Score 5 par length 5, Score 10 par 6)
    let stringLength = 4 + Math.floor(score / 5); 

    // Har 5 score par symbols badhenge
    let symbolCount = 1 + Math.floor(score / 5);
    if (symbolCount > 6) symbolCount = 6; // Max 6 symbols taaki impossible na ho jaye

    // Bahut high score par word count badhao
    let wordCount = 1;
    if (score > 60) wordCount = 2; 

    let selectedStrings = [];
    for (let i = 0; i < wordCount; i++) {
        selectedStrings.push(generateSmartCaptcha(stringLength, symbolCount));
    }

    let displayString = selectedStrings.join("   ");

    // ================= SHOW MEMORY PHASE =================
    document.getElementById("gameArea").innerHTML = `
        ${getHeader()}
        <p style="color: #eccc68; font-size: 1.2rem; margin-bottom: 20px;">Memorize the sequence (2.5s)</p>

        <div style="
            font-size: 55px;
            letter-spacing: 8px;
            color: #00ffcc;
            font-family: monospace;
            font-weight: bold;
            text-shadow: 0 0 20px rgba(0, 255, 204, 0.6);
            background: rgba(255,255,255,0.05);
            padding: 20px;
            border-radius: 15px;
        ">
            ${displayString}
        </div>
    `;

    // ================= DISTRACTION & INPUT PHASE =================
    setTimeout(() => {
        // 🔥 DISTRACTION FLASH
        document.body.style.background = "white";
        document.getElementById("gameArea").innerHTML = `
            <div style="display:flex; align-items:center; justify-content:center; height:200px;">
                <h1 style='color:black; font-size:70px; font-weight:900;'>!!! LOOK HERE !!!</h1>
            </div>
        `;

        setTimeout(() => {
            document.body.style.background = "#000";

            // ================= INPUT SCREEN =================
            document.getElementById("gameArea").innerHTML = `
                ${getHeader()}
                <p style="font-size: 1.1rem;">Type the exact sequence (Case Sensitive):</p>

                <input id="ans" type="text" style="
                    width: 380px;
                    padding: 15px;
                    font-size: 24px;
                    font-family: monospace;
                    letter-spacing: 4px;
                    border: 3px solid #ff4757;
                    background: rgba(255,255,255,0.1);
                    color: white;
                    border-radius: 10px;
                    text-align: center;
                    outline: none;
                "
                autofocus
                onkeyup="if(event.key==='Enter') checkRecallAns('${displayString}')">

                <br><br>
                <button onclick="checkRecallAns('${displayString}')" style="padding: 12px 40px; font-size: 20px;">Submit</button>
            `;

            document.getElementById("ans").focus();

        }, 800); // 0.8s distraction time

    }, 2500); // 2.5s memory time
}

// ================= CHECK ANSWER =================
function checkRecallAns(correct) {
    let user = document.getElementById("ans").value.trim();

    if (user === correct) {
        score += 20; // Captcha tough hai isliye zyada reward
        startRecall();
    } else {
        lives--;
        if (lives > 0) {
            // 🔴 Wrong Flash
            document.body.style.background = "#440000";
            setTimeout(() => {
                document.body.style.background = "#000";
                alert("Wrong! Correct was: " + correct); // User ko dikhao kya galti hui
                startRecall();
            }, 150);
        } else {
            gameOver();
        }
    }
}