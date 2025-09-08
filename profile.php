<?php session_start(); ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>my account</title>
    <style>
        
        :root{
            --bg-body:rgb(246, 238, 238);
        }
        .dark-mode{
            --bg-body:rgb(15, 15, 15);
            .container{
                background: var(--bg-body);
            }
        }

    *,*::before,*::after{
        list-style: none;
        margin:0;
        padding:0;
        box-sizing: border-box;
    }


    @font-face {
        font-family: font-2;
        src: url('font/segoeui.ttf');
    }
    @font-face {
        font-family: font-3;
        src: url('font/seguisb.ttf');
    }

    body{
        height:100vh;
        font-family: font-2;
        background: var(--bg-body);
        /* background-color: rgb(65, 63, 63); */
    }

    .container{
        width:100%;
        height:100%;
        display: grid;
        grid-template-columns: 2fr 10fr;
        grid-template-rows: 1fr;
        /* background: rgb(84, 77, 77); */
        /* gap:30px; */
    }
    ::-webkit-scrollbar{
        /* display: none; */
    }
    .container nav{
        padding-top:180px;
        display: flex;
        justify-content: center;
        overflow:visible;
        background:rgb(1, 63, 62);
        border-right:1px solid rgb(211, 207, 207);
    }
    .container nav ul{
        margin-top: -25%;
        display: flex;
        flex-direction: column;
        gap:20px
    }
    ul li{
        position: relative;
        margin:1%;
        font-size: 1.35em;
    }

    ul li:nth-child(1){
        position:absolute;
    }

    ul li form{
        display: flex;
        align-items: center;
        justify-content: center;
    }

    ul li form>img{
        width:36px;
        margin-right: 5%;
    }

    ul li form input{
        font-size: .65em;
        border:1px solid white;
        width:150px;
        color:rgb(255, 255, 255);
        background: rgb(1, 63, 62);
        height:30px;
        padding:5px;
        border-radius: 12px;
    }

    ul li form input:hover{
        background: rgb(255, 255, 255);
        color:rgb(16, 15, 15);
    }

    .title{
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        top: -10%;
        font-size: 1.6em;
        color:white;
        font-family: font-3;
    }

    .imagestyle {
        display: flex;
        justify-content: center;
        align-items: center;
        position: absolute;
        left:1%;
        bottom:-1.5%;
    }

    .link-nav-focused{
        /* text-align: center; */
        color:rgb(6, 5, 5);
        border:1px solid rgb(238, 238, 238);
        background: rgb(246, 246, 246);
    }

    .container .main{
        background: rgb(249, 253, 238);
    }

    .invisible{
        display:none;
    }


    /*----------------------------------------------------------------------------------*/

    .main-content {
        flex-grow: 1;
        padding: 18px;
    }
    .search {
        top: 15px;
        left: 60%;
        width: 20%;
        position: relative;
        display: flex;
    }
    .search input[type="text"] {
        height: 30px;
        border-radius: 19px;
        border: none;
        background: rgb(237, 237, 237);
        outline: none;
        padding: 18px 27px;
    }
    .cust-icon {
        height: 21px;
        position: absolute;
        top: 8px;
        left: 6px;
    }
    .search-icon {
        width: 52px;
        position: absolute;
        background:rgb(232, 185, 0);
        top: 0;
        right: -35px;
        padding: 7px 15px;
        border-radius: 19px;
    }
    .sign-out {
        height: 25px;
        margin-top: 5px;
        margin-left: 25px;
    }
    .profile-page{
        margin:0 15px;
    }
    .photo-and-about {
        display: flex;
        margin-left:48px;
        margin-top:25px;
    }
    .photo {
        background:rgb(1, 63, 62);
        padding: 20px;
        width: 58%;
        height:35vh;
        display: flex;
        border-radius: 20px;
        box-shadow: var(--card-shadow);
        color:#Fff;
    }
    .about {
        margin-left:2.5rem;
    }
    #cam {
        display: none;
    }
    .cam{
        height: 35px;
        position:relative;
        top: 8rem;
        right:12px;
        background: #fff;
        border-radius: 30px;
        padding: 5px;
        box-shadow: 0 0 34px rgba(0, 0, 0, 0.558);
    }
    .cam:active{
        background-color: rgb(202, 231, 247);
    }
    .pdp{
        width: 31%;
        height:26vh;
        position: relative;
        left:23px;
        top:10px;
        border-radius:15px;
        border-radius:100%;
        display:flex;
        justify-items:center;
        overflow:hidden;
        background-size:cover;
    }
    .urphoto {
        width: 100%;
        height:28vh;
        background-color:rgb(8, 117, 95) ;
        border-radius:0px;
    }
    #name {
        font-family: font-3;
        font-size: 1.1em;
    }
    .input-about {
        border: none;
        outline: none;
        background: transparent;
    }
    .about{
        margin-top: 9%;
    }
    .about p{
        margin-bottom: 10px;
        font-size: 1.6em;
    }
    .image-side {
        width:24%;
        right:6rem;
        top:-.5rem;
        position: absolute;
    }
    .image-side img{
        width:100%;
    }
    .bold {
        font-weight: bold;
        font-size: 18px;
        font-family: font-3;
        color: rgb(80, 182, 136);
    }
    .sale-managemt {
        background-color: rgb(234, 244, 253);
        margin-top: 30px;
        height: 49vh;
        border-radius: 15px;
        box-shadow: 0 15px 19px rgba(32, 23, 42, 0.212);
    }
    .mysale {
        display: flex;
    }
    .sale {
        background-color: rgb(255, 255, 255);
        width: 35%;
        height: 42vh;
        margin-right: 18px;
        margin-left: 35px;
        margin-top: 20px;
        border-radius: 15px;
        position: relative;
        box-shadow: 0px 30px 15px rgba(33, 27, 40, 0.134);
        padding:22px 35px;
    }
    .sale::before {
        content:url('images/used_product_32px.png');
        padding:12px 2px;
        border-radius: 5px;
        position: absolute;
        top: 6rem;
        left: -15px;
    }
    .sale:nth-child(2)::before {
        background: rgb(88, 207, 177);
        box-shadow: 0 0 5px rgb(88, 207, 177);
    }
    .sale:nth-child(3)::before {
        background: rgb(74, 144, 250);
        box-shadow: 0 0 5px rgb(74, 144, 250);
    }
    .sale:nth-child(4)::before {
        background: rgb(250, 174, 8);
        box-shadow: 0 0 5px rgb(250, 174, 8);
    }
    .info-artic {
        margin-left: 30px;
        margin-top: 20px;
        width: 42%;
    }
    .info-artic p{
        font-family: font-3;
        font-size: 25px;
        margin-bottom: 25px;
    }
    .article {
        position: relative;
        margin-top: 8px;
        display: flex;
    }
    .circle {
        width: 30px;
        height: 30px;
        background-color: bisque;
        border-radius: 100%;
    }
    .gray {
        background-color: rgb(88, 207, 177);
    }
    .blue {
        background-color: rgb(74, 144, 250);
    }
    .orange {
        background-color: rgb(250, 174, 8);
    }
    .article span {
        font-size: 14px;
        position: absolute;
        top: 3px;
        left: 38px;
        font-family: font-3;
    }
    .stat {
        position: relative;
        top: 25px;
        left:10px;
        font-size: 1.1em;
    }
    #number-week {
        font-weight: bolder;
    }
    .about-sale {
        margin-top: 10px;
        text-align: center;
    }
    .titleofsale {
        text-align: center;
        font-family: font-3;
        font-size: 22px;
    }
    .all {
        font-family: font-3;
        font-size: 42px;
        text-align: center;
    }
    .see-all{
        background: transparent;
        color: rgb(7, 119, 117) ;
        width: 100%;
        padding: 5px 30px;
        border-radius: 10px;
        border:2px solid rgb(7, 119, 117) ;
        margin-top: 18px;
    }

    .see-all a{
        color: rgb(7, 119, 117) ;
        text-decoration:none;
        font-weight:bold;
    }
    .see-all:hover{ 
        background-color:rgb(7, 119, 117);
        box-shadow: 0 0 10px rgb(7, 119, 117);
        a{
            color: #fff;
        }
    }
    .next {
        background-color: rgba(0, 52, 51, 0.768);
        width: 85px;
        height: 80px;
        border-radius: 15px;
        position: relative;
        top: 6.5rem;
        left: 1rem;
        display: flex;
        justify-content: center;
        align-items: center;
        backdrop-filter: blur(2px);
    }
    .next img{
        width: 70%;
    }


    </style>
</head>
<body>
    <?php
        $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
        $requete=$bdd->query('SELECT Nom,image FROM users WHERE Email="'.$_SESSION["email"].'"');
        $img;
        $nom;
        while($resultat=$requete->fetch())
         {
            $nom=$resultat['Nom'];
            $img=$resultat['image'];
         }
    ?>
    <div class="container">
    <nav>
            <ul>
                <span class="title">Waste2Wealth</span>
                <li>
                    <form action="profile" method="post">
                        <input name="nom" class="invisible" type="text" value="Profile"/>
                        <img src="images/customer_60px.png" class="js-nav-img" alt=""/>
                        <input type="submit" class="link-nav-focused js-nav-btn" value="Profile"/>
                    </form>
                </li>
                <li>
                    <form action="principale.php" method="post">
                        <input name="nom" class="invisible" type="text" value="Publications" />
                        <input type="submit" class="js-nav-btn" value="Publications"/>
                    </form>
                </li>
                <li>
                    <form action="transaction.php" method="post">
                        <input name="nom" class="invisible" type="text" value="Transactions" />
                        <img src="" class="js-nav-img invisible" alt=""/>
                        <input type="submit" class="js-nav-btn" value="Transactions"/>
                    </form>
                </li>
                <li>
                    <form action="" method="post">
                        <input name="nom" class="invisible" type="text" value="Creer_Annonce" />
                        <img src="" class="js-nav-img invisible" alt=""/>
                        <input type="button" class="js-nav-btn" value="Messages"/>
                    </form>
                </li>
                <li class="imagestyle">
                    <img src="images/waste-saving.png" alt=""/>
                </li>
            </ul>
        </nav>
    
    <div class="main">
    <div class="main-content" id="main-content">
            <div class="profile-page" id="profil">
                <div class="photo-and-about">
                    <div class="photo">
                    <div class="pdp">
                        <img 
                        <?php
                            echo 'src="images/'.$img.'"';
                        ?>
                        alt="" class="urphoto">
                    </div>
                    <input type="file" name="" class="invisible import-video" id="cam">
                    <label for="cam"><img src="images/camera_48px.png" alt="" class="cam"></label>
                    <div class="about">
                        <p>Bonjour, Je suis <span id="name"> <?php echo $nom; ?> </span></p>
                        <p>Email: <span id="email" class="bold">
                            <?php
                                echo $_SESSION['email'];
                            ?>
                        </span></p>
                    </div>
                    </div>
                    <div class="image-side">
                        <img src="images/Account.png" alt="" class="sideimage">
                    </div>
                </div>
                <div class="sale-managemt">
                    <div class="mysale">
                        <div class="info-artic">
                            <p>Gestion des ventes</p>
                            <div class="article">
                                <div class="circle gray"></div>
                                <span>Tous articles</span>
                            </div>
                            <div class="article">
                                <div class="circle blue"></div>
                                <span>articles vendus</span>
                            </div>
                            <div class="article">
                                <div class="circle orange"></div>
                                <span>articles en attente de validation</span>
                            </div>
                            <span class="stat">Statique du semaine <span id="number-week">1</span></span>
                        </div>
                        <div class="sale1 sale">
                            <p class="titleofsale">Biologique</p>
                            <div class="about-sale">
                                <p>2.9 Kg</p>
                                <p>Biopharma</p>
                                <p>14 000 Ar</p>
                                <p class="all">+3</p>
                            </div>
                            <button class="see-all"><a href="transaction.php?Statut=all">Voir plus</a></button>
                        </div>
                        <div class="sale2 sale">
                            <p class="titleofsale">Biologique</p>
                            <div class="about-sale">
                                <p>2.4 Kg</p>
                                <p>BioTech</p>
                                <p>40 000Ar</p>
                                <p class="all">+7</p>
                            </div>
                            <button class="see-all"><a href="transaction.php?Statut=done">Voir plus</a></button>
                        </div>
                        <div class="sale3 sale">
                            <p class="titleofsale">Plastique</p>
                            <div class="about-sale">
                                <p>12.3 Kg</p>
                                <p>Kopakelatra</p>
                                <p>12 000 Ar</p>
                                <p class="all">+2</p>
                            </div>
                            <button class="see-all"><a href="transaction.php?Statut=loading">Voir plus</a></button>
                        </div>
                        <div class="next">
                            <img src="images/chevron_right_100px.png" class="js-chevron-right" alt="">
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
    </div>
    <script src="js/profile.js"></script>
</body>
</html>