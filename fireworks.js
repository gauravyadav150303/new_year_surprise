const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

setInterval(()=>{
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<50;i++){
    ctx.beginPath();
    ctx.arc(
      Math.random()*canvas.width,
      Math.random()*canvas.height,
      Math.random()*3,
      0,Math.PI*2
    );
    ctx.fillStyle="gold";
    ctx.fill();
  }
},300);