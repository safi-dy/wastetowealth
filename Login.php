<?php
    if(isset($_POST["userEmailLogin"]) && isset($_POST["userPasswordLogin"])){
        $bdd=new PDO("mysql:host=localhost;dbname=projet_js","root","");
        $redirect=false;
        $username;
        $useremail;
        $m=false;
        $requete=$bdd->query("SELECT Nom,Email,Mdp FROM users");
        while($resultat=$requete->fetch()){
            if(($_POST["userEmailLogin"]==$resultat['Email']) && ($_POST["userPasswordLogin"]==$resultat['Mdp'])){
                $username=$resultat['Nom'];
                $useremail=$resultat['Email'];
                $redirect=true;
            }
        }
        if($redirect){
            session_start();
            $_SESSION['name']=$username;
            $_SESSION['email']=$useremail;
            header('Location: http://localhost/WastetoWealth/profile.php');
            exit();
        }
        else{
            $m=true;
        }
    }
    ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="css/csslogin.css">
    <style>
        .dark-body{
            background-color: #15191b ;
            color: #fff;
            .formulaire-login h1 {
                color: #fff;
            }
            #notHaveAaccount{
                color: #fff;
            }
            .remember-forget-password a{
                color: #fff;
            }
            .formulaire-login input[type="text"],input[type="email"],input[type="password"] {
                background: #15191b;
                color: #fff;
            }
        }

        #darkModeLogin{
            display:none;
        }
    </style>
</head>
<body>
    <div class="pagelogin">
        <input type="checkbox" name="" id="darkModeLogin"/>
        <div class="otherside"></div>
        <div class="formulaire-login">
            <div><a href="Home.html" class="close-formulaire-login">x</a></div>
            <h1>Se connecter</h1>
            <p>Connectez vous pour acceder a votre compte</p>
            <form action="" method="post">
                <input type="email" class="btn" name="userEmailLogin" placeholder="Adresse e-mail" required/>
                <input type="password" class="btn" name="userPasswordLogin" placeholder="Mot de passe" required/>
                <div class="remember-forget-password">
                    <input type="checkbox" class=""><label>S'en souvenir</label>
                    <a href="">Mot de passe oublié?</a>
                </div>
                <input type="submit" class="btn-connexion" value="Connexion"/>
                <p class="err"></p>
                 <?php
                    if(isset($m) && $m && !$redirect){
                    echo '<script>
                    const err=document.querySelector(".err")
                    setTimeout(()=>{
                        err.innerHTML="Mot de passe invalide"
                    },200)
                    setTimeout(()=>{
                        err.innerHTML=""
                    },4000)
                    </script>';
                    }
                else{
                    echo '';
                }
            ?>
            
                <div class="nothaveanaccount">
                    <p>Vous n'avez pas un compte?<a href="SignUp.php" id="notHaveAaccount">S'inscrire</a></p>
                </div>
            </form>
        </div>
    </div>
    <script>
        const darkModeLogin=document.getElementById("darkModeLogin")
        if(sessionStorage.getItem("isDark")!==null){
            darkModeLogin.checked=true
            document.body.classList.add("dark-body")
        }
        else{
            darkModeLogin.checked=false
        }
    </script>
</body>
</html>