const input = document.getElementById("photoInput");
const container = document.getElementById("photoContainer");

input.addEventListener("change", function(){

    const file = this.files[0];

    if(file){

        const reader = new FileReader();

        reader.onload = function(e){

            container.innerHTML =
            `<img src="${e.target.result}" alt="Foto de Maxine">`;

        }

        reader.readAsDataURL(file);
    }

});