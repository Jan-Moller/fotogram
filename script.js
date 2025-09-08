let images = [
    "pexels-alay-lv-2154536026-33349225.jpg",
   
];

async function includeHTML() {
    let includeElements = document.querySelectorAll('[w3-include-html]');
    for (let i = 0; i < includeElements.length; i++) {
        const element = includeElements[i];
        file = element.getAttribute("w3-include-html"); // "includes/header.html"
        let resp = await fetch(file);
        if (resp.ok) {
            element.innerHTML = await resp.text();
        } else {
            element.innerHTML = 'Page not found';
        }
    }
}

function renderImgGallery() {
    let img_container = document.getElementById('img_gallery');
    img_container.innerHTML = '';

    for (let i = 0; i < images.length; i++) {
        const img = images[i];
        img_container.innerHTML += /*html*/ `
        <img onclick="renderDialog(${i})" id="img[${i}]" class="gallery_item" src="/assets/img/${img}" alt="Bild aus der Fotogallery">
        `
    }
}

function renderDialog(i) {
    let dialog = document.getElementById('gallery_item_dialog');
    dialog.innerHTML = '';
    dialog.innerHTML = /*html*/ `
    <header class="dialog_header"><img src="/assets/icon/arrow_left.png" alt="Zurück Button"> <img src="/assets/icon/arrow_right.png" alt="Nächste Button"></header>      
    <img src="/assets/img/${images[i]}" alt="Bild aus der Gallery">
    `
    openDialog();
}

function openDialog() {
    let dialog = document.getElementById('gallery_item_dialog');
    dialog.showModal();

}

