

//dark mode session
const darkModeCheck=_getClass("#darkmode-toggle")
darkModeCheck.addEventListener("click",()=>{
    if(sessionStorage.getItem("isDark")!==null){
        sessionStorage.removeItem("isDark")
    }
    else{
        sessionStorage.setItem("isDark","ok")
    }
})

if(sessionStorage.getItem("isDark")!==null){
    darkModeCheck.checked=true
}

//--------------------------------------------------


const signUpBtn=_getClass(".sign-up-btn")

let container1=document.querySelector(".containera-1");
let container2=document.querySelector(".containera-2");
let container3=document.querySelector(".containera-3");
    

//fonction qui fait apparaitre "gagner de l'argent"
const gagnerArgentAppear=_getClass(".gagnerArgentAppear")
setTimeout(()=>{
    gagnerArgentAppear.classList.remove("transparent")
    gagnerArgentAppear.classList.add("span-2")
},1200);

//fonction qui fait apparaitre "sauvez la planet"
const savePlanet=_getClass(".planet")
setTimeout(()=>{
    savePlanet.classList.remove("transparent")
    savePlanet.classList.add("span-3")
},2200)

//animation frame line3
const frameline=_getClass(".farme-line3")
setTimeout(()=>{
    frameline.classList.remove("transparent")
    frameline.classList.add("typin2")
},1900);


function _getClass(e){
    return document.querySelector(e)
}

//le boutton voir plus fait apparaitre le deuxieme image sur l'accueil
const readMore=_getClass(".read-more")
const monitor=_getClass(".monitor")
const image=_getClass(".image")
const containeras=_getClass(".containeras")
readMore.addEventListener("click",()=>{
    let chaine=""
    let timer;
    for(let i=0;i<6;i++) chaine+=readMore.textContent[i]
    if(chaine=="voir p"){
        image.classList.add("invisible")
        monitor.classList.remove("invisible")
        containeras.classList.remove("invisible")
        readMore.innerHTML=`voir moins <img src="images/left.png" class="arrowRight">`
     
    animePoppup()
    timer=setInterval(()=>{
        //on fait apparaitre le container-1, on attend 3seconde pour masquer container 1
        setTimeout(()=>{
            container1.classList.add("container-1-show")
        },1000)
        setTimeout(()=>{
            signInBtn.classList.add("animateBorder")
        },1200)
        setTimeout(()=>{
            container1.classList.remove("container-1-show")
            signInBtn.classList.remove("animateBorder") 
        },4000)
        //on fait apparaitre le container-2 apres 3sec, on attend 3seconde pour masquer container 1
        setTimeout(()=>{
            container2.classList.add("container-2-show")
        },5500)
        setTimeout(()=>{
            container2.classList.remove("container-2-show")
        },8500)
        //on fait apparaitre le container-3 apres 3sec, on attend 3seconde pour masquer container 1
        setTimeout(()=>{
            container3.classList.add("container-3-show")
        },10000)
        setTimeout(()=>{
            container3.classList.remove("container-3-show")
        },13000)
    },13000)
    }
    else{
        clearInterval(timer)
        image.classList.remove("invisible")
        monitor.classList.add("invisible")
        containeras.classList.add("invisible")
        readMore.innerHTML=`voir plus <img src="images/right 100px.png" class="arrowRight">` 
    }
})


// console.log(container1);
    container1.addEventListener("click",()=>{
        signUpBtn.classList.add("animateBorder")
        container1.classList.add("container-1-show");
        if(container2.classList.contains("container-2-show"))container2.classList.remove("container-2-show")
        if(container3.classList.contains("container-3-show"))container3.classList.remove("container-3-show")
    })
    container2.addEventListener("click",()=>{
        signUpBtn.classList.remove("animateBorder")
        container2.classList.add("container-2-show");
        if(container1.classList.contains("container-1-show"))container1.classList.remove("container-1-show")
        if(container3.classList.contains("container-3-show"))container3.classList.remove("container-3-show")    
    })
    container3.addEventListener("click",()=>{
        signUpBtn.classList.remove("animateBorder")
        container3.classList.add("container-3-show");
        if(container2.classList.contains("container-2-show"))container2.classList.remove("container-2-show")
        if(container1.classList.contains("container-1-show"))container1.classList.remove("container-1-show")
    
    })
    
    function animePoppup(){
        // //on fait apparaitre le container-1, on attend 3seconde pour masquer container 1
        setTimeout(()=>{
            container1.classList.add("container-1-show")
        },600)
        setTimeout(()=>{
            signUpBtn.classList.add("animateBorder")
        },900)
        setTimeout(()=>{
            container1.classList.remove("container-1-show")
            signUpBtn.classList.remove("animateBorder")
        },4000)
        //on fait apparaitre le container-2 apres 3sec, on attend 3seconde pour masquer container 1
        setTimeout(()=>{
            container2.classList.add("container-2-show")
        },5500)
        setTimeout(()=>{
            container2.classList.remove("container-2-show")
        },8500)
        //on fait apparaitre le container-3 apres 3sec, on attend 3seconde pour masquer container 1
        setTimeout(()=>{
            container3.classList.add("container-3-show")
        },10000)
        setTimeout(()=>{
            container3.classList.remove("container-3-show")
        },13000)
    
    
}


//SERVICES

const procArea=_getClass(".content-procs")
const procImageArea=_getClass(".div-image")
const procTextArea=_getClass(".proc-text-area")
const chevronLeft=_getClass(".chevron-left")
const chevronRight=_getClass(".chevron-right")
const bottleImg=_getClass(".bottle");
const btnExemple=_getClass(".js-btn-exemple")
let tabProcImg=[
    '<img src="images/test_passed_200px.png"/>',
    '<img src="images/waste_sorting_100px.png"/>',
    '<img src="images/price_tag_128px.png"/>',
    '<img src="images/delivery_person_128px.png"/>',
    '<img src="images/heart_outline_512px.png"/>'
];
let tabProcText=[
    '<p><span class="bold">Identifiez </span>et <span class="bold">évaluez</span> les types et quantités de déchets.</p>',
    '<p><span class="bold2">Nettoyez</span>, <span class="bold2">triez</span> et <span class="bold2">conditionnez</span> les déchets pour le marché.</p>',
    '<p><span class="bold3">Définissez</span> les prix et les conditions de vente.</p>',
    '<p>Organisez la collecte, le transport et la <span class="bold4">livraison.</span></p>',
    '<p>Assurez-vous de la <span class="bold5">satisfaction des clients</span> et gérez les paiements.</p>'
    
]

let index=0
chevronRight.addEventListener("click",()=>{
    if(procArea.classList.contains("slide-right-2")||procArea.classList.contains("slide-left-2")){
        procArea.classList.remove("slide-right-2")
        procArea.classList.remove("slide-left-2")
        procArea.classList.remove("trans")
    }
    procArea.classList.add("slide-right")
    setTimeout(()=>{
        procArea.classList.add("trans")
        procArea.classList.add("slide-right-2")
        procArea.classList.remove("slide-right")

    },1000)
    index++
    if(index==tabProcText.length)index=0
    setTimeout(()=>{
        // procImageArea.setAttribute('src',tabProcImg[index])
        procImageArea.innerHTML=tabProcImg[index]
        procTextArea.innerHTML=tabProcText[index]
    },900)
})

chevronLeft.addEventListener("click",()=>{
    if(procArea.classList.contains("slide-left-2")||procArea.classList.contains("slide-right-2")){
        procArea.classList.remove("slide-left-2")
        procArea.classList.remove("slide-right-2")
        procArea.classList.remove("trans")
    }
    procArea.classList.add("slide-left")
    setTimeout(()=>{
        procArea.classList.add("trans")
        procArea.classList.add("slide-left-2")
        procArea.classList.remove("slide-left")

    },1000)
    index--
    if(index==-1)index=tabProcText.length-1
    setTimeout(()=>{
        // procImageArea.setAttribute('src',tabProcImg[index])
        procImageArea.innerHTML=tabProcImg[index]
        procTextArea.innerHTML=tabProcText[index]
    },900)
})


//Services
const procsDiv = _getClass(".procs-div");
const projetDIYDiv = _getClass(".ProjetDIY");
const bottleDiv=_getClass(".js-bottle")
const projetDIYBtn = _getClass(".js-projetDIY");
const blur=_getClass(".js-blur");
const processusBtn=_getClass(".js-processus");
const closeBtn=_getClass(".close");
let ex

processusBtn.addEventListener("click",()=>{
    blur.classList.remove("invisible");
    projetDIYDiv.classList.add("invisible");
    procsDiv.classList.remove("invisible");
    bottleDiv.classList.add("invisible");
})
closeBtn.addEventListener("click",()=>{
    blur.classList.add("invisible");
    if(blur.classList.contains("blur2")) blur.classList.remove("blur2");
    clearInterval(ex)
})
// --------------------------------------
projetDIYBtn.addEventListener("click",()=>{
    blur.classList.remove("invisible");
    procsDiv.classList.add("invisible");
    projetDIYDiv.classList.remove("invisible");
    bottleDiv.classList.add("invisible");
})

// ProjetDIY 
const ProjetDIY = _getClass(".content-projet");
const div_imagep= _getClass(".div-imagep");
const chevronRight2 = _getClass(".chevron-right2");
const chevronLeft2 = _getClass(".chevron-left2");
const ProjetImageArea = _getClass(".find-me");
const ProjetTextArea = _getClass(".find-p");
let tabProjetImg=[
    '<img src="images/flat-design-circular-economy-infographic.png" alt=""class="find-me">',
    '<img src="images/garbage-sorting-set.png" alt="" class="sorting">',
    '<img src="images/Cross-platform software-rafiki.png" alt="">',
    '<img src="images/man-giving-lightbulb-another-man-flat-vector-illustration.png" alt="">'
];
let tabProjetText = [
    '<p class="find-p">Étudiez les meilleures pratiques de recyclage et les types de matériaux courants.</p>',
    '<p class="waste"><span class="rouge">Poubelle rouge: </span>Appareils électroniques</p><p class="waste"><span class="oranges">Poubelle orange: </span>plastiques</p><p class="waste"><span class="yellow">Poubelle jaune: </span>metaux</p><p class="waste"><span class="bold">Poubelle vert: </span>verres</p><p class="waste"><span class="bleu">Poubelle blue: </span>papiers,cartons,conserves</p><p class="waste"><span class="gris">Poubelle gris: </span>le reste des déchets</p>',
    '<p class="find-p">Diffusez vos conseils à travers des plateformes en ligne.</p>',
    '<p class="find-p">Collectez des retours pour améliorer vos conseils et adapter les recommandations aux besoins locaux.</p>'
];
let index2 = 0;
chevronRight2.addEventListener("click",()=> {
    if(ProjetDIY.classList.contains("slide-right-2")||ProjetDIY.classList.contains("slide-left-2")){
        ProjetDIY.classList.remove("slide-right-2");
        ProjetDIY.classList.remove("slide-left-2");
        ProjetDIY.classList.remove("trans");
    }
    ProjetDIY.classList.add("slide-right");
    setTimeout(()=>{
        ProjetDIY.classList.add("trans");
        ProjetDIY.classList.add("slide-right-2");
        ProjetDIY.classList.remove("slide-right");

    },1000);
    index2++;
    if(index2==tabProjetText.length)index2=0;
    setTimeout(()=>{
        div_imagep.innerHTML=tabProjetImg[index2];
        ProjetTextArea.innerHTML=tabProjetText[index2];
    },900)
});

chevronLeft2.addEventListener("click",()=>{
    if(ProjetDIY.classList.contains("slide-left-2")||ProjetDIY.classList.contains("slide-right-2")){
        ProjetDIY.classList.remove("slide-left-2");
        ProjetDIY.classList.remove("slide-right-2");
        ProjetDIY.classList.remove("trans");
    }
    ProjetDIY.classList.add("slide-left");
    setTimeout(()=>{
        ProjetDIY.classList.add("trans");
        ProjetDIY.classList.add("slide-left-2");
        ProjetDIY.classList.remove("slide-left");

    },1000);
    index2--;
    if(index2==-1)index2=tabProjetText.length-1;
    setTimeout(()=>{
        div_imagep.innerHTML=tabProjetImg[index2];
        ProjetTextArea.innerHTML=tabProjetText[index2];
    },900);
});

// exemple
const tabImgExemple = [
                        '<img src="images/bottle.jpg" class="js-img-exemple" alt=""/>',
                        '<img src="images/granule.png" alt="" class="imageExemple">',
                        '<img src="images/vetements.jpg" alt="" class="imageExemple">',
                        '<img src="images/meuble-avec-12-bacs-plastiques.jpg" alt="" class="imageExemple">',
                        '<img src="images/undraw_takeout_boxes_ap54.png" alt="" class="imageExemple">'
                    ];
const tabTextExemple = ['<p>Les bouteilles sont nettoyées, broyées en petits morceaux, puis fondues pour créer des granulés de plastique.</p>',
                        '<p>Ces granulés peuvent être utilisés pour fabriquer...</p>',
                        '<p> des vêtements en polyester,</p>',
                        '<p>des meubles en plastique recyclé,</p>',
                        '<p>Ce processus réduit la quantité de plastique envoyée en décharge et réutilise les matériaux pour de nouveaux produits utiles.</p>'
]
const paragraphe = _getClass(".paragraphe");

let index3=0;
btnExemple.addEventListener("click",()=>{
    blur.classList.remove("invisible");
    blur.classList.add("blur2");
    procsDiv.classList.add("invisible");
    projetDIYDiv.classList.add("invisible");
    bottleDiv.classList.remove("invisible");

    ex=setInterval(()=>{
        index3++
        if(index3==tabImgExemple.length) index3=0;
        console.log("1")
        paragraphe.innerHTML=tabTextExemple[index3];
        bottleImg.innerHTML=tabImgExemple[index3];
    },2200)
})

// add scroll animation
document.addEventListener('scroll', ()=>{
    // about
    const aboutSection = document.getElementById("about");
    const aboutPosition = aboutSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.5;

    if(aboutPosition < screenPosition) {
        aboutSection.querySelectorAll(".texts").forEach(el => {
            el.classList.add("appear")
        });

    }

    // service
    const serviceSection = document.getElementById("services");
    const servicePosition = serviceSection.getBoundingClientRect().top;
    const screenPositionService = window.innerHeight / 1.5;
    // const sary = _getClass(".sary");

    if(servicePosition < screenPositionService) {
        serviceSection.querySelectorAll(".sary").forEach(elem => {
            elem.classList.add("a")
        })
    }

    // conctact
    const imgContact = _getClass(".contact-image");
    const footContact = _getClass(".foot-contact");
    const contactSection = document.getElementById("contact");
    const contactPosition = contactSection.getBoundingClientRect().top;
   let screenPositionContact = window.innerHeight / 1.5;

    if(contactPosition < screenPositionContact) {
        imgContact.classList.add("appearImage");
    }
    screenPositionContact = window.innerHeight / 2.5;
    if(contactPosition < screenPositionContact) {
        footContact.classList.add("slidetoleft");
    }

    // footer
    const footerSection = document.getElementById("footer");
    const footerPosition = footerSection.getBoundingClientRect().top;
    const screenPositionFooter = window.innerHeight / 1.5;
    const info = _getClass(".information");
    const newsletter = _getClass(".newsletter");
    const footlink = _getClass(".footer-link");

    if(footerPosition < screenPositionFooter) {
        info.classList.add("linkup");
        footlink.classList.add("linkup");
        newsletter.classList.add("linkup");
    }
})
