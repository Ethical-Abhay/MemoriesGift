// Smooth scroll
function scrollToMemories(){
  document.getElementById("memories").scrollIntoView({behavior:"smooth"});
}

// AOS init
AOS.init({duration:1200,easing:'ease-in-out',once:true});

// Load gallery images
const gallery=document.getElementById("gallery");
const totalPhotos=50; // adjust as needed
for(let i=1;i<=totalPhotos;i++){
  const img=document.createElement("img");
  const num=i.toString().padStart(3,'0'); // photo001.jpg format
  img.src=`images/photo${num}.jpg`;
  img.alt=`Memory ${i}`;
  img.loading="lazy";
  img.setAttribute("data-aos","zoom-in");
  gallery.appendChild(img);
}

// Floating hearts background
const canvas=document.getElementById("hearts");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
let hearts=[];
for(let i=0;i<50;i++){
  hearts.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    size:Math.random()*6+2,
    speed:Math.random()*0.5+0.3,
    color:`rgba(255,105,180,${Math.random()})`
  });
}
function drawHearts(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  hearts.forEach(h=>{
    ctx.beginPath();
    ctx.arc(h.x,h.y,h.size,0,Math.PI*2);
    ctx.fillStyle=h.color;
    ctx.fill();
    h.y-=h.speed;
    if(h.y<0){h.y=canvas.height;h.x=Math.random()*canvas.width;}
  });
  requestAnimationFrame(drawHearts);
}
drawHearts();
window.addEventListener("resize",()=>{
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
});

// ===== ZIP Download for Gallery Photos =====
const zipScript=document.createElement("script");
zipScript.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
document.body.appendChild(zipScript);
const saveScript=document.createElement("script");
saveScript.src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js";
document.body.appendChild(saveScript);

document.getElementById("downloadGallery").addEventListener("click",async()=>{
  const zip=new JSZip();
  const folder=zip.folder("Gallery_Photos");
  const totalPhotos=50; // same as gallery count
  const promises=[];
  for(let i=1;i<=totalPhotos;i++){
    const num=i.toString().padStart(3,'0');
    const url=`images/photo${num}.jpg`;
    promises.push(
      fetch(url).then(res=>res.blob()).then(blob=>folder.file(`photo${num}.jpg`,blob))
    );
  }
  await Promise.all(promises);
  zip.generateAsync({type:"blob"}).then(content=>{
    saveAs(content,"Gallery_Photos.zip");
  });
});
