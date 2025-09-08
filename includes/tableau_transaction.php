<?php
    echo '<table class="trans">';
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $requete=$bdd->query('SELECT * FROM transactions WHERE Nom="'.$_SESSION['name'].'"');
    echo '<th><td>Type</td><td>Quantite</td><td>Acheteur</td><td>Montant</td><td>Statut</td></th>';
    while($resultat=$requete->fetch()){
        echo '<tr class="ligne-status"><td>'.$resultat['Date'].'</td><td>'.$resultat['Type'].'</td><td>'.$resultat['Quantite'].'</td><td>'.$resultat['Acheteur'].'
        </td><td>'.$resultat['Montant'].'</td><td class="status">'.$resultat['Statut'].'</td></tr>';
    }
    echo "
    <script>
        let ligneStatus=document.querySelectorAll('.ligne-status')
        let status=document.querySelectorAll('.status')
        status.forEach((stat,i)=>{
            if(stat.textContent=='Fini') ligneStatus[i].classList.add('fini')
            else ligneStatus[i].classList.add('en-cours')
        })
    </script>
    </table>";
?>