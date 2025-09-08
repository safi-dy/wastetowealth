//On recupere le solde de l'utilisateur actuel
let soldUser=0
const camImport=document.querySelector(".cam")
const importVideo=document.querySelector(".import-video")
const pdpPhoto=document.querySelector(".urphoto")
const chevronRight=document.querySelector(".js-chevron-right")
let weekNumber=1
const weekArea=document.querySelector("#number-week")
importVideo.onchange=()=>{
            pdpPhoto.src=URL.createObjectURL(importVideo.files[0])
        }
        //code de nombre aleatoire pour creer des visuels differents des nouveaux transactions
const alls=document.querySelectorAll(".all")
        function changeStats(el){
            if(el!=0){
                    weekArea.innerHTML=weekNumber;
                    weekNumber++
                    alls.forEach(el=>{
                    el.innerHTML=""
                    el.innerHTML="+"+Math.floor(Math.random()*9+1)
                })
            }
        }
        function statsToZero(){
            alls.forEach(el=>{
                el.innerHTML=0
            })
        }

fetch("http://localhost/WastetoWealth/fetch/fetchSoldeUser.php").then(res=>{
    if(!res.ok) console.log("il y a eu une erreur")
    return res.json()
}).then(data=>{
    soldUser=data[0].solde
    chevronRight.addEventListener("click",()=>{
            changeStats(soldUser)
        })

    if(soldUser==0){
        statsToZero()
    }
    else{
        changeStats()
    }
})
       