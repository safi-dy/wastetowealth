<?php
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $prepare=$bdd->prepare("SELECT Nom,type,image,solde,Email FROM users");
    $prepare->execute();
    $users=$prepare->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($users);

?>