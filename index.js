var ul=document.getElementById("2");
var ip=document.getElementById("1");
function add() {
    if(ip.value.trim()==="")return;
    var data = document.createElement("li");
    data.innerHTML=ip.value +"<button onclick='del(event)'>Delete</button>";
    ul.append(data);
    ip.value="";
}

function del(event) {
    event.target.parentElement.remove();
}