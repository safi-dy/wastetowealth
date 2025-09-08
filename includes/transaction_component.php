<?php
    // session_start();
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $requete=$bdd->query('SELECT * FROM transactions WHERE Email="'.$_SESSION["email"].'"');
    while($resultat=$requete->fetch()){
        echo '  
    <div class="table-transac js-area-transac">
               
    </div>
    ';
    }
?>