let nameInput = document.getElementById("name");

nameInput.addEventListener("focus", function() {
   nameInput.style.width = "400px";
   nameInput.style.transition = "width 1s";
});

nameInput.addEventListener("blur", function() {
   nameInput.style.width = "200px";
   nameInput.style.transition = "width 1s";
});


let genderSelect = document.getElementById("gender");


function chooseGender() {
    let selectedGender = genderSelect.value;
    if(selectedGender=="male"){
        document.getElementById("display-data").innerHTML=`your name Mr ${nameInput.value} `
        console.log(`Mr ${nameInput.value} `);

    }
    else{
        console.log(`Ms ${nameInput.value} `)
        document.getElementById("display-data").innerHTML=`your name Ms ${nameInput.value} `
    }

}


let sub=document.getElementById("submit");



sub.addEventListener("click", function(event) {
event.preventDefault();
chooseGender()



})




let inputPassword = document.getElementById("password");
let eyeIcon = document.getElementById("eye-icon-show");

eyeIcon.addEventListener("click", function() {
    if (inputPassword.type === "password") {
        inputPassword.type = "text";
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");
    } else {
        inputPassword.type = "password";
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }
});




let imgArr=['./perso1.webp','./pexels-anna-tarazevich-5155733.jpg','./pexels-gustavo-fring-7446735.jpg','./pexels-m-fooladi-10312123.jpg','./team1.webp']

let nex=document.getElementById('btn-next')
let prev=document.getElementById('btn-prev')
let img=document.querySelector('.myS img')
let poi=document.getElementById('point')

for(let i=0;i<imgArr.length;i++){
poi.innerHTML+=`<li class="d-inline-block mx-1"><i class="fa-solid fa-circle small"></i></li>`


}
nex.addEventListener("click",function (param) {
let step
step=imgArr.indexOf('.'+img.src.slice(21));
let all=Array.from(document.querySelectorAll('#point li'));
 step++;

if(step>=imgArr.length){
    step=0;
}
document.querySelector('.myS img').src=imgArr[step];
all.forEach((el)=>{
    el.style.color='black';
})
all[step].style.color='blue';

})


prev.addEventListener("click",function (param) {
    let step
    step=imgArr.indexOf('.'+img.src.slice(21));
    let all=Array.from(document.querySelectorAll('#point li'));

    step--;
    if(step<0){
        step=imgArr.length-1;
    }
    document.querySelector('.myS img').src=imgArr[step];
    all.forEach((el)=>{
    el.style.color='black';
})
    all[step].style.color='blue';

})

function updateStyle() {
    const paragraph = document.getElementById("textParagraph");
    const form = document.getElementById("styleForm");

        paragraph.style.fontFamily = form.fontFamily.value;
        paragraph.style.textAlign = form.textAlign.value;
        paragraph.style.lineHeight = form.lineHeight.value;
        paragraph.style.letterSpacing = form.letterSpacing.value;
        paragraph.style.textIndent = form.textIndent.value;
        paragraph.style.textTransform = form.textTransform.value;
        paragraph.style.textDecoration = form.textDecoration.value;


}


let js=[
{
imgsrc:"./perso1.webp",
dsc:"front end developer"
},

{
imgsrc:"./pexels-anna-tarazevich-5155733.jpg",
dsc:"ui ux"


}
,
{
imgsrc:"./pexels-gustavo-fring-7446735.jpg",
dsc:"back end developer"

}
,
{

imgsrc:"./pexels-m-fooladi-10312123.jpg",
dsc:"markting"


}
]
let imgs=document.getElementById('imgs-slider')
let dsc=document.getElementById("dsc")
let bar=0
window.onload=function(){
setInterval(function(){

if(bar>js.length){
bar=0
}
else{
bar++
}
imgs.src=js[bar].imgsrc
dsc.innerHTML=js[bar].dsc
},2000)
}



let twoNext=document.getElementById('two-slider-next')
let twoPre=document.getElementById('two-slider-prev')
twoNext.addEventListener('click',function(){

let step
step=imgArr.indexOf('.'+imgs.src.slice(21));
step++;
if(step>js.length){
step=0


}

imgs.src=js[step].imgsrc


})



