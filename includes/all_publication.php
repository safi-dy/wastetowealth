<?php
    $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
    $requete=$bdd->query("SELECT * FROM publication ORDER By id DESC");
    $type;
    while($resultat=$requete->fetch()){
        $bdd0=new PDO("mysql:host=localhost;dbname=projet","root","");
        $requete0=$bdd->query('SELECT type FROM users WHERE Email="'.$resultat['email'].'"');
        while($resultat0=$requete0->fetch()){
            $type=$resultat0['type'];
        }

        echo '<div class="annonce">';
        if($resultat['Nom']==$_SESSION['name']){
            echo 
            '<div class="annonce-delete">
                <img src="images/cancel.png" class="js-cancel-modify invisible" alt=""/>
                <button class="btn-modify js-btn-modify">Modifier</button>
                <form action="" class="form-delete" method="post">
                    <input type="number" class="invisible" name="idDelete" value='.$resultat['id'].' />
                    <input type="submit" class="btn-delete delet" value="Delete"/>
                </form>
            </div>';
        }
        else  echo 
        '<div class="annonce-delete invisible">
            <img src="images/cancel.png" class="js-cancel-modify invisible" alt=""/>
            <button class="btn-modify js-btn-modify">Modifier</button>
            <button class="btn-delete">Supprimer</button>
        </div>';
        
        echo '<div class="annonce-head">
        <img src="images/'.$resultat['image'].'" class="pdp-annonce"/>
        <div>
            <h2>'.$resultat['Nom'].'</h2>
            <span class="state">'.$type.'  -  '.$resultat['date_creation'].'</span>
        </div>
    </div>
    <h3 class="blink ';
    if($resultat['type_annonce']=="astuce") echo "astuce"; else echo "offre";
    echo' js-type-annonce">';
    if($resultat['type_annonce']=="astuce") echo "Astuce";
    else echo "Offre";
    echo' !</h3>
    <p class="js-text-pub text-pub">'.$resultat['Publication'].'</p>
    <div class="annonce-body">
        <div class="annonce-body-details';
        if($resultat['type_annonce']=="astuce") echo " invisible";
        echo'">
            <section class="total">
                <img src="images/price.png" class="price" alt=""> 
                <span class="money-parent">Total : <span class="money js-money">'.$resultat['total'].'</span> </span>
                <img src="images/euro.png" class="price" alt=""/>
             </section>
            <div class="js-type-dechet">
                <img src="images/type.png" alt="">
                <label for="">TYPE : '.$resultat['type'].'</label>
            </div>
            <div class="js-nom-entreprise">
                <img src="images/industry.png" alt="">
                <label for="">ENTREPRISE : '.$resultat['entreprise'].'</label>
            </div>
            <div class="js-quantite-dechet">
                <img src="images/kg.png" alt="">
                <label for="">QUANTITE : '.$resultat['quantite'].' KG</label>
            </div>    
        </div>
        <div class="zone-img-pub">
            <img src="images/';echo $resultat['image_pub'];echo'" class="image-pub" alt=""/>
        </div>
        <div class="interactions">
            <div class="interactions-after">
                <span></span>
                <span></span>
                <span></span>
                ';if($resultat['type_annonce']=="offre") echo'<span></span>';
            echo '</div>
            <img src="images/like.png" class="js-like" alt=""/>
            <img src="images/heart.png" class="js-heart" alt=""/>
            <img src="images/speech_60px.png" alt=""/>
            ';if($resultat['type_annonce']=="offre") echo'<img src="images/msg.png" alt=""/>';
            echo'</div>
    </div>
</div>';    
    }
?>







