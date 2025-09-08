

const tabEntreprise=["PlasticaEE","BioTech","Plastica","Kopakelatra","E-Electronica"]
const username=document.querySelector(".js-username")
const tabType=["Plastique","Biologique","Electronique","Métalique"]
const costType=[0.5,0.3,0.73,0.65]
const costEntreprise=[0.3,0.6,0.5,0.85,0.98]
const typeSelect=document.querySelector(".js-type-select")
const entrepriseSelect=document.querySelector(".js-entreprise-select0")
const money=document.querySelector(".js-money")
const inputQuantite=document.querySelector(".js-quantity-kg")

const imgArea=document.querySelector(".js-img-area")
const importBtn=document.querySelector(".js-import-btn")
const importVideo=document.querySelector(".import-video")
const imgImport=document.querySelector(".image-pub-import")
let imagePubPath="01.jpeg"
importVideo.onchange=()=>{
    imgArea.classList.remove("invisible")
    if(!imgImport.classList.contains("invisible")) imgImport.classList.add("invisible")
    imgArea.src=URL.createObjectURL(importVideo.files[0])
    importBtn.classList.add("invisible")
    imagePubPath=importVideo.files[0].name
}

const emojiSend=document.querySelector(".js-send");
const typeDechet=document.querySelector(".annonce-body-details");
const quant_total=document.querySelector(".quant-total");

let valueRadio="offre"
const offreRadio=document.querySelector(".js-offre")
const astuceRadio=document.querySelector(".js-astuce")
offreRadio.addEventListener("change",(e)=>{
    if(e.target.checked){
        emojiSend.classList.remove("invisible");
        typeDechet.classList.remove("invisible");
        quant_total.classList.remove("invisible");
    }
})
astuceRadio.addEventListener("change",(e)=>{
    if(e.target.checked){
        emojiSend.classList.add("invisible");
        typeDechet.classList.add("invisible");
        quant_total.classList.add("invisible");
    }
})

// const annonceBody=document.querySelector(".annonce")
// const annonceBodyBg=document.querySelector(".js-bg-AB")
// const annonceBodyColor=document.querySelector(".js-bg-AB2")
// const textAnnonce=document.querySelector(".js-text-pub")
// annonceBodyBg.addEventListener("input",()=>{
//     annonceBody.style.backgroundColor=annonceBodyBg.value
//     textAnnonce.style.backgroundColor=annonceBodyBg.value
//     typeSelect.style.backgroundColor=annonceBodyBg.value
//     entrepriseSelect.style.backgroundColor=annonceBodyBg.value
//     inputQuantite.style.backgroundColor=annonceBodyBg.value
// })
// annonceBodyColor.addEventListener("input",()=>{
//     annonceBody.style.color=annonceBodyColor.value
//     textAnnonce.style.color=annonceBodyColor.value
//     typeSelect.style.color=annonceBodyColor.value
//     entrepriseSelect.style.color=annonceBodyColor.value
//     inputQuantite.style.color=annonceBodyColor.value
// })

//calcul prix d'une offre
let indexType=0
let indexEntreprise=0
let moneyValue=0.00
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

// const annonceBorderColor=document.querySelector(".js-bg-AB3")
const zoneImgPub=document.querySelector(".zone-img-pub")
// annonceBorderColor.addEventListener("input",()=>{
//     typeSelect.style.border=`solid 2px ${annonceBorderColor.value}`
//     entrepriseSelect.style.border=`solid 2px ${annonceBorderColor.value}`
//     inputQuantite.style.border=`solid 2px ${annonceBorderColor.value}`
//     zoneImgPub.style.border=`dashed 2px ${annonceBorderColor.value}`
//     textAnnonce.style.border=`solid 2px ${annonceBorderColor.value}`
// })

//Lorsque'on clique sur le boutton publier
const pdpSrc=document.querySelector(".pdp-annonce-text")
let userDat
let ch
const publishBtn=document.querySelector(".publish")
const linkCreateAnnonce=document.querySelector(".js-link-create-annonce")
publishBtn.addEventListener("click",()=>{
    
    let chaine=textAnnonce.value;
    let chaineTextPub=encodeURIComponent(chaine)
    if(astuceRadio.checked)
     {
        valueRadio="astuce"
        ch="&moneyValue="+0
     }
     else ch="&moneyValue="+moneyValue.toFixed(2)+"" 
    chaine="principale.php?typeAnnonce="+valueRadio+"&imagePubPath="+imagePubPath+"&text="+chaineTextPub+"&nomCreate=nomCreate&quantite="+inputQuantite.value+"&entreprise="+entrepriseSelect.value+"&type="+typeSelect.value+""+ch+""+"&pdp="+pdpSrc.textContent
    linkCreateAnnonce.setAttribute("href",chaine)
    linkCreateAnnonce.click()
})
