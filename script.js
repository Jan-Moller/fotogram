let images = [
  "pexels-alay-lv-2154536026-33349225-min.jpg",
  "pexels-alay-lv-2154536026-33544764-min.jpg",
  "pexels-alay-lv-2154536026-33544781-min.jpg",
  "pexels-alay-lv-2154536026-33544921-min.jpg",
  "pexels-alay-lv-2154536026-33581414-min.jpg",
  "pexels-alay-lv-2154536026-33812929-min.jpg",
  "pexels-kelly-33622138-min.jpg",
  "pexels-kelly-33622140-min.jpg",
  "pexels-kelly-33625415-min.jpg",
  "pexels-kelly-33625422-min.jpg",
  "pexels-kelly-33803466-min.jpg",
  "pexels-kelly-33803472-min.jpg",
  "pexels-kelly-33803482-min.jpg",
  "pexels-kelly-33803489-min.jpg",
  "pexels-kelly-33803491-min.jpg",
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
        <img role="link" tabindex="0" aria-haspopup="dialog" aria-controls="gallery_item_dialog" onclick="renderDialog(${i})" id="img[${i}]" class="gallery_item" src="/assets/img/${img}" alt="Bild aus der Fotogallery">
        `
    }
    for (let i = 0; i < images.length; i++) {
        const imgElem = document.getElementById(`img[${i}]`);
        imgElem.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.keyCode === 13) {
                renderDialog(i);
            }
        });
    }
}

function renderDialog(i) {
    let dialog = document.getElementById('gallery_item_dialog');
    dialog.innerHTML = '';
    dialog.innerHTML = /*html*/ `
    <header class="dialog_header">
        <img class="change_img" tabindex="0" role="link" aria-label="vorheriges Bild" onclick="previousImg(${i})" src="/assets/icon/arrow_left.png" alt="Zurück Button">
        <img class="change_img" tabindex="0" role="link" aria-label="nächstes Bild" onclick="nextImg(${i})" src="/assets/icon/arrow_right.png" alt="Nächste Button">
    </header>      
    <img src="/assets/img/${images[i]}" alt="Bild aus der Gallery">
    `;
    openDialog();
}

function nextImg(i) {
    i++
    if (i < images.length) { renderDialog(i); }
    else (closeDialog())
}

function previousImg(i) {
    i--
    if (i >= 0) { renderDialog(i) }
    else (closeDialog());
}

function openDialog() {
    let dialog = document.getElementById('gallery_item_dialog');
    dialog.showModal();
}

function closeDialog() {
    let dialog = document.getElementById('gallery_item_dialog');
    dialog.close();
}

document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.getElementById('gallery_item_dialog');
    if (dialog) {
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) {
                closeDialog();
            }
        });
    }
});

