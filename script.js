const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

const musica = document.getElementById("musica-fondo");

/* ================= TEXTO INICIAL ================= */
const texto = `Princesa ❤️

🎉 Feliz cumpleaños mi amor 🎉
           🎈Lizbeth🎈.
Gracias por estos años maravillosos.
Eres mi hogar, mi paz y mi todo.
Espero te guste este pequeño detalle
de parte de tu hijo Hansel y tu amor Arturo.
  Te amo mi chiruza 👨‍👩‍👦✨`; 

/* ================= FRASES GALAXIA ================= */
const frases = [
"Feliz cumpleaños","Eres mi vida","Mi amor","Te amo","❤️",
"Mi reina","Hermosa","Nuestra familia","Mi princesa","Bella","Linda",
"Siempre juntos","A.H.L","✨"
];

/* ================= FOTOS ================= */
const fotos = [
"ella1.jpg","ella2.jpg","ella3.jpg","ella4.jpg","ella5.jpg","ella6.jpg",
"ella7.jpg","ella8.jpg","ella9.jpg","ella10.jpg","ella11.jpg","ella12.jpg",
"ella13.jpg","ella14.jpg","ella15.jpg","ella16.jpg"
].map(src => { const i = new Image(); i.src = src; return i; });

let estrellas=[], sparkles=[], corazones=[];
let trebolParticles=[];
let scene="waiting";

/* ================= ESTRELLAS / FRASES / FOTOS ================= */
class Star{
    constructor(r){
        this.angle=Math.random()*Math.PI*2;
        this.radius=120+r*90;
        this.speed=0.0015+r*0.0006;
        this.text=frases[Math.floor(Math.random()*frases.length)];
        this.photo=fotos[Math.floor(Math.random()*fotos.length)];
        this.type=Math.random()>.7?"photo":"text";
    }
    update(){this.angle+=this.speed}
    draw(){
        this.x=canvas.width/2+Math.cos(this.angle)*this.radius;
        this.y=canvas.height/2+Math.sin(this.angle)*this.radius;
        ctx.save();
        ctx.translate(this.x,this.y);

        if(this.type==="photo"){
            ctx.beginPath();
            ctx.arc(0,0,26,0,Math.PI*2);
            ctx.clip();
            ctx.drawImage(this.photo,-26,-26,52,52);
        }else{
            ctx.font="italic 14px Verdana";
            ctx.fillStyle="#fff";
            ctx.shadowBlur=10;
            ctx.shadowColor="#ff007f";
            ctx.textAlign="center";
            ctx.fillText(this.text,0,0);
        }
        ctx.restore();
    }
    hit(mx,my){return Math.hypot(mx-this.x,my-this.y)<30}
}

/* ================= CORAZONES ================= */
class Heart{
    constructor(){
        this.x=Math.random()*canvas.width;
        this.y=canvas.height+20;
        this.size=12+Math.random()*14;
        this.speed=1+Math.random()*5;
        this.life=500;
    }
    update(){this.y-=this.speed;this.life--}
    draw(){ctx.font=`${this.size}px serif`;ctx.fillText("❤️",this.x,this.y)}
}

/* ================= TRÉBOL CENTRAL ================= */
let pulse=0, rotation=0;
const frasesTrebol=["Te amo 💚","Feliz cumpleaños 🎉","Princesa Lizbeth 👑"];
let fraseIndex=0;
let textoTrebol=null;

class TrebolParticle{
    constructor(angle){
        this.x=canvas.width/2;
        this.y=canvas.height/2;
        this.speed=3+Math.random()*3;
        this.dx=Math.cos(angle)*this.speed;
        this.dy=Math.sin(angle)*this.speed;
        this.life=60;
        this.size=12+Math.random()*10;
    }
    update(){this.x+=this.dx;this.y+=this.dy;this.life--}
    draw(){
        ctx.font=`${this.size}px serif`;
        ctx.shadowBlur=15;
        ctx.shadowColor="#00ff88";
        ctx.fillText("🍀",this.x,this.y);
    }
}

function drawTrebolCentral(){
    pulse+=0.05;
    rotation+=0.003;
    const scale=1+Math.sin(pulse)*0.08;

    ctx.save();
    ctx.translate(canvas.width/2,canvas.height/2);
    ctx.rotate(rotation);
    ctx.scale(scale,scale);

    ctx.beginPath();
    ctx.arc(0,0,60,0,Math.PI*2);
    ctx.strokeStyle="rgba(0,255,136,.45)";
    ctx.lineWidth=8;
    ctx.shadowBlur=25;
    ctx.shadowColor="#00ff88";
    ctx.stroke();

    ctx.font="44px serif";
    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.fillText("🍀",0,-18);
    ctx.fillText("🍀",-18,14);
    ctx.fillText("🍀",18,14);

    ctx.restore();
}

function drawTextoTrebol(){
    if(!textoTrebol)return;
    textoTrebol.life--;
    textoTrebol.pulse+=0.15;

    const scale=1+Math.sin(textoTrebol.pulse)*0.08;
    ctx.save();
    ctx.translate(canvas.width/2,canvas.height/2-90);
    ctx.scale(scale,scale);
    ctx.font="bold 34px Verdana";
    ctx.textAlign="center";
    ctx.shadowBlur=25;
    ctx.shadowColor="#00ff88";
    ctx.fillStyle="#fff";
    ctx.fillText(textoTrebol.text,0,0);
    ctx.restore();

    if(textoTrebol.life<=0)textoTrebol=null;
}

/* ================= CAJA ================= */
const box=document.getElementById("surprise-box-container");
const msg=document.getElementById("messages-container");
const seq=document.getElementById("text-sequence");
const btnNext=document.getElementById("btn-next");
const btnRegresar=document.getElementById("btn-regresar");

box.onclick=()=>{
    musica.play().catch(()=>{});
    box.style.display="none";
    msg.style.display="block";
    seq.innerHTML="";
    let i=0;
    (function escribir(){
        if(i<texto.length){
            seq.innerHTML+=texto[i++];
            setTimeout(escribir,40);
        }else btnNext.style.display="inline-block";
    })();
};

btnNext.onclick=()=>{
    msg.style.display="none";
    btnRegresar.style.display="block";
    scene="galaxy";
    estrellas=[];
    for(let r=0;r<3;r++)
        for(let i=0;i<10;i++)
            estrellas.push(new Star(r));
};

btnRegresar.onclick=()=>{
    musica.pause();musica.currentTime=0;
    scene="waiting";
    box.style.display="block";
    btnRegresar.style.display="none";
};

/* ================= VISOR DE FOTO ================= */
const viewer=document.getElementById("photo-viewer");
const bigPhoto=document.getElementById("photo-large");

viewer.onclick=()=>viewer.style.display="none";

/* ================= CLICS ================= */
canvas.onclick=e=>{
    if(scene!=="galaxy")return;

    const cx=canvas.width/2, cy=canvas.height/2;

    if(Math.hypot(e.clientX-cx,e.clientY-cy)<90){
        for(let i=0;i<40;i++)
            trebolParticles.push(new TrebolParticle(Math.random()*Math.PI*2));

        textoTrebol={
            text:frasesTrebol[fraseIndex],
            life:60,
            pulse:0
        };
        fraseIndex=(fraseIndex+1)%frasesTrebol.length;
    }

    estrellas.forEach(s=>{
        if(s.hit(e.clientX,e.clientY)){
            for(let i=0;i<25;i++)
                sparkles.push({x:e.clientX,y:e.clientY,dx:(Math.random()-.5)*4,dy:(Math.random()-.5)*4,life:30});

            if(s.type==="photo"){
                bigPhoto.src=s.photo.src;
                viewer.style.display="flex";
            }
        }
    });
};

/* ================= ANIMACIÓN ================= */
function animate(){
    ctx.fillStyle="#050008";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    if(scene==="galaxy"){
        estrellas.forEach(s=>{s.update();s.draw();});
        drawTrebolCentral();
        drawTextoTrebol();

        if(Math.random()<0.08)corazones.push(new Heart());
        corazones.forEach((h,i)=>{h.update();h.draw();if(h.life<=0)corazones.splice(i,1);});

        trebolParticles.forEach((t,i)=>{t.update();t.draw();if(t.life<=0)trebolParticles.splice(i,1);});

        sparkles.forEach((p,i)=>{ctx.fillText("✨",p.x,p.y);p.x+=p.dx;p.y+=p.dy;p.life--;if(p.life<=0)sparkles.splice(i,1);});
    }
    requestAnimationFrame(animate);
}
animate();

onresize=()=>{canvas.width=innerWidth;canvas.height=innerHeight;};
