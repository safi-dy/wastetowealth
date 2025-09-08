<?php
$data=json_decode(file_get_contents("php://input"));
var_dump($_POST);
if(isset($_POST['text'])){
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $prepare=$bdd->prepare("INSERT INTO publication,type,quantite,total,Nom VALUES(?,?,?,?,?,?)");
    $prepare->execute(array($_POST['text'],$_POST['type'],$_POST['quantite'],$_POST['entreprise'],$_POST['total']),$_POST['nom']);
}
else echo 'non';

?>