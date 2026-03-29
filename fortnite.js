const byType = {};

const getInput = () => document.querySelector('input[type="search"]');
async function test() {
    const response = await fetch('./fortnite.json', {
        method: 'GET',
        headers: {},
    });

    const data = await response.json();

    process(data);
    setupFilters();
    getInput().addEventListener('input', search);
    // getInput().addEventListener('input', search);
}

function process(data) {
    const div = document.getElementById('items');
    const items = data.data.br;

    const array = [];
    const width = '200px';
    const height = '200px';

    const size = true ? `width="${width}"` : `height="${height}"`;
    const get = (name, description, src, category) => `
        <div class="card" 
            data-name="${name.toLowerCase()}" 
            data-description="${(description || "").toLowerCase()}" 
            data-category="${category}">
            <h3>${name}</h3>
            <p>${description || ""}</p>
            <img loading="lazy" src=${src} ${size}></img>
        </div> 
    `;
    // <img src="${src}" width="${width}" height="${height}"></img>

    for (let i = 0; i < items.length; i++) {

        // const type = items[i].type.value;
        // if (byType[type] === undefined) byType[type] = [];
        // byType[type].push(items[i]);

        // if (type === 'emote') console.log(item);


        const item = items[i];
        array.push(
            get(
                item.name,
                item.description,
                item.images.icon ?? item.images.smallIcon,
                item.type.value
            )
        );
    }

    div.innerHTML = array.join('\n');

    [...div.children].forEach(insert);
    function insert(card) {
        const type = card.dataset.category;
        if (byType[type] === undefined) byType[type] = [];
        byType[type].push(card);
    }
    console.log(byType);
}


function search() {
    const input = getInput();
    console.log(input.value);
    if (input.value === '') return;

    // document.querySelectorAll(card => card.dataset.visibility !== 'hidden').forEach(card => {
    [...document.querySelectorAll('.card')].filter(card => card.style !== 'none').forEach(card => {
        const name = card.dataset.name;
        const description = card.dataset.description;

        const matchA = [name, description].some(str => str.includes(input.value));
        const matchB =
            name.includes(input.value) ||
            description.includes(input.value);

        card.style.display = matchA ? '' : 'none';
    });
};



function setupFilters() {
    const buttons = document.querySelectorAll(".category");
    const allButton = document.querySelector(".all");

    const onClick = () => document.querySelectorAll(".card").forEach(card => card.style.display = "");
    if (allButton) allButton.addEventListener("click", onClick);

    function newFunc(evt) {
        console.log(evt.target);
        console.log(evt.currentTarget);

        const category = evt.currentTarget.dataset.category;
        document.querySelectorAll(".card").forEach(card => card.style.display = 'node');
        byType[category].forEach(card => card.style.display = '');
    }

    buttons.forEach(btn => btn.addEventListener("click", oldFunc));
    function oldFunc(evt) {
        console.log(evt.target);
        console.log(evt.currentTarget);

        const category = evt.currentTarget.dataset.category;
        const filterText = category;
        ;

        document.querySelectorAll(".card").forEach(card => {
            const category = card.dataset.category.toLowerCase();

            const match =
                (filterText === "backblings" && category === "backpack") ||
                category.includes(filterText.slice(0, -1));

            card.style.display = match ? "" : "none";
            // card.style.dataset.visibility = match ? "visible" : "hidden";
        });
        search();
    };
}

document.addEventListener('DOMContentLoaded', test);