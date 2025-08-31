function vaildate(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.style.background="#f00";
    result.style.color="white";
    result.style.padding = "10px";
    result.style.textAlign = "center";
    result.style.transition = "all 1s linear";
    if(user=="" && email=="" && pass=="" && confirm==""){
        result.innerHTML = "Enter Data In Form";
        return false;
    }else if(user.length <5 || user.length >15){
        result.innerHTML = "Enter 5-15 charcter in Username";
        return false;

    }else if(email.indexOf("@" ,3) ==-1 || email.indexOf(".com" ,3) ==-1){
        result.innerHTML = "Enter Valid email";
        return false;
    }else if(pass.length <8){
        result.innerHTML = "Enter your 8 character in Password";
        return false;

    }else if (pass!= confirm){
        result.innerHTML = "Matched Password";
        return false;
    }
}