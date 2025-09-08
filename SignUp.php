
<?php
    if(isset($_POST["userNameSignUp"]) && isset($_POST["userEmailSignUp"]) && isset($_POST["userPasswordSignUp"])){
        $redirect=true;
        $m=false;
        $emailDouble=false;
        $bdd=new PDO("mysql:host=localhost;dbname=projet","root","");
        
        $requete=$bdd->query("SELECT Email FROM users");
        while($resultat=$requete->fetch()){
            if($_POST["userEmailSignUp"]==$resultat['Email']){
                $emailDouble=true;
                break;
            }
        }

        if(!$emailDouble){
            $requete=$bdd->prepare("INSERT INTO users(Id,Nom,Email,Mdp,image,solde,type) VALUES(null,?,?,?,'customerprofile.png',0,'Membre')");
            $requete->execute(array($_POST["userNameSignUp"],$_POST["userEmailSignUp"],$_POST["userPasswordSignUp"]));
            session_start();
            $_SESSION=[];
            $_SESSION['name']=$_POST["userNameSignUp"];
            $_SESSION['email']=$_POST["userEmailSignUp"];
            header('Location: http://localhost/WastetoWealth/profile.php');
            exit();
        }
        else{
            $redirect=false;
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
    <link rel="stylesheet" href="css/signUp.css">
    <title>Inscription</title>
    <style>
        .dark-body{
            background-color: #15191b ;
            color: #fff;
            .formulaire-signUp h1 {
                color: #fff;
            }
            #notHaveAaccount{
                color: #fff;
            }
            .remember-forget-password a{
                color: #fff;
            }
            .formulaire-signUp  input[type="text"],input[type="email"],input[type="password"] {
                background: #15191b;
                color: #fff;
            }
        }

        #darkModeSignUp{
            display:none;
        }
        .err-input{
            border:2px solid red;
        }
        .a{
            background:yellow;
        }
    </style>
</head>
<body>
    <div class="pagesignUp">
        <input type="checkbox" name="" id="darkModeSignUp"/>
        <div class="otherside"></div>
        <div class="formulaire-signUp">
            <div><a href="Home.html" class="close-formulaire-signUp">x</a></div>
            <h1>S'inscrire</h1>
            <p>Veillez remplir les champs pour vous inscrire</p>
            <form action="" method="post">
                <span>Votre nom*</span>
                <input type="text" class="btn nameUserSignUp" name="userNameSignUp" placeholder="par ex. Tommy" required/>
                <span>Votre email*</span>
                <input type="email" class="btn" name="userEmailSignUp" placeholder="exemple@exemple.com" required/>
                <span>Votre mot de passe*</span>
                <input type="password" class="btn passwordUserSignUp" name="userPasswordSignUp" placeholder="Mot de passe" required/>
                <input type="submit" class="btn-inscription" value="Inscription"/>
                <p class="err"></p>
            <?php
                if(isset($m) && $m && !$redirect){
                    echo '<script>
                    const err=document.querySelector(".err")
                    setTimeout(()=>{
                        err.innerHTML="Email déja éxistant"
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
            
                <div class="alreadyhaveanaccount">
                    <p>J'ai déjà un compte?<a href="Login.php" id="haveAnaccount">Se connecter</a></p>
                </div>
                <fieldset>
                    <legend>ou</legend>
                </fieldset>
            </form>
            <div class="socialmedia">
                <img src="images/facebook_f_39508a.png" alt="">
                <img src="images/google.png" alt="">
                <img src="images/twitter.png" alt="">
            </div>
        </div>
    </div>
    <script>
        const _getClass=(e)=>document.querySelector(e)
        
        /**
         * regex qui valide au moins 6 caracteres
         */
        function valideInputPassword(chaine){
            const regex=/^.{6,}$/
            return regex.test(chaine)
        }
        function valideInputName(chaine){
            const regex=/^.{3,}$/
            return regex.test(chaine)
        }
        
        // if(valideInputName("ueh5s",4)){ console.log('okii') }
        // else { console.log("nom") }
        const nameUser=_getClass(".nameUserSignUp")
        const passwordUser=_getClass(".passwordUserSignUp")
        
        /**
         * On controle les champs a chaque modification
         */
        passwordUser.addEventListener("input",(e)=>{
            if(!valideInputPassword(e.target.value) && e.target.value.length>0){
                if(!passwordUser.classList.contains("err-input")) passwordUser.classList.add("err-input")
            }
            else passwordUser.classList.remove("err-input")
        })
        nameUser.addEventListener("input",(e)=>{
            if(!valideInputName(e.target.value) && e.target.value.length>0){
                if(!nameUser.classList.contains("err-input")) nameUser.classList.add("err-input")
            }
            else nameUser.classList.remove("err-input")
        })

        // dark mode
        const darkModeSignUp=document.getElementById("darkModeSignUp")
        if(sessionStorage.getItem("isDark")!==null){
            darkModeSignUp.checked=true
            document.body.classList.add("dark-body")
        }
        else{
            darkModeSignUP.checked=false
        }
    </script>
</body>
</html>