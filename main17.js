const categoriesList = document.querySelector("ul#categories");
console.log(`У списку ${categoriesList.childElementCount} категорії.`);
for(let i = 0; i < categoriesList.childElementCount; i++) {
    const category = categoriesList.children[i];
    console.log(`Категорія: ${category.children[0].textContent}; Кількість елементів: ${category.children[1].childElementCount}`)
}

const ingredients = [
    'Картопля',
    'Гриби',
    'Часник',
    'Помідори',
    'Зелень',
    'Приправи',
];
const ingredientsList = document.getElementById("ingredients");
const ingredientsElements = [];
for(const ingredient of ingredients) {
    const newIngredient = document.createElement("li");
    newIngredient.textContent = ingredient;
    ingredientsElements.push(newIngredient);
}
ingredientsList.append(...ingredientsElements);

const images = [
    {
        url: 'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'White and Black Long Fur Cat',
    },
    {
        url: 'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
    },
    {
        url: 'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Group of Horses Running',
    },
];
const gallery = document.getElementById("gallery");
const galleryElements = [];
for(const image of images) {
    galleryElements.push(`<li><img src="${image.url}" alt="${image.alt}"/></li>`);
}
gallery.insertAdjacentHTML("beforeend", galleryElements.join(""));

const counter = document.getElementById("counter");
const value = document.getElementById("value");
const less = counter.querySelector("button[data-action='decrement']");
const more = counter.querySelector("button[data-action='increment']");
let counterValue = Number(value.textContent);
function increment() {
    counterValue++;
    value.textContent = counterValue;
}
function decrement() {
    counterValue--;
    value.textContent = counterValue;
}
less.addEventListener("click", decrement);
more.addEventListener("click", increment);