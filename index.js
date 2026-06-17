const photoInput = document.getElementById("photoInput");
const photoContainer = document.getElementById("photoContainer");

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function (e) {
            photoContainer.innerHTML =
                `<img src="${e.target.result}" alt="Foto de Maxine">`;
        };

        reader.readAsDataURL(file);
    }

});