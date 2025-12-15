const totalElements = 9;

const clickState = {};

for (let i = 1; i <= totalElements; i++) {
    clickState[i] = false;

    const element = document.getElementById(`elem${i}`);

    element.addEventListener("click", () => {
        clickState[i] = !clickState[i];

        if (clickState[i]) {
            document
                .getElementById(`elem${i}`)
                .classList.add("colorA");
            document
                .getElementById(`elem${i}`)
                .classList.remove("colorB");
        }
        else {
            document
                .querySelector(`#elem${i}`)
                .classList.add("colorB");
            document
                .querySelector(`#elem${i}`)
                .classList.remove("colorA");
        }
    });
}

let scale = 1;

function addImage() {
    if (!document.getElementById("cityImage")) {
        const img = document.createElement("img");
        img.src = "kyiv.jpeg";
        img.id = "cityImage";
        img.style.width = "500px";
        document.getElementById("imageContainer").appendChild(img);
        scale = 1;
    }
}

function zoomIn() {
    const img = document.getElementById("cityImage");
    if (img) {
        scale += 0.1;
        img.style.transform = `scale(${scale})`;
    }
}

function zoomOut() {
    const img = document.getElementById("cityImage");
    if (img && scale > 0.2) {
        scale -= 0.1;
        img.style.transform = `scale(${scale})`;
    }
}

function removeImage() {
    const img = document.getElementById("cityImage");
    if (img) {
        img.remove();
    }
}
