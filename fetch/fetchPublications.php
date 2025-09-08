<?php
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $prepare=$bdd->prepare("SELECT Publication,type,entreprise,quantite,total FROM publication");
    $prepare->execute();
    $users=$prepare->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($users);
?>