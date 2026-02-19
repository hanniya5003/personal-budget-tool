function checkbudget(){
    let budget=Number(prompt("budget:"));
    let saving=Number(prompt("savings :"));
    let  price=Number(prompt("price of items:"));
    let totalmoney=budget+saving;
    if(totalmoney>=price){
        alert("you can afford this item");

    }
    else{
        alert("you can not afford this item")
    }
}