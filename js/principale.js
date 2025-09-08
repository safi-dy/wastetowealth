



              /*const imgAreaa=document.querySelector(".js-img-area")
const importVideo=document.querySelector(".import-video")
importVideo.onchange=()=>{
    imgAreaa.classList.remove("invisible")
    imgAreaa.src=URL.createObjectURL(importVideo.files[0])
}
*/

//On reccupere tous les utilisateurs
const currentSolde=document.querySelector(".js-current-solde")
let tabUser
fetch("http://localhost/WastetoWealth/fetch/fetchUsers.php").then(res=>{
    if(!res.ok) console.log("il y a eu une erreur")
    return res.json()
}).then(data=>{
    tabUser=[...data]
})

//On recupere le solde de l'utilisateur actuel
let soldUser
fetch("http://localhost/WastetoWealth/fetch/fetchSoldeUser.php").then(res=>{
    if(!res.ok) console.log("il y a eu une erreur")
    return res.json()
}).then(data=>{
    soldUser=data[0].solde
    currentSolde.innerHTML=soldUser
})

const tabAnnonceType=document.querySelectorAll(".js-type-annonce")
//variable svg pour not found
const svgNotFoundResult=document.querySelector(".js-svg-result-not-found")
const svgInitial=document.querySelector(".js-svg-initial")

//recherche dynamique des personnes ou entreprises
const resultArea=document.querySelector(".extras-result")
const inputSearchExtra=document.querySelector(".js-search-extra")
const industryBtn=document.querySelector(".js-industry-type")
const manBtn=document.querySelector(".js-man-type")
const allBtn=document.querySelector(".js-all-type")
const focusedBackground=document.querySelector(".js-filter-focused")

let tabFilterResult=[]
resultArea.innerHTML=""


const textPub=document.querySelectorAll(".js-text-pub")
const jsBtnModifys=[...document.querySelectorAll(".js-btn-modify")]
const jsTypeDechet=document.querySelectorAll(".js-type-dechet")
const jsNomEntreprise=document.querySelectorAll(".js-nom-entreprise")
const jsQuantiteDechet=document.querySelectorAll(".js-quantite-dechet")
const jsTabMoneyElement=document.querySelectorAll(".js-money")

/**
 * Apres la recuperation des données en PHP ,
 * on les données propres a chaque publications d'un utilisateur
 * pour sauvegarder les valeurs précedent , en cas d'annulation d'une modication d'annonce
//  */
let tabPrevious=[]
    for(let i=0;i<jsBtnModifys.length;i++){
        let previousDataPub={}
        previousDataPub.text=textPub[i].textContent
        previousDataPub.type=jsTypeDechet[i].innerHTML
        previousDataPub.entreprise=jsNomEntreprise[i].innerHTML
        previousDataPub.quantite=jsQuantiteDechet[i].innerHTML
        previousDataPub.moneyValue=jsTabMoneyElement[i].textContent
        tabPrevious.push(previousDataPub)
    }


/**
 * Code pour modifier l'etat d'une j'adore
 */    
const jsHearts=document.querySelectorAll(".js-heart")
jsHearts.forEach((el,i)=>{
    el.addEventListener("click",()=>{
        if(el.getAttribute("src")=="images/heart.png") {
            el.setAttribute("src","images/heart_active.png")
            if(jsLikes[i].getAttribute("src")=="images/like_active.png") jsLikes[i].setAttribute("src","images/like.png")
            //on fait une requete PHP
        }
        else {
            el.setAttribute("src","images/heart.png")
            //on fait une requete PHP
        }
    })
})

/**
 * Code pour modifier l'etat d'une like
 */
const jsLikes=document.querySelectorAll(".js-like")
jsLikes.forEach((el,i)=>{
    el.addEventListener("click",()=>{
        if(el.getAttribute("src")=="images/like.png"){
            el.setAttribute("src","images/like_active.png")
            if(jsHearts[i].getAttribute("src")=="images/heart_active.png") jsHearts[i].setAttribute("src","images/heart.png")
        }
        else {
            el.setAttribute("src","images/like.png")
            //on fait une requete PHP
        }
    })
})

/**
 * Fonction qui verifie si une annonce est encore en train d'être modifier , si oui return false
 * @param {HTMLButtonElement} button 
 */
function ModifyDone(button){
    if(button.textContent=="Enregistrer" && button.classList.contains("modifying")) return false
    return true
}

/**
 * Fonction qui restaure les donnees precedent lors de l'annulation du modification d' annnonce
 * @param  {HTMLElement} restaures{Array} 
 */
function RestaureAnnonce(...restaures){
    restaures[0].innerHTML=tabPrevious[restaures[4]].text 
    restaures[1].innerHTML=tabPrevious[restaures[4]].type 
    restaures[2].innerHTML=tabPrevious[restaures[4]].entreprise 
    restaures[3].innerHTML=tabPrevious[restaures[4]].quantite
    restaures[5].innerHTML=tabPrevious[restaures[4]].moneyValue   
}


const jsCancelModifys=document.querySelectorAll(".js-cancel-modify")

/**
 * Lors du click du boutton d'annulatioon de la publication
 */
jsCancelModifys.forEach((el,i)=>{
        el.addEventListener("click",()=>{
            jsBtnModifys[i].classList.remove("modifying")
            jsBtnModifys[i].innerHTML="Modifier"
            jsBtnModifys[i].classList.remove("btn-enregistrer")
            el.classList.add("invisible")
            RestaureAnnonce(textPub[i],jsTypeDechet[i],jsNomEntreprise[i],jsQuantiteDechet[i],i,jsTabMoneyElement[i])
        })
})

/**
 * Variable pour stocker l'element input de la quantite de l'annonce qui est en cours de modification
 */
let inputKgModif

/**
 * Tableaux des constantes pour varier le gain d'une offre en fonction du type de dechet ,
 * de l'entreprise choisi , et du quantité
 */
const tabEntreprise=["PlasticaEE","BioTech","Plastica","Kopakelatra","E-Electronica"]
const tabType=["Plastique","Biologique","Electronique","Métalique"]
const costType=[0.5,0.3,0.73,0.65]
const costEntreprise=[0.3,0.6,0.5,0.85,0.98]

/**
 * variables qui servent a selectionner les elements d'une annonce
 *  et pour le calcul du nouveau gain d'une offre
 */
let typeSelectModif
let entrepriseSelectModif
let money
let indexType=0
let indexEntreprise=0
let moneyValue=0.00

/**
 * Fonction qui retire la class CSS "modifying"
 * @param {Array} t 
 */
function removeModifying(t){
    t.forEach(el=>{
        if(el.classList.contains("modifying"))
            el.classList.remove("modifying")
    })
}


/**
 * @param {Array} t
 * @returns {boolean}
 * Fonction qui verifie si une annonce est en cours de modifications 
 */
function InModifying(t){
    let ok=false
    t.forEach(el=>{
        if(el.classList.contains("modifying")) ok=true
    })
    return ok
}


//Lorsqu'on clique sur le boutton Modifier d'une publication
jsBtnModifys.forEach((el,i)=>{
    el.addEventListener("click",()=>{
    if(el.textContent=="Modifier" && !InModifying(jsBtnModifys)){ 
        el.innerHTML="Enregistrer"
        el.classList.add("btn-enregistrer")
        el.classList.add("modifying")
        textPub[i].innerHTML=`<textarea>${tabPrevious[i].text}</textarea>`
        jsCancelModifys[i].classList.remove("invisible")
        if(tabAnnonceType[i].textContent=="OFFRE !"){
            tabInKG=undefined
            jsTypeDechet[i].innerHTML=`
            <img src="images/type.png" alt="">
            <label>TYPE : </label> 
            <select name="" class="type-select js-type-select-modif" id="">
                <option value="Plastique" class="js-type-select-option">Plastique</option>
                <option value="Biologique" class="js-type-select-option">Biologique</option>
                <option value="Electronique" class="js-type-select-option">Electronique</option>
                <option value="Métalique" class="js-type-select-option">Métalique</option>
            </select>
        `
        jsNomEntreprise[i].innerHTML=`
            <img src="images/industry.png" alt=""/>
            <label>ENTREPRISE :</label> 
            <select name="" class="js-entreprise-select0-modif" id="">
                <option value="PlasticaEE">PlasticaEE</option>
                <option value="BioTech">BioTech</option>
                <option value="Plastica">Plastica</option>
                <option value="Kopakelatra">Kopakelatra</option>
                <option value="E-Electronica">E-Electronica</option>
            </select>
        `
        jsQuantiteDechet[i].innerHTML=`
            <img src="images/kg.png" alt="">
            <label>QUANTITE :</label>
            <input type="number" placeholder="En kG" class="inKg" value="0"/>
        `
        inputKgModif=document.querySelector(".inKg")
        typeSelectModif=document.querySelector(".js-type-select-modif")
        entrepriseSelectModif=document.querySelector(".js-entreprise-select0-modif")
        
        inputKgModif.addEventListener("input",()=>{
            CalculMoneyValue(jsTabMoneyElement[i])
        })
        typeSelectModif.addEventListener("change",()=>{
            CalculMoneyValue(jsTabMoneyElement[i])
        })
        entrepriseSelectModif.addEventListener("change",()=>{
            CalculMoneyValue(jsTabMoneyElement[i])
        })
            }
        }
        
     



    else if(ModifyDone(el) && !InModifying(jsBtnModifys)){
        el.innerHTML="Modifier"
        el.classList.remove("btn-enregistrer")
        removeModifying(jsBtnModifys)
        jsCancelModifys[i].classList.add("invisible")
        //on envoie une requete PHP (Update)    
     }
    else console.log("une annonce est en cours de modification")
    })
})

/**
 * Fonction qui calcul le gain de l'offre en fonction du quantite , type , et de l'entreprise
 * @param {HTMLElement} el 
 */
function CalculMoneyValue(el){
    el.innerHTML=0.00
    indexType=tabType.indexOf(typeSelectModif.value)
    indexEntreprise=tabEntreprise.indexOf(entrepriseSelectModif.value)
    moneyValue=inputKgModif.value*costEntreprise[indexEntreprise]*costType[indexType]
    el.innerHTML=moneyValue.toFixed(2)

}


//Code pour l'icon parametre
const parameter=document.querySelector(".js-parameter")
const extras=document.querySelector(".js-extras")
const parameterArea=document.querySelector(".js-parameterArea")
parameter.addEventListener("click",()=>{
    RemoveAllFocus()
    if(!svgNotFoundResult.classList.contains("invisible")) 
        svgNotFoundResult.classList.add("invisible")
    
    if(!svgInitial.classList.contains("invisible")) 
        svgInitial.classList.add("invisible")

    inputSearchExtra.value=""
    if(parameterArea.classList.contains("invisible")){
        parameterArea.classList.remove("invisible")
        extras.classList.add("invisible")
    }
    else {
        parameterArea.classList.add("invisible")
        extras.classList.remove("invisible") 
        svgInitial.classList.remove("invisible")

    }
})

function RemoveAllFocus(){
    if(focusedBackground.classList.contains("all-focused"))
       focusedBackground.classList.remove("all-focused")
    else if(focusedBackground.classList.contains("man-focused"))
       focusedBackground.classList.remove("man-focused")
    else focusedBackground.classList.remove("industry-focused")
    industryBtn.setAttribute("src","images/industry_white.png")
    allBtn.setAttribute("src","images/all.png")
    manBtn.setAttribute("src","images/man.png")
    // svgInitial.classList.remove("invisible")
    resultArea.innerHTML=""
}
inputSearchExtra.addEventListener("input",(e)=>{
    svgInitial.classList.add("invisible")
    resultArea.innerHTML=""
    tabFilterResult=[]
    tabUser.forEach(el=>{
        if(el.Nom.includes(e.target.value) || el.Nom.includes(e.target.value.toUpperCase())){
            tabFilterResult.push(el)
            resultArea.innerHTML+=
           `<div class="single-result">
                <img src="images/${el.image}" alt=""/>
                <h3>${el.Nom}</h3>
                <img src="images/send2.png" class="send2" alt=""/>
                <span>${el.type}</span>
            </div>`
        }
        if(tabFilterResult.length>0){
            if(!svgNotFoundResult.classList.contains("invisible")) svgNotFoundResult.classList.add("invisible") 
            if(focusedBackground.classList.contains("industry-focused"))
                focusedBackground.classList.remove("industry-focused")
            else if(focusedBackground.classList.contains("man-focused"))
                focusedBackground.classList.remove("man-focused")
            focusedBackground.classList.add("all-focused")
        }
        if(e.target.value.length==0 || tabFilterResult.length==0) 
        {
            tabFilterResult=[]
            RemoveAllFocus()
            if(svgNotFoundResult.classList.contains("invisible")) svgNotFoundResult.classList.remove("invisible")
            resultArea.innerHTML=""
            if(focusedBackground.classList.contains("industry-focused"))
                focusedBackground.classList.remove("industry-focused")
            else if(focusedBackground.classList.contains("man-focused"))
                focusedBackground.classList.remove("man-focused")
            
            else if(focusedBackground.classList.contains("all-focused"))
                focusedBackground.classList.remove("all-focused")
        }
        if(e.target.value.length==0){
            if(!svgNotFoundResult.classList.contains("invisible")) svgNotFoundResult.classList.add("invisible")
            if(svgInitial.classList.contains("invisible")) svgInitial.classList.remove("invisible")
        }
        
    })
})
industryBtn.addEventListener("click",(e)=>{
    resultArea.innerHTML=""
    if(tabFilterResult.length>0){
        if(focusedBackground.classList.contains("all-focused"))
            focusedBackground.classList.remove("all-focused")
        else if(focusedBackground.classList.contains("man-focused"))
            focusedBackground.classList.remove("man-focused")
        focusedBackground.classList.add("industry-focused")
    }
    tabFilterResult.forEach(el=>{
        if(el.type=="Entreprise"){
            resultArea.innerHTML+=
           `<div class="single-result">
                <img src="images/${el.image}" alt=""/>
                <h3>${el.Nom}</h3>
                <img src="images/send2.png" class="send2" alt=""/>
                <span>${el.type}</span>
            </div>`
        }
     })
})
allBtn.addEventListener("click",(e)=>{
    resultArea.innerHTML=""
    if(tabFilterResult.length>0){
        if(focusedBackground.classList.contains("industry-focused"))
            focusedBackground.classList.remove("industry-focused")
        else if(focusedBackground.classList.contains("man-focused"))
            focusedBackground.classList.remove("man-focused")
        focusedBackground.classList.add("all-focused")
    }
    tabFilterResult.forEach(el=>{
            resultArea.innerHTML+=
           `<div class="single-result">
                <img src="images/${el.image}" alt=""/>
                <h3>${el.Nom}</h3>
                <img src="images/send2.png" class="send2" alt=""/>
                <span>${el.type}</span>
            </div>`
     })
})
manBtn.addEventListener("click",(e)=>{
    resultArea.innerHTML=""
    if(tabFilterResult.length>0){
        if(focusedBackground.classList.contains("industry-focused"))
            focusedBackground.classList.remove("industry-focused")
        else if(focusedBackground.classList.contains("all-focused"))
        focusedBackground.classList.remove("all-focused")
        focusedBackground.classList.add("man-focused")
    }
    tabFilterResult.forEach(el=>{
        if(el.type=="Membre"||el.type=="Admin"){
            resultArea.innerHTML+=
           `<div class="single-result">
                <img src="images/${el.image}" alt=""/>
                <h3>${el.Nom}</h3>
                <img src="images/send2.png" class="send2" alt=""/>
                <span>${el.type}</span>
            </div>`
        }
    })
})

/**
 * code pour les liens de navigations
 */
const tabNavLinkImg=[
    "images/customer.png",
    "images/publication.png",
    "images/transaction.png",
    "images/message.png",
]

/**
 * @param {HTMLButtonElement} tabBtnEl 
 * @param {HTMLImageElement} tabImgEl 
 */
function removeAllFocusedNav(tabBtnEl,tabImgEl){
    tabBtnEl.forEach(el=>{
        if(el.classList.contains("link-nav-focused")){
            el.classList.remove("link-nav-focused")
        }
    })
    tabImgEl.forEach(el=>{
        if(!el.classList.contains("invisible")){
            el.classList.add("invisible")
        }
    })
}

const tabLinkImg=document.querySelectorAll(".js-nav-img")
const tabLinkBtn=document.querySelectorAll(".js-nav-btn")
tabLinkBtn.forEach((el,i)=>{
    el.addEventListener("click",(e)=>{
        // e.preventDefault()
        removeAllFocusedNav(tabLinkBtn,tabLinkImg)
        tabLinkImg[i].classList.remove("invisible")
        tabLinkImg[i].setAttribute("src",tabNavLinkImg[i])
        if(!tabLinkBtn[i].classList.contains("link-nav-focused"))
            tabLinkBtn[i].classList.add("link-nav-focused")
    })
})