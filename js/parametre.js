const tabEntreprise=["PlasticaEE","BioTech","Plastica"]
const tabType=["Plastique","Biologique","Electronique"]
const costType=[0.5,0.3,0.7]
const costEntreprise=[0.3,0.6,0.5]
const typeSelect=document.querySelector(".js-type-select")
const entrepriseSelect=document.querySelector(".js-entreprise-select0")
const money=document.querySelector(".js-money")
const inputQuantite=document.querySelector(".js-quantity-kg")

const imgArea=document.querySelector(".js-img-area")
const importBtn=document.querySelector(".js-import-btn")
const importVideo=document.querySelector(".import-video")
const imgImport=document.querySelector(".image-pub-import")

importVideo.onchange=()=>{
    imgArea.classList.remove("invisible")
    if(!imgImport.classList.contains("invisible")) imgImport.classList.add("invisible")
    imgArea.src=URL.createObjectURL(importVideo.files[0])
    importBtn.classList.add("invisible")
}

const emojiSend=document.querySelector(".js-send")
const typeDechet=document.querySelector(".annonce-body-details")

const offreRadio=document.querySelector(".js-offre")
const astuceRadio=document.querySelector(".js-astuce")
offreRadio.addEventListener("change",(e)=>{
    if(e.target.checked){
        emojiSend.classList.remove("invisible")
        typeDechet.classList.remove("invisible")
        // quantiteDechet.classList.remove("invisible")
    }
})
astuceRadio.addEventListener("change",(e)=>{
    if(e.target.checked){
        emojiSend.classList.add("invisible")
        typeDechet.classList.add("invisible")
        // quantiteDechet.classList.add("invisible")
    }
})

const annonceBody=document.querySelector(".annonce")
const annonceBodyBg=document.querySelector(".js-bg-AB")
const annonceBodyColor=document.querySelector(".js-bg-AB2")
const textAnnonce=document.querySelector(".js-text-pub")
annonceBodyBg.addEventListener("input",()=>{
    annonceBody.style.backgroundColor=annonceBodyBg.value
    textAnnonce.style.backgroundColor=annonceBodyBg.value
    typeSelect.style.backgroundColor=annonceBodyBg.value
    entrepriseSelect.style.backgroundColor=annonceBodyBg.value
    inputQuantite.style.backgroundColor=annonceBodyBg.value
})
annonceBodyColor.addEventListener("input",()=>{
    annonceBody.style.color=annonceBodyColor.value
    textAnnonce.style.color=annonceBodyColor.value
    typeSelect.style.color=annonceBodyColor.value
    entrepriseSelect.style.color=annonceBodyColor.value
    inputQuantite.style.color=annonceBodyColor.value
})

//calcul prix d'une offre
let indexType=0
let indexEntreprise=0
let moneyValue
function CalculMoneyValue(){
    money.innerHTML=0.00
    indexType=tabType.indexOf(typeSelect.value)
    indexEntreprise=tabEntreprise.indexOf(entrepriseSelect.value)
    moneyValue=inputQuantite.value*costEntreprise[indexEntreprise]*costType[indexType]
    money.innerHTML=moneyValue.toFixed(2)

}
inputQuantite.addEventListener("input",()=>{
    CalculMoneyValue()    
})
typeSelect.addEventListener("change",()=>{
    CalculMoneyValue()    
})
entrepriseSelect.addEventListener("change",()=>{
    CalculMoneyValue()    
})

const annonceBorderColor=document.querySelector(".js-bg-AB3")
const zoneImgPub=document.querySelector(".zone-img-pub")
annonceBorderColor.addEventListener("input",()=>{
    typeSelect.style.border=`solid 2px ${annonceBorderColor.value}`
    entrepriseSelect.style.border=`solid 2px ${annonceBorderColor.value}`
    inputQuantite.style.border=`solid 2px ${annonceBorderColor.value}`
    zoneImgPub.style.border=`dashed 2px ${annonceBorderColor.value}`
    textAnnonce.style.border=`solid 2px ${annonceBorderColor.value}`
})