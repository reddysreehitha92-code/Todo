let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

// Fix pre-existing delete buttons (Eat, Write)
let delBs = document.querySelectorAll(".delete");
for(let delBtn of delBs){
    delBtn.addEventListener("click", function(){
        this.parentElement.remove();
    });
}

// Fix newly added tasks
btn.addEventListener("click", function(){
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delB = document.createElement("button");
    delB.innerText = "Delete";
    delB.classList.add("delete");
    
    delB.addEventListener("click", function(){
        item.remove();
    });

    ul.appendChild(item).append(delB);
    inp.value = "";
})