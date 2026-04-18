function updateLeaderboard(){

let scores=JSON.parse(localStorage.getItem("scores"))||[]

scores.push(score)

scores.sort((a,b)=>b-a)

scores=scores.slice(0,5)

localStorage.setItem("scores",JSON.stringify(scores))

let html="<h3>🏆 Leaderboard</h3>"

scores.forEach((s,i)=>{

html+=`<div>${i+1}. ${s}</div>`

})

document.getElementById("leaderboard").innerHTML=html

}