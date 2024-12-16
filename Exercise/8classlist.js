let id1 = document.getElementById("cl");
//id1.remove()
id1.classList.add("classAdded");
console.log(id1.classList.contains("classAdded"));
id1.classList.toggle("classAdded");
console.log(id1.classList.contains("classAdded"));
console.log(id1.classList);

let switchButton = document.getElementById('switchButton')
switchButton.addEventListener('click', () => {
    document.getElementById('bulb').classList.toggle('glow')
    
})