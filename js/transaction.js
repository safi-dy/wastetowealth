   
const transacArea=document.querySelector(".js-area-transac")

let transacState

//On recupere les transactions pour faire une filtrage dynamique
let tabTransactions
fetch("http://localhost/WastetoWealth/fetch/fetchTransactions.php").then(res=>{
    if(!res.ok) console.log("il y a eu une erreur")
    return res.json()
}).then(data=>{
    tabTransactions=[...data]

    //refa azo ny donnees dia afichena eo @ page
    tabTransactions.forEach(el1=>{      
            if(el1.Statut=="En cours") transacState="transac-en-cours"
            else transacState="transac-done"
            transacArea.innerHTML+=`
            <div class="table-transac">
                <table class="${transacState}">
                    <tr>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/today.png" alt=""/>
                                    </div>
                                    <p>Date</p>
                                </div>
                                <p>${el1.Date}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/t.png" alt=""/>
                                    </div>
                                    <p>Type</p>
                                </div>
                                <p>${el1.Type}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/weight.png" alt=""/>
                                    </div>
                                    <p>Quantité</p>
                                </div>
                                <p>${el1.Quantite}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/acheteur.png" alt=""/>
                                    </div>
                                    <p>Acheteur</p>
                                </div>
                                <p>${el1.Acheteur}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div><img src="images/montant.png" alt=""/></div>
                                    <p>Montant</p>
                                </div>
                                <p>${el1.Montant}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/state.png" alt=""/>
                                    </div>
                                    <p>Statut</p>
                                </div>
                                <p>${el1.Statut}</p>
                            </div>
                        </td>
                    </tr>
                </table>
                 </div>
            `})
})

let tabFilter
const filterRadios=document.getElementsByName("filtre")
filterRadios[0].checked=true
filterRadios.forEach(el0=>{
    el0.addEventListener("click",(e)=>{
        tabFilter=[]
        if(el0.value=="loading"){
            tabFilter=tabTransactions.filter(el=>{
                if(el.Statut=="En cours") return true
                return false
            })
        }
        else if(el0.value=="done"){
            tabFilter=tabTransactions.filter(el=>{
                if(el.Statut=="Fini") return true
                return false
            })
        }
        else tabFilter=[...tabTransactions]
        console.log(tabFilter)
        transacArea.innerHTML=""
        tabFilter.forEach(el1=>{
            if(el1.Statut=="En cours") transacState="transac-en-cours"
            else transacState="transac-done"
            transacArea.innerHTML+=`
            <div class="table-transac">
                <table class=" ${transacState}">
                    <tr>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/all_black.png" alt=""/>
                                    </div>
                                    <p>Date</p>
                                </div>
                                <p>${el1.Date}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/t.png" alt=""/>
                                    </div>
                                    <p>Type</p>
                                </div>
                                <p>${el1.Type}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/weight.png" alt=""/>
                                    </div>
                                    <p>Quantité</p>
                                </div>
                                <p>${el1.Quantite}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/acheteur.png" alt=""/>
                                    </div>
                                    <p>Acheteur</p>
                                </div>
                                <p>${el1.Acheteur}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div><img src="images/montant.png" alt=""/></div>
                                    <p>Montant</p>
                                </div>
                                <p>${el1.Montant}</p>
                            </div>
                        </td>
                        <td>
                            <div class="tr">
                                <div>
                                    <div>
                                        <img src="images/state.png" alt=""/>
                                    </div>
                                    <p>Statut</p>
                                </div>
                                <p>${el1.Statut}</p>
                            </div>
                        </td>
                    </tr>
                </table>
                 </div>
            `
        })
    })
})