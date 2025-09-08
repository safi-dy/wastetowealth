const showReplyWaste = document.getElementById("show-reply-sell");
const showReplyTypeof = document.getElementById("show-reply-typeofwaste");
const showReplyMy = document.getElementById("show-reply-my");
const showReplySupport = document.getElementById("show-reply-support");
const showReplyPay = document.getElementById("show-reply-pay");

const sellWaste = document.getElementById("sell-waste");
const typeofwaste = document.getElementById("typeofwaste");
const my = document.getElementById("my");
const support = document.getElementById("support");
const pay= document.getElementById("pay");

const valider = document.getElementById("valider");
const askImg = document.querySelector(".ask-img");
const inputQuestion = document.getElementById("inputquest");
const addQuest = document.getElementById("add-question");
const waitingResponse = document.getElementById("waiting-response");

//SHOW ALL RESPONSES
showReplyWaste.addEventListener("click",()=>{
    sellWaste.classList.remove("transparent")
    sellWaste.innerHTML="Pour vendre vos déchets, inscrivez-vous, puis utilisez le formulaire de mise en vente pour ajouter vos articles.";
});

showReplyTypeof.addEventListener("click",()=>{
    typeofwaste.classList.remove("transparent")
    typeofwaste.innerHTML="Vous pouvez vendre des plastiques, métaux, papiers, électroniques, et bien d'autres types de déchets recyclables.";
});

showReplyMy.addEventListener("click",()=>{
    my.classList.remove("transparent")
    my.innerHTML='Vous pouvez suivre vos commandes depuis votre page de profil, sous la section "Commandes".';
});

showReplySupport.addEventListener("click",()=>{
    support.classList.remove("transparent")
    support.innerHTML='Vous pouvez nous contacter via le formulaire de contact sur la page "Contact" ou via notre chat en direct.';
});

showReplyPay.addEventListener("click",()=>{
    pay.classList.remove("transparent")
    pay.innerHTML="Nous acceptons les paiements par carte de crédit, PayPal, et virements bancaires.";
});

// INPUT QUESTION
valider.addEventListener("click",()=>{
    askImg.classList.add("opacity");
    addQuest.innerHTML= inputQuestion.value;
    addQuest.classList.add("backofadd");
    waitingResponse.innerHTML = "...";
    waitingResponse.classList.add("waiting")
});