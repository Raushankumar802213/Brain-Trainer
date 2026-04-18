function startMemory() {
    clearGame();
    let sequence = Math.floor(10000 + Math.random() * 90000).toString();
    
    document.getElementById("gameArea").innerHTML = `
        <div id="timer">Time: 0s</div>
        <p>Memorize this number:</p>
        <h2 id="memNum" style="font-size: 50px; letter-spacing: 10px;">${sequence}</h2>
    `;

    setTimeout(() => {
        document.getElementById("gameArea").innerHTML = `
            <div id="timer">Time: 0s</div>
            <p>What was the number?</p>
            <input id="userMem" type="number" autofocus>
            <br>
            <button onclick="checkMemory('${sequence}')">Submit</button>
        `;
    }, 3000); // 3 seconds to memorize
}

function checkMemory(correct) {
    let ans = document.getElementById("userMem").value;
    if (ans === correct) {
        showResult("Brilliant Memory! 🧠", true);
    } else {
        showResult("Oops! Wrong number.", false);
    }
}