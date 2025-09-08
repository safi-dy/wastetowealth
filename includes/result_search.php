<?php
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $requete=$bdd->query('SELECT * FROM publication WHERE Nom LIKE \''.$_POST['search'].'%\'');
    while($resultat=$requete->fetch()){
        echo '<div class="annonce"><img src="images/facebook.png" class="pdp-annonce"/><h2>'.$resultat['Nom'].'</h2><p>
        '.$resultat['Publication'].'</p>';
        if($resultat['Nom']==$_SESSION['name']) echo'<button>Delete</button>';
        echo '</div>';
    }
?>