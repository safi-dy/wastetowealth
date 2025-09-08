<?php
        $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
        $requete=$bdd->query('SELECT image FROM users WHERE Email="'.$_SESSION["email"].'"');
        $img;
        while($resultat=$requete->fetch())
         {
            $img=$resultat['image'];
         }
    echo '
        <form action="" class="search-form" method="post">
            <!-- <input type="search" name="search" placeholder="search..."/>
            <input type="submit" value="search"/> -->
            <img src="images/search.png" alt=""/>
        </form>
        <div class="create-annonce-div">
            <img src="images/customervert.png" alt=""/>
            <a href="create_annonce.php?pdp='.$img.'">
                <input type="text" name="" id="" placeholder="Faire une annonce ?"/>
            </a>
        </div>
    ';
?>