const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabs = document.querySelectorAll('.tab_content_item');
const tabsParent = document.querySelector('.tab_content_items');

// const hideBlocks = () => {
//   tabBlocks.forEach((item) => {
//     item.classList.remove('active');
//   });
//   tabs.forEach((item) => {
//     item.classList.remove('active')
//   })
// }

// const showBlock = (index = 0) => {
//   tabBlocks[index].classList.add('active');
//   tabs[index].classList.add('active');
// }


// tabsParent.onclick = (event) => {
//   if(event.target.tagName.toLowerCase() == 'button'){
//     const index = [...tabs].indexOf(event.target);
//     hideBlocks();
//     showBlock(index);
//   }
// }

// const array = ['yellow', 'red', 'violet'];

let currentIndex = 0

const showBlock = (index = 0) => {
    currentIndex = index;

    tabBlocks.forEach((block, i) => 
        block.classList.toggle('active', i === index)
    );
    tabs.forEach((tab, i) => 
        tab.classList.toggle('active', i == index)
    );
}

tabsParent.onclick = (event) => {
    const selectedElement = event.target.closest('.tab_content_item');
    if(!selectedElement) return;

    const index = [...tabs].indexOf(selectedElement);
    showBlock(index);
}

setInterval(() => {
    currentIndex++;

    if (currentIndex >= tabs.length) {
        currentIndex = 0;
    }

    showBlock(currentIndex);
}, 3000);




const somInput = document.querySelector("#som");
const usdInput = document.querySelector("#usd");
const eurInput = document.querySelector("#eur");
const error = document.querySelector("#error");

const converter = async (element) => {
    element.oninput = async () => {
        try {
            const response = await fetch("../data/converter.json");
            const { usd, eur } = await response.json();

            if (element.value === "") {
                somInput.value = "";
                usdInput.value = "";
                eurInput.value = "";
                return;
            }
            let som;
            if (element.id === "som") {
                som = Number(element.value);
            } else if (element.id === "usd") {
                som = Number(element.value) * usd;
            } else if (element.id === "eur") {
                som = Number(element.value) * eur;
            }
            const color = "black";

            somInput.value = element.id === "som" ? som : som.toFixed(2);
            usdInput.value = element.id === "usd" ? element.value : (som / usd).toFixed(2);
            eurInput.value = element.id === "eur" ? element.value : (som / eur).toFixed(2);

        } catch (err) {
            error.style.color = "red";
            error.textContent = "Произошла ошибка в запросе";
        }
    };
};
converter(somInput);
converter(usdInput);
converter(eurInput);

const card = document.querySelector(".card");
const btnPrev = document.querySelector("#btn-prev");
const btnNext = document.querySelector("#btn-next");

let idTodo = 1;

const TODO_API = (id) => `https://jsonplaceholder.typicode.com/todos/${id}`;

const fetchTodo = async (direction = 0) => {
    try {
        if (direction === 1) {
            idTodo = idTodo === 200 ? 1 : idTodo + 1;
        } else if (direction === -1) {
            idTodo = idTodo === 1 ? 200 : idTodo - 1;
        }

        const response = await fetch(TODO_API(idTodo));
        const { id, title, completed, userId } = await response.json();

        const color = completed ? "green" : "red";
        card.style.borderColor = color;

        card.innerHTML = `
            <p>ID: ${id}</p>
            <p>${title}</p>
            <p style="color: ${color}">${completed ? "Completed" : "Not completed"}</p>
        `;

    } catch (error) {
        console.warn("Произошла ошибка:", error.message);
    }
};

btnNext.onclick = () => fetchTodo(1);
btnPrev.onclick = () => fetchTodo(-1);

fetchTodo();



const cityInput = document.querySelector(".cityName");
const searchBtn = document.querySelector("#search");
const cityName = document.querySelector(".city");
const tempName = document.querySelector(".temp");

const BASE_API = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = '1c48984d73640c79225273ee499bae37';

const fetchWeather = async () => {
    if (cityInput.value !== "") {
        try {
            const response = await fetch(`${BASE_API}?q=${cityInput.value}&lang=ru&units=metric&appid=${API_KEY}`);
            if (response.status === 404) throw new Error("Укажите правильное название города!")
            const data = await response.json();
            return data;

        } catch (err) {
            cityName.textContent = err.message;
            tempName.textContent = "";
        }
    } else {
        cityName.textContent = "Укажите название города!";
        tempName.textContent = "";

    }
}

searchBtn.onclick = async () => {
    const {main: {temp}, name} = await fetchWeather();
    cityName.textContent = name;
    tempName.textContent = temp;
    cityInput.value = "";
}