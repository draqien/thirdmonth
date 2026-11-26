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



const form = document.querySelector("#form");
const agreement = document.querySelector("#agreement");
const result = document.querySelector("#result");

const URL = "https://jsonplaceholder.typicode.com/posts";

const sendRequest = async (data, type) => {
    try {
        const options = {
            method: "POST",
            body: data
        };

        if (type === "json") {
            options.headers = {
                "Content-Type": "application/json"
            };
        }

        const response = await fetch(URL, options);

        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }

        const responseData = await response.json();

        result.textContent = `Успешно отправлено! ID: ${responseData.id}`;
        console.log("Ответ сервера:", responseData);

    } catch (error) {
        result.textContent = "Ошибка отправки данных";
        console.error("Ошибка:", error.message);
    }
};

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!agreement.checked) {
        result.textContent = "Необходимо дать согласие на обработку данных!";
        return;
    }

    const formData = new FormData(form);
    const submitter = event.submitter;

    if (submitter.id === "send-json") {
        const data = Object.fromEntries(formData.entries());

        sendRequest(JSON.stringify(data), "json");

    } else if (submitter.id === "send-formdata") {
        sendRequest(formData, "formdata");
    }
});
