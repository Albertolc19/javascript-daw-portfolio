const imagen= document.querySelector("#imagen2");

imagen.addEventListener("mouseover", function() {
     this.style.border='15px solid green';
});

imagen.addEventListener("mouseout", function() {
     this.style.border='none';
});
