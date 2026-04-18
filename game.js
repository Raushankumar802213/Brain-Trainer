const scene=new THREE.Scene()

const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000)

const renderer=new THREE.WebGLRenderer({
canvas:document.querySelector("#bg")
})

renderer.setSize(window.innerWidth,window.innerHeight)

camera.position.z=30

const particles=5000

const geometry=new THREE.BufferGeometry()

const positions=new Float32Array(particles*3)

for(let i=0;i<particles*3;i++){

positions[i]=(Math.random()-0.5)*100

}

geometry.setAttribute('position',new THREE.BufferAttribute(positions,3))

const material=new THREE.PointsMaterial({

color:0x38bdf8,
size:0.2

})

const points=new THREE.Points(geometry,material)

scene.add(points)

function animate(){

requestAnimationFrame(animate)

points.rotation.y+=0.0008
points.rotation.x+=0.0003

renderer.render(scene,camera)

}

animate()