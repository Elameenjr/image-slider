const nextEl = document.querySelector(".next");

const prevEl =document.querySelector(".prev")

const imgsEl = document.querySelectorAll("img");

let timeout;

let currentImg = 1;

const ImageContainerEl = document.querySelector(".image-container");

nextEl.addEventListener("click", ()=>{
 currentImg++;
 clearTimeout(timeout);
 updateImg();
})
 
prevEl.addEventListener("click",()=>{
    currentImg--;
    clearTimeout(timeout);
    updateImg();

})
function updateImg(){
    if (currentImg> imgsEl.length){
        currentImg = 1;
    }else if(currentImg<1){
      currentImg = imgsEl.length;  
    }
    ImageContainerEl.style.transform = `translateX(-${(currentImg - 1) * 500}px)`;
    setTimeout(()=>{
        currentImg++;
        updateImg();
    }, 3000)
}