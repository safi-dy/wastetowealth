<?php
    session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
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
    src: url('../font/segoeui.ttf');
}
@font-face {
    font-family: font-3;
    src: url('../font/seguisb.ttf');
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
    display: none;
}
.container nav{
    padding-top:180px;
    display: flex;
    justify-content: center;
    overflow:visible;
    /* background: rgb(63, 122, 101); */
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

.container .main{
    background: rgb(249, 253, 238);
}

.transac-done{
    background: rgb(20, 174, 179);
    color:rgb(7, 7, 7);
}
.transac-en-cours{
    background: rgb(235, 246, 81);
    color:rgb(7, 7, 7);
}

.main table{
    width:90%;
    margin:1.5% 5%;
    border-radius: 10px;
    padding:10px 7px;
    max-width:100%;
    height:fit-content;
    border:none;
}
.main table .tr{
    width:100%;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: center;
}
.main table .tr div img{
    background-color: rgb(253, 253, 255);
    padding: 5px;
    width: 35px;
    border-radius: 10px;
    margin-right: 8px;
    margin-left: 8px;
    box-shadow: 0 0 10px rgba(42, 49, 56, 0.16);
}

.main table .tr div{
    display: flex;
    align-items:center;
    margin-left: 10px;
    justify-content: center;
}
.main table .tr div>div{
    display: flex;
    justify-content: center;
    align-items: center;
    width:50px;
    height: 40px;
    margin:4%;
}

.main table .tr>p{
    display: flex;
    justify-content: center;
    padding: 5px;
    border-radius: 5px;
    width:95%;
    margin:2% 2%;
    height:60px;
    align-items: center;
    background: rgb(255, 255, 255);
}
.main table tr td{
    justify-content: center;
    width: 10%;
    max-width:10%;
}

.header-link {
    height:15vh;
}
.filtre tr td input{
    display: none;
}

.filtre tr td:nth-child(1){
    text-align: center;
    background-color: rgb(232, 230, 230);
    border-radius:10px;
    padding:10px 0;
}
.filtre tr td:nth-child(2){
    text-align: center;
    width:20%;
    height:40%;
    background-color: rgb(232, 230, 230);
    border-radius:10px;
    padding:10px 0;
}
.filtre tr td:nth-child(3){
    text-align: center;
    width:20%;
    height:40%;
    background-color: rgb(232, 230, 230);
    border-radius:10px;
    padding:10px 0;
}
.filtre tr td:hover {
    background-color: rgb(0, 52, 51);;
    color:#fff;
}

.filtre tr td label{
    font-size: 1.3em;
    margin-left: 5%;
}

.invisible{
    display: none;
}

.transac-done{
    background-color: rgba(99, 157, 208, 0.856);
}

.transac-en-cours{
    background-color: rgb(245, 214, 121);
}

    </style>
</head>
<body>
    <div class="container">
        <nav>
            <ul>
                <span class="title">Waste2Wealth</span>
                <li>
                    <form action="Profile.php" method="post">
                        <img src="" class="js-nav-img invisible" alt=""/>
                        <input type="submit" class="js-nav-btn" value="Profile"/>
                    </form>
                </li>
                <li>
                    <form action="principale.php" method="post">
                        <img src="" class="js-nav-img invisible" alt=""/>
                        <a href="principale.php?nom=Publications"><input type="button" class="js-nav-btn" value="Publications"/></a>
                    </form>
                </li>
                <li>
                    <form action="" method="post">
                        <img src="images/transaction.png" class="js-nav-img" alt=""/>
                        <input type="button" class="link-nav-focused  js-nav-btn" value="Transactions"/>
                    </form>
                </li>
                <li>
                    <form action="" method="post">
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
            <div class="header-link">
                <table class="filtre">
                    <tr>
                        <td><input type="radio" name="filtre" value="all" id="all"/><label for="all">Toute</label></td>
                        <td><input type="radio" name="filtre" value="loading" id="loading"/><label for="loading">En cours</label></td>
                        <td><input type="radio" name="filtre" value="done" id="done"/><label for="done">Vendu</label></td>
                    </tr>
                </table>
            </div>
            <?php
                include 'includes/transaction_component.php';
            ?>
        </div>
    </div>
    <script src="js/transaction.js"></script>
</body>
</html>