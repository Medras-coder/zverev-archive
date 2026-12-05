const params = new URLSearchParams(
    window.location.search
);

const work = params.get("work");

let currentPage = 1;
let totalPages = 1;

const content = document.getElementById("work-content");
const title = document.getElementById("work-title");

async function loadInfo() {
    const response = await fetch(
        `../works/${work}/info.json`
    );

    if (!response.ok) {
        throw new Error("Не удалось загрузить произведение");
    }

    const info = await response.json();

    title.textContent = info.title;

    totalPages = info.pages;

    await loadPage(1);
}

async function loadPage(page) {
    if (page < 1 || page > totalPages) return;

    const response = await fetch(
        `../works/${work}/page-${String(page).padStart(3, "0")}.html`
    );

    if (!response.ok) {
        throw new Error("Не удалось загрузить страницу");
    }

    const html = await response.text();

    content.innerHTML = html;

    currentPage = page;

    document.getElementById("header-page-number").textContent =
        `${currentPage} часть`;

    document.getElementById("page-number").textContent =
        `${currentPage} / ${totalPages}`;

    document.getElementById("prev-page").disabled =
        currentPage === 1;

    document.getElementById("next-page").disabled =
        currentPage === totalPages;

    window.scrollTo(0, 0);
}

document.getElementById("prev-page").onclick = () => {
    loadPage(currentPage - 1);
};

document.getElementById("next-page").onclick = () => {
    loadPage(currentPage + 1);
};

loadInfo().catch(error => {
    content.textContent = "Не удалось загрузить произведение.";
    console.error(error);
});