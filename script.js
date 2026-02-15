let mode = () => {
    if (document.body.classList.contains("light")){
        document.body.classList.add("dark");
        document.body.classList.remove("light");
    } else {
        document.body.classList.add("light");
        document.body.classList.remove("dark");
    }
};

let btn = document.querySelector("button");

btn.addEventListener("click", () => {
  mode()
  
});

// Optional: Apply theme on page load
 
