//보라머리
const purpleHair = document.querySelector('#purpleHair');
const purpleHairBtn =document.querySelector('#purpleHairBtn');
//노랑 눈
const yelloEyeBtn = document.querySelector("#yelloEyeBtn");
const yelloEye = document.querySelector("#yelloEye");
//입
const mouthBtn = document.querySelector("#mouthBtn");
const cuteMouth = document.querySelector("#cuteMouth");
//보라눈
const purpleEyeBtn = document.querySelector("#purpleEyeBtn");
const purpleEye = document.querySelector("#purpleEye");
//파랑 원피스 
const blueDressBtn = document.querySelector("#blueDressBtn");
const blueDress = document.querySelector("#blueDress");

purpleHairBtn.addEventListener('click',()=>{
    
    if (purpleHair.style.display === 'none'){
       
        purpleHair.style.display = 'block'
    }else{
        purpleHair.style.display = 'none'
    }
})



mouthBtn.addEventListener('click',()=>{
    
    if (cuteMouth.style.display === 'none'){
       
        cuteMouth.style.display = 'block'
    }else{
        cuteMouth.style.display = 'none'
    }
})



purpleEyeBtn.addEventListener('click',()=>{

     yelloEye.style.display = 'none';
    if (purpleEye.style.display === 'none'){
       
        purpleEye.style.display = 'block'
    }else{
        purpleEye.style.display = 'none'
        
    }
})



yelloEyeBtn.addEventListener('click',()=>{

    purpleEye.style.display = 'none';
    if (yelloEye.style.display === 'none'){
       
        yelloEye.style.display = 'block'
    }else{
        yelloEye.style.display = 'none'
    }
})



blueDressBtn.addEventListener('click',()=>{
    
    if (blueDress.style.display === 'none'){
       
        blueDress.style.display = 'block'
    }else{
        blueDress.style.display = 'none'
    }
})