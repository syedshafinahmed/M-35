const handleAddToStorage = () =>{
    const name = document.getElementById("email").value;
    localStorage.setItem("email", name);
}