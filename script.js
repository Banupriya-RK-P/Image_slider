const slides=document.querySelectorAll(".slide")
const next_btn = document.querySelector(".next")
const prev_btn = document.querySelector(".prev")
const dots_container = document.querySelector(".dots")

let currentindex = 0;
let interval;

slides.forEach((_,index) => {
    const dot = document.createElement("span")
    dot.classList.add("dot")

    if(currentindex == 0)
    {
       dot.classList.add("active")
    }
    dot.addEventListener("click",()=>{
      currentindex = index
      showSlide(currentindex)
    })
    dots_container.appendChild(dot)
});
 
const dots = document.querySelectorAll(".dot")
function showSlide(index){
   slides.forEach((slide)=>slide.classList.remove("active"))
   dots.forEach((dot)=>dot.classList.remove("active"))

   slides[index].classList.add("active")
   dots[index].classList.add("active")
}
next_btn.addEventListener("click",function() {
    currentindex = (currentindex+1) % slides.length
    showSlide(currentindex)
})

prev_btn.addEventListener("click",function() {
    currentindex = (currentindex-1 + slides.length) % slides.length
    showSlide(currentindex)
})

function startAutoSlide(){
    interval =setInterval(()=>{
      currentindex = (currentindex+1) % slides.length
       showSlide(currentindex)  
    },3000)
}

function stopAutoSlide() {
  clearInterval(interval);
}

// Pause on hover
document.querySelector(".slider").addEventListener("mouseover", stopAutoSlide);
document.querySelector(".slider").addEventListener("mouseout", startAutoSlide);

// Start autoplay
startAutoSlide();