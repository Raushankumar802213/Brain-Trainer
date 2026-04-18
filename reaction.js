function startReaction(){

clearGame()

document.getElementById("gameArea").innerHTML=

`
<div id="box" style="width:200px;height:200px;background:red;margin:auto"></div>

<p>Wait for green then click</p>
`

setTimeout(()=>{

let box=document.getElementById("box")

box.style.background="green"

let start=Date.now()

box.onclick=function(){

let reaction=Date.now()-start

alert("Reaction Time: "+reaction+" ms")

}

},2000+Math.random()*2000)

}