// Game Stats Header (Lives aur Score dikhane ke liye)
function getHeader() {
    // ❤️ icons ko lives ke hisaab se repeat karta hai
    let hearts = "❤️".repeat(Math.max(0, lives)); 
    return `
        <div class="stats-bar" style="display:flex; justify-content:center; gap:25px; font-size:22px; margin-bottom:15px; font-weight:bold;">
            <span style="color:#00c6ff">⏱️ <span id="timer-val">0.0s</span></span>
            <span style="color:#ff4757">${hearts}</span>
            <span style="color:#4ade80">⭐ ${score}</span>
        </div>`;
}

// Game Over Logic (Timer rokne aur reset karne ke liye)
function gameOver() {
    // Agar Math ka timer chal raha hai to use band karein
    if (typeof mathTimer !== 'undefined') {
        clearInterval(mathTimer);
    }
    
    // Result screen dikhayein
    document.getElementById("gameArea").innerHTML = `
        <div style="background: rgba(255, 255, 255, 0.1); padding: 40px; border-radius: 20px; border: 2px solid #ff4757;">
            <h2 style="color:#ff4757; font-size: 45px; margin-bottom: 10px;">GAME OVER ❌</h2>
            <p style="font-size: 26px; color: white;">Final Score: <span style="color:#4ade80">${score}</span></p>
            <p style="font-size: 18px; color: #aaa; margin-bottom: 20px;">Better luck next time!</p>
            <button onclick="location.reload()" style="background: linear-gradient(45deg, #00c6ff, #0072ff); padding: 15px 30px; font-size: 20px;">Back to Menu</button>
        </div>
    `;

    // Global variables reset karein
    score = 0; 
    lives = 3; 
    comboCount = 0; // Combo bhi reset karein
}