<?php
    session_start();
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $prepare=$bdd->prepare('SELECT solde FROM users WHERE Email="'.$_SESSION['email'].'"');
    $prepare->execute();
    $users=$prepare->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($users);
?>