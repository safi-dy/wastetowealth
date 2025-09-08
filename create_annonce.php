<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="css/create_annonce.css"/>
    <style>
        .nb {
            opacity: 35%;
            color:#Fff;
            margin-top:15%;
            padding:15px;
            margin-left:10px;
            animation: blink 2s infinite alternate;
        }
        @keyframes blink {
            from{opacity:10%}
            to{opacity:35%}
        }
    </style>
</head>
<body>
<?php session_start();?>
    <a href="#" class="js-link-create-annonce"></a>
    <div class="container">
      <nav>
        <div>
            <a href="principale.php?nom=Publications"><img src="images/backgrounds.png" class="back" alt=""/></a>
        </div>
        <p class="nb">Note : lorsque vous creez une annonce, l'image à importer
        doit etre dans le dossier "WastetoWealth/images/"</p>
      </nav>
        <div class="main">
            <div class="annonce">
                <div class="annonce-delete">
                    <button class="publish">Publier</button>
                </div>
                <!-- <img src="images/menu.png" class="annonce-delete" alt=""/> -->
                <div class="annonce-head">
                    <div class="img">
                        <img 
                        <?php
                            echo 'src="images/'.$_GET['pdp'].'"';
                        ?>
                        class="pdp-annonce"/>
                    </div>
                    <p class="pdp-annonce-text invisible"><?php echo $_GET['pdp'];?></p>
                    <div>
                        <h2 class="js-username"><?php echo $_SESSION['name']; ?></h2>
                        <span class="state">Admin</span>
                    </div>
                </div>
                <div class="types">
                    <div class="types-annonces">
                        <div class="choice"><input type="radio" class="js-offre invisible" name="type-annonce"  value="offre" id="offre" checked><label for="offre" class="offre"><img src="images/market.png" alt="" srcset=""><h3>Offre</h3></label></div>
                        <div class="choice astuce"><input type="radio" class="js-astuce invisible" name="type-annonce" value="astuce" id="astuce"><label for="astuce"><img src="images/give_100px.png" alt=""><h3>Astuce</h3></label></div>
                    </div>
                    <div class="types-interactions">
                        <div class="interactions-after">
                            <img src="images/good_quality.png" title="j'aime" alt=""/>
                            <img src="images/following_60px.png" title="j'adore" alt=""/>
                            <img src="images/speech_60px.png" title="commentaire" alt=""/>
                            <img src="images/msg.png" class="js-send" title="envoyer message" alt=""/>
                        </div>
                        
                    </div>
                </div>
                <p class=" text-pub">
                    <textarea class="js-text-pub">Votre texte pour l'annonce</textarea>
                </p>
                <div class="annonce-body">
                    <div class="annonce-body-details">
                        <div class="type annonce-offre">
                            <img src="images/type.png" alt="">
                            <label>TYPE: </label> 
                            <select name="" class="type-select js-type-select" id="">
                                <option value="Plastique" class="js-type-select-option">Plastique</option>
                                <option value="Biologique" class="js-type-select-option">Biologique</option>
                                <option value="Electronique" class="js-type-select-option">Electronique</option>
                                <option value="Métalique" class="js-type-select-option">Métalique</option>
                            </select>
                        </div>
                        <div class="js-entreprise-select annonce-offre">
                            <img src="images/industry.png" alt=""/>
                            <label>ENTREPRISE:</label> 
                            <select name="" class="js-entreprise-select0" id="">
                                <option value="PlasticaEE" class="js-entreprise-select-option">PlasticaEE</option>
                                <option value="BioTech" class="js-entreprise-select-option">BioTech</option>
                                <option value="Plastica" class="js-entreprise-select-option">Plastica</option>
                                <option value="Kopakelatra">Kopakelatra</option>
                                <option value="E-Electronica">E-Electronica</option>
                            </select>
                        </div>
                    </div>
                    <div class="quant-total">
                        <div class="js-quantite-dechet">
                            <img src="images/kg.png" alt="">
                            <label>QUANTITE:</label>
                            <input type="number" placeholder="En kG" class="js-quantity-kg" value="0"/>
                        </div>
                        <section class="total">
                           <img src="images/price_tag_128px.png" class="price" alt=""> 
                           <span class="money-parent">Total : <span class="money js-money">0.00</span> </span>
                           <img src="images/euro.png" class="price" alt=""/>
                        </section>
                    </div>
                    <div class="zone-img-pub">
                        <label for="import">
                            <img src="images/galleries.png" class="image-pub-import" alt=""/>
                        </label>
                        <label for="import" class="js-import-btn">Importer une photo</label>
                        <input type="file" class="invisible import-video" id="import"/>
                        <img src="" class="image-pub js-img-area invisible" alt=""/>
                    </div>
                </div>
                </div>
        </div>
    </div>
    <script>
        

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
const typeDechet=document.querySelector(".annonce-offre");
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
const textAnnonce=document.querySelector(".js-text-pub")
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

    </script>
</body>
</html>