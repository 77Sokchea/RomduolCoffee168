function buynow(){
    let size = document.getElementById("size").value;
    let result;
    switch(size){
        case "Small":
            result = 2.5;
            break;

        case "Medium":
            result = 2.5 + 0.5;
            break;

        case "Large":
            result = 2.5 + 1;
            break;

        default:
            alert("Try Again");
            return;
    }
    alert("Total Price: $" + result);
}
function order(){
    let Size1 = document.getElementById("Size1").value;
    let result1;
    switch(Size1){
        case "Small":
            result1 = 2.5;
            break;

        case "Medium":
            result1 = 2.5 + 0.5;
            break;

        case "Large":
            result1 = 2.5 + 1;
            break;

        default:
            alert("Try Again");
            return;
    }
    alert("Total Price: $" + result1);
}