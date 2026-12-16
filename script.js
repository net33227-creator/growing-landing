
// Подготовительный блок: структура данных разработчика
const developer = {
    name: "Лира",
    position: "Начинающий веб-разработчик",
    age: 18,
    projectCount: 2,
    monthsLearning: 4,
    isAvailable: true
};

console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

console.log("typeof name:", typeof developer.name);
console.log("typeof age:", typeof developer.age);
console.log("typeof projectCount:", typeof developer.projectCount);
console.log("typeof isAvailable:", typeof developer.isAvailable);

developer.contacts = {
    email: "Lira@example.com",
    phone: "+996555123456",
    city: "Бишкек"
};

console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

console.log("Прежняя профессия:", developer.position);

developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;

console.log("Новая профессия:", developer["position"]);
console.log("Новое projectCount:", developer["projectCount"]);
console.log("Новое monthsLearning:", developer["monthsLearning"]);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log("status:", developer.status);
console.log("telegram:", developer.contacts["telegram"]);

console.log('"name" in developer:', "name" in developer);
console.log('"portfolioUrl" in developer:', "portfolioUrl" in developer);
console.log('"contacts" in developer:', "contacts" in developer);
console.log('"email" in developer.contacts:', "email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log('"middleName" in developer:', "middleName" in developer);
console.log('"telegram" in developer.contacts:', "telegram" in developer.contacts);

console.log("middleName === undefined:", developer.middleName === undefined);
console.log("telegram === null:", developer.contacts.telegram === null);

developer.tempNote = "временная запись";

console.log('"tempNote" in developer до delete:', "tempNote" in developer);

delete developer.tempNote;

console.log('"tempNote" in developer после delete:', "tempNote" in developer);
console.log("developer.tempNote:", developer.tempNote);

const nameEl = document.querySelector("#developer-name");
if (nameEl) {
    nameEl.textContent = "Привет! Я " + developer.name + " 👋";
}

const posEl = document.querySelector("#developer-position");
if (posEl) {
    posEl.textContent = developer.position;
}

const cityEl = document.querySelector("#developer-city");
const emailEl = document.querySelector("#developer-email");

if (cityEl) {
    cityEl.textContent = "Город: " + developer.contacts.city;
}

if (emailEl) {
    emailEl.textContent = "Email: " + developer.contacts.email;
}

const statProj = document.querySelector("#stat-projects");
const statExp = document.querySelector("#stat-experience");
const statSkills = document.querySelector("#stat-skills");

if (statProj) {
    statProj.textContent = developer.projectCount;
}

if (statExp) {
    statExp.textContent = developer.monthsLearning;
}

const availEl = document.querySelector("#developer-availability");

if (availEl) {
    if (developer.isAvailable === true) {
        availEl.textContent = "● Открыт к новым проектам";
    } else {
        availEl.textContent = "● Сейчас не принимаю проекты";
    }
}

// Подготовительный блок: данные и работа с массивами
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];

console.log("Массив навыков:", developer.skills);
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Старый навык:", oldSkill);
console.log("Новый навык:", developer.skills[2]);

// Возвращаем JavaScript
developer.skills[2] = "JavaScript";

const skillsCountEl = document.querySelector("#skills-count");
if (skillsCountEl) {
    skillsCountEl.textContent = developer.skills.length;
}
if (statSkills) {
    statSkills.textContent = developer.skills.length;
}
console.log("Количество навыков:", developer.skills.length);

function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log("Общая стоимость:", total);

function calculateDiscount(price, percent) {
    const discount = price * percent / 100;
    return price - discount;
}
const finalPrice = calculateDiscount(1000, 15);
console.log("Цена после скидки:", finalPrice);

function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const a = printNumber();
const b = returnNumber();
console.log("Результат printNumber:", a);
console.log("Результат returnNumber:", b);

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());

const getProjectCount = function() {
    return developer.projectCount;
};
console.log("Количество проектов:", getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log("Опыт обучения в месяцах:", getExperience());

console.log("Function Declaration:", first());
function first() {
    return "JavaScript";
}
const second = function() {
    return "JavaScript";
};
const third = () => "JavaScript";

console.log("Function Declaration:", first());
console.log("Function Expression:", second());
console.log("Arrow Function:", third());

function showSkills(skills) {
    console.log("Навыки разработчика:");
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const skillsListContainer = document.querySelector("#skills-list");
    if (!skillsListContainer) {
        return;
    }
    skillsListContainer.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        const skillTag = createSkillTag(skills[i]);
        skillsListContainer.appendChild(skillTag);
    }
}

// Данные об услугах и связь карточек услуг с формой
developer.services = [
    {
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой."
    },
    {
        icon: "▦",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
    },
    {
        icon: "⌘",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы на JavaScript."
    },
    {
        icon: "✦",
        title: "Веб-приложения",
        description: "Создание интерактивных веб-приложений с удобным интерфейсом."
    }
];

console.log("Первая услуга:", developer.services[0].title);
console.log("Количество услуг:", developer.services.length);

const serviceValueMap = {
    "Лендинги": "landing",
    "Адаптивная вёрстка": "adaptive",
    "Интерактивность": "interactive",
    "Веб-приложения": "webapp"
};

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("order-btn", "button", "button-outline");
    orderBtn.textContent = "Заказать";
    orderBtn.dataset.service = serviceValueMap[service.title] || "";

    orderBtn.addEventListener("click", function() {
        const formEl = document.querySelector("#contact-form");
        const serviceEl = document.querySelector("#contact-service");
        const nameField = document.querySelector("#contact-name");

        if (serviceEl) {
            serviceEl.value = orderBtn.dataset.service || "";
        }
        if (formEl) {
            formEl.scrollIntoView({ behavior: "smooth" });
        }
        if (nameField) {
            nameField.focus({ preventScroll: true });
        }
    });

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗️";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderBtn);
    card.appendChild(arrow);

    return card;
}

function renderServices(services) {
    const servicesListContainer = document.querySelector("#services-list");
    if (!servicesListContainer) {
        return;
    }
    servicesListContainer.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        const serviceCard = createServiceCard(services[i], i);
        servicesListContainer.appendChild(serviceCard);
    }
}

renderSkills(developer.skills);
renderServices(developer.services);

// =========================================================
// ЗАДАНИЕ 01: Работа с JSON.stringify() и JSON.parse()
// =========================================================
const projects = [
    {
        id: 1,
        title: "Creative Studio",
        description: "Современный сайт креативной студии.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project-01.jpg"
    },
    {
        id: 2,
        title: "Beauty Space",
        description: "Лендинг студии красоты с адаптивным дизайном.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/project-02.jpg"
    },
    {
        id: 3,
        title: "Travel World",
        description: "Сайт туристического агентства.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project-03.jpg"
    },
    {
        id: 4,
        title: "Coffee House",
        description: "Страница уютной кофейни.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "images/project-04.jpg"
    },
    {
        id: 5,
        title: "Fashion Store",
        description: "Интернет-магазин одежды.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project-05.jpg"
    },
    {
        id: 6,
        title: "Book Market",
        description: "Магазин книг с каталогом товаров.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/project-06.jpg"
    },
    {
        id: 7,
        title: "Tech Store",
        description: "Магазин современной электроники.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "images/project-07.jpg"
    },
    {
        id: 8,
        title: "Flower Shop",
        description: "Онлайн-магазин цветов и подарков.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "images/project-08.jpg"
    },
    {
        id: 9,
        title: "Task Manager",
        description: "Приложение для управления задачами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/project-09.jpg"
    },
    {
        id: 10,
        title: "Weather App",
        description: "Приложение с информацией о погоде.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-10.jpg"
    },
    {
        id: 11,
        title: "Finance Tracker",
        description: "Приложение для учёта расходов.",
        category: "app",
        technologies: ["HTML", "CSS", "React"],
        rating: 5,
        year: 2026,
        image: "images/project-11.jpg"
    },
    {
        id: 12,
        title: "Notes App",
        description: "Приложение для хранения заметок.",
        category: "app",
        technologies: ["HTML", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/project-12.jpg"
    }
];

const jsonProjects = JSON.stringify(projects);
const restored = JSON.parse(jsonProjects);
console.log("ЗАДАНИЕ 01 — typeof jsonProjects:", typeof jsonProjects, "| restored.length:", restored.length);

// =========================================================
// ЗАДАНИЕ 02: Работа с LocalStorage (setItem, getItem, removeItem, clear, key, length)
// ПРИМЕЧАНИЕ: Методы clear() тестируются на отдельном origin (в файле storage-test.html),
// чтобы случайно не удалить рабочие данные текущего проекта.
// =========================================================

// =========================================================
// ЗАДАНИЕ 03: Сохранение темысайта (localStorage, classList.toggle, click)
// =========================================================
const themeBtn = document.querySelector(".theme-toggle");

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    if (themeBtn) {
        themeBtn.textContent = dark ? "☀" : "☾";
        themeBtn.setAttribute("aria-pressed", String(dark));
        themeBtn.setAttribute(
            "aria-label",
            dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
        );
    }
}

applyTheme(localStorage.getItem("theme") === "dark");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}

// =========================================================
// ЗАДАНИЕ 06: SessionStorage (счётчик загрузок страницы в сессии)
// =========================================================
const sessionVisitsEl = document.querySelector("#session-visits");
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));

if (sessionVisitsEl) {
    sessionVisitsEl.textContent = "Загрузок во вкладке: " + visits;
}
console.log("ЗАДАНИЕ 06 — SessionStorage visits:", visits);

// FAQ-аккордеон
const faqQuestions = document.querySelectorAll(".faq-question");

for (const questionBtn of faqQuestions) {
    const answerId = questionBtn.getAttribute("aria-controls");
    if (answerId && !questionBtn.hasAttribute("aria-expanded")) {
        questionBtn.setAttribute("aria-expanded", "false");
    }
}

for (const btn of faqQuestions) {
    btn.addEventListener("click", () => {
        const currentItem = btn.closest(".faq-item");
        if (!currentItem) {
            return;
        }
        const wasOpen = currentItem.classList.contains("active");

        for (const otherBtn of faqQuestions) {
            const otherItem = otherBtn.closest(".faq-item");
            if (!otherItem) {
                continue;
            }
            otherItem.classList.remove("active");
            otherBtn.setAttribute("aria-expanded", "false");

            const otherIcon = otherBtn.querySelector(".faq-icon");
            if (otherIcon) {
                otherIcon.textContent = "＋";
            }
        }

        if (!wasOpen) {
            currentItem.classList.add("active");
            btn.setAttribute("aria-expanded", "true");

            const currentIcon = btn.querySelector(".faq-icon");
            if (currentIcon) {
                currentIcon.textContent = "−";
            }
        }
    });
}

// =========================================================
// ЗАДАНИЕ 09: Автоматический слайдер отзывов (setInterval)
// ЗАДАНИЕ 10: Управление таймером (clearInterval, intervalId, mouseenter, mouseleave)
// =========================================================
const reviews = [
    {
        text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
        author: "Алина М.",
        role: "Учебный отзыв (вымышленный)",
        initials: "АМ",
        rating: 5
    },
    {
        text: "Нравится практический подход: от базовой вёрстки до живого поведения на JavaScript.",
        author: "Тимур К.",
        role: "Учебный отзыв (вымышленный)",
        initials: "ТК",
        rating: 4
    },
    {
        text: "Понятная структура разделов и удобная навигация как на компьютере, так и на смартфоне.",
        author: "Дана С.",
        role: "Учебный отзыв (вымышленный)",
        initials: "ДС",
        rating: 5
    }
];

let currentIndex = 0;

const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewRoleEl = document.querySelector("#review-role");
const reviewAvatarEl = document.querySelector("#review-avatar");
const reviewStarsEl = document.querySelector("#review-stars");
const reviewCounterEl = document.querySelector("#review-counter");

function renderSlide() {
    const review = reviews[currentIndex];
    if (!review) {
        return;
    }

    if (reviewTextEl) {
        reviewTextEl.textContent = "«" + review.text + "»";
    }
    if (reviewAuthorEl) {
        reviewAuthorEl.textContent = review.author;
    }
    if (reviewRoleEl) {
        reviewRoleEl.textContent = review.role;
    }
    if (reviewAvatarEl) {
        reviewAvatarEl.textContent = review.initials;
    }
    if (reviewStarsEl) {
        const safeRating = Math.max(0, Math.min(5, Number(review.rating) || 0));
        reviewStarsEl.textContent = "★".repeat(safeRating) + "☆".repeat(5 - safeRating);
        reviewStarsEl.setAttribute("aria-label", "Рейтинг " + safeRating + " из 5");
    }
    if (reviewCounterEl) {
        const currentFormatted = String(currentIndex + 1).padStart(2, "0");
        const totalFormatted = String(reviews.length).padStart(2, "0");
        reviewCounterEl.textContent = currentFormatted + " / " + totalFormatted;
    }
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

const btnPrev = document.querySelector(".slider-prev");
const btnNext = document.querySelector(".slider-next");

if (btnPrev) {
    btnPrev.addEventListener("click", prevSlide);
}
if (btnNext) {
    btnNext.addEventListener("click", nextSlide);
}

renderSlide();

const slider = document.querySelector(".reviews-slider");
let intervalId = null;

// ЗАДАНИЕ 10: функции для управления таймером без дублирования
function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

if (slider) {
    // ЗАДАНИЕ 10: обработчики наведения
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
}

startSlider(); // ЗАДАНИЕ 09: старт автослайдера

// =========================================================
// ЗАДАНИЕ 04: Сохранение фильтров в LocalStorage
// ЗАДАНИЕ 07: Добавление в избранное (createElement, appendChild, addEventListener, push, filter, includes)
// ЗАДАНИЕ 08: Фильтрация избранного (кнопка, фильтр, Empty State)
// ЗАДАНИЕ 11: Debounce (setTimeout, clearTimeout, Rest/Spread)
// =========================================================
const projectsList = document.querySelector("#projects-list");
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const categoryButtons = document.querySelectorAll(".category");
const favoritesToggleBtn = document.querySelector("#favorites-toggle");
const favoritesCountEl = document.querySelector("#favorites-count");

let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let onlyFavorites = false;

// ЗАДАНИЕ 07: избранные проекты (храним только массив ID)
let favorites = JSON.parse(localStorage.getItem("favorites") ?? "[]");

function updateFavoritesCounter() {
    if (favoritesCountEl) {
        favoritesCountEl.textContent = String(favorites.length);
    }
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
}

// ЗАДАНИЕ 08: фильтрация избранного
function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((p) => favorites.includes(p.id))
        : items;
}

if (favoritesToggleBtn) {
    favoritesToggleBtn.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        favoritesToggleBtn.classList.toggle("active", onlyFavorites);
        favoritesToggleBtn.setAttribute("aria-pressed", String(onlyFavorites));
        limit = 4;
        updateProjects();
    });
}

// ЗАДАНИЕ 04: сохранение и восстановление фильтров (category, technology, sortBy)
function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

function restoreFilters() {
    const saved = JSON.parse(localStorage.getItem("filters") ?? "{}");
    const validCategories = ["all", "landing", "shop", "app"];
    const validTechs = ["all", "HTML", "CSS", "JavaScript", "React"];
    const validSorts = ["default", "title-asc", "title-desc", "rating", "year"];

    if (validCategories.includes(saved.category)) {
        category = saved.category;
    }
    if (validTechs.includes(saved.technology)) {
        technology = saved.technology;
    }
    if (validSorts.includes(saved.sortBy)) {
        sortBy = saved.sortBy;
    }

    categoryButtons.forEach((button) => {
        const isActive = button.dataset.category === category;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    if (techSelect) {
        techSelect.value = technology;
    }
    if (sortSelect) {
        sortSelect.value = sortBy;
    }
}

// ЗАДАНИЕ 07: создание карточки проекта и кнопки избранного
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-card__image");
    image.src = project.image;
    image.alt = project.title;

    image.addEventListener("error", function() {
        image.classList.add("image-fallback");
        image.alt = "Изображение проекта " + project.title;
    });

    const content = document.createElement("div");
    content.classList.add("project-content");

    const headerRow = document.createElement("div");
    headerRow.classList.add("project-card__header");

    const categoryBadge = document.createElement("span");
    categoryBadge.classList.add("project-category");

    if (project.category === "landing") {
        categoryBadge.textContent = "Лендинг";
    } else if (project.category === "shop") {
        categoryBadge.textContent = "Магазин";
    } else {
        categoryBadge.textContent = "Приложение";
    }

    // ЗАДАНИЕ 07: кнопка избранного через createElement и appendChild
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    const isFav = favorites.includes(project.id);
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", "Избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));

    headerRow.appendChild(categoryBadge);
    headerRow.appendChild(heart);

    const title = document.createElement("h3");
    title.classList.add("project-card__title");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-card__desc");
    description.textContent = project.description;

    const technologies = document.createElement("div");
    technologies.classList.add("project-card__techs");

    project.technologies.forEach(function(technologyItem) {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = technologyItem;
        technologies.appendChild(tag);
    });

    const information = document.createElement("div");
    information.classList.add("project-card__meta-info");

    const rating = document.createElement("span");
    rating.textContent = "★ " + project.rating + "/5";

    const year = document.createElement("span");
    year.textContent = String(project.year);

    information.appendChild(rating);
    information.appendChild(year);

    content.appendChild(headerRow);
    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(technologies);
    content.appendChild(information);

    card.appendChild(image);
    card.appendChild(content);

    return card;
}

function renderProjects(projectsToRender, currentLimit = 4) {
    if (!projectsList) {
        return;
    }

    projectsList.textContent = "";

    const visibleProjects = projectsToRender.slice(0, currentLimit);

    visibleProjects.forEach(function(project) {
        const card = createProjectCard(project);
        projectsList.appendChild(card);
    });
}

function searchProjects(projectsListData, searchQuery = "") {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
        return [...projectsListData];
    }

    return projectsListData.filter(function(project) {
        const matchesTitle = project.title.toLowerCase().includes(normalizedQuery);
        const matchesDescription = project.description.toLowerCase().includes(normalizedQuery);
        const matchesTechnologies = Array.isArray(project.technologies) &&
            project.technologies.some(function(tech) {
                return tech.toLowerCase().includes(normalizedQuery);
            });

        return matchesTitle || matchesDescription || matchesTechnologies;
    });
}

function filterProjects(projectsListData, currentCategory = "all") {
    if (currentCategory === "all") {
        return projectsListData;
    }

    return projectsListData.filter(function(project) {
        return project.category === currentCategory;
    });
}

function filterByTechnology(projectsListData, currentTechnology = "all") {
    if (currentTechnology === "all") {
        return projectsListData;
    }

    return projectsListData.filter(function(project) {
        return project.technologies.some(function(tech) {
            return tech.toLowerCase() === currentTechnology.toLowerCase();
        });
    });
}

function sortProjects(projectsListData, currentSortBy = "default") {
    const sortedProjects = [...projectsListData];

    if (currentSortBy === "title-asc") {
        sortedProjects.sort(function(a, b) {
            return a.title.localeCompare(b.title);
        });
    } else if (currentSortBy === "title-desc") {
        sortedProjects.sort(function(a, b) {
            return b.title.localeCompare(a.title);
        });
    } else if (currentSortBy === "rating") {
        sortedProjects.sort(function(a, b) {
            return b.rating - a.rating;
        });
    } else if (currentSortBy === "year") {
        sortedProjects.sort(function(a, b) {
            return b.year - a.year;
        });
    }

    return sortedProjects;
}

function updateCounter(count) {
    if (!countElement) {
        return;
    }

    const displayedCount = Math.min(count, limit);

    countElement.textContent =
        "Найдено: " + count +
        " из " + projects.length +
        " · Показано: " + displayedCount;
}

function showMore() {
    limit += 4;
    updateProjects();
}

function updateEmptyState(filteredProjects) {
    const isEmpty = filteredProjects.length === 0;

    if (emptyState) {
        emptyState.classList.toggle("hidden", !isEmpty);
    }

    if (showMoreButton) {
        showMoreButton.classList.toggle(
            "hidden",
            limit >= filteredProjects.length
        );
    }
}

// ЗАДАНИЕ 08: совместная работа всех фильтров + пустой экран
function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = filterFavorites(result);
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// ЗАДАНИЕ 11: Универсальный Debounce (задержка 300 мс)
function debounce(fn, delay = 300) {
    let timerId;

    const debounced = (...args) => {
        clearTimeout(timerId);

        timerId = setTimeout(() => {
            fn(...args);
        }, delay);
    };

    // Отмена ожидающего выполнения
    debounced.cancel = () => {
        clearTimeout(timerId);
        timerId = null;
    };

    return debounced;
}

const delayedUpdate = debounce(updateProjects, 300);

if (searchInput) {
    searchInput.addEventListener("input", () => {
        query = searchInput.value;
        limit = 4;

        if (query.trim() === "") {
            delayedUpdate.cancel();
            updateProjects();
        } else {
            delayedUpdate();
        }
    });
}

if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
        delayedUpdate.cancel();

        searchInput.value = "";
        query = "";
        limit = 4;

        updateProjects();
    });
}

categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        category = button.dataset.category;

        categoryButtons.forEach(function(categoryButton) {
            categoryButton.classList.remove("active");
            categoryButton.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        limit = 4;
        saveFilters(); // ЗАДАНИЕ 04
        updateProjects();
    });
});

if (techSelect) {
    techSelect.addEventListener("change", function() {
        technology = techSelect.value;
        limit = 4;
        saveFilters(); // ЗАДАНИЕ 04
        updateProjects();
    });
}

if (sortSelect) {
    sortSelect.addEventListener("change", function() {
        sortBy = sortSelect.value;
        limit = 4;
        saveFilters(); // ЗАДАНИЕ 04
        updateProjects();
    });
}

if (showMoreButton) {
    showMoreButton.addEventListener("click", showMore);
}

restoreFilters(); // ЗАДАНИЕ 04
updateFavoritesCounter(); // ЗАДАНИЕ 07
updateProjects();

// =========================================================
// Форма обратной связи: валидация, черновик и асинхронная отправка
// =========================================================
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#email-error");
const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#phone-error");
const serviceInput = document.querySelector("#contact-service");
const serviceError = document.querySelector("#service-error");
const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#message-error");
const messageCount = document.querySelector("#message-count");
const agreementInput = document.querySelector("#contact-agreement");
const agreementError = document.querySelector("#agreement-error");
const formFeedback = document.querySelector("#form-feedback");

// ЗАДАНИЕ 14: Элементы состояний формы
const statusEl = document.querySelector("#form-status");
const spinnerEl = statusEl ? statusEl.querySelector(".spinner") : null;
const statusTextEl = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, error, message) {
    if (error) {
        error.textContent = message;
    }
    if (input) {
        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");
        input.setAttribute("aria-invalid", String(message !== ""));
    }
    return message === "";
}

function validateName() {
    if (!nameInput) {
        return false;
    }
    const value = nameInput.value.trim();
    if (value.length < 2 || value.length > 50 || !nameRe.test(value)) {
        return showResult(nameInput, nameError, "Введите корректное имя (от 2 до 50 символов)");
    }
    return showResult(nameInput, nameError, "");
}

function validateEmail() {
    if (!emailInput) {
        return false;
    }
    const value = emailInput.value.trim();
    const valid = emailRe.test(value);
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

function validatePhone() {
    if (!phoneInput) {
        return false;
    }
    const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(cleaned);
    return showResult(
        phoneInput,
        phoneError,
        valid ? "" : "Введите номер в формате +996 (700) 123-456"
    );
}

function formatPhoneMask(rawValue) {
    let digits = rawValue.replace(/\D/g, "");

    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    } else if (digits.startsWith("0")) {
        digits = digits.slice(1);
    }

    digits = digits.slice(0, 9);

    if (!digits) {
        return "";
    }

    let formatted = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) {
        formatted += `) ${digits.slice(3, 6)}`;
    }
    if (digits.length > 6) {
        formatted += `-${digits.slice(6, 9)}`;
    }
    return formatted;
}

if (phoneInput) {
    phoneInput.addEventListener("input", function() {
        phoneInput.value = formatPhoneMask(phoneInput.value);
    });

    phoneInput.addEventListener("keydown", function(event) {
        if (event.key !== "Backspace") {
            return;
        }

        const start = phoneInput.selectionStart;
        const end = phoneInput.selectionEnd;

        if (start !== end) {
            return;
        }

        const allDigits = phoneInput.value.replace(/\D/g, "");
        const hasCountryCode = allDigits.startsWith("996");
        const prefixLength = hasCountryCode ? 3 : 0;

        const digitsBeforeCursor = phoneInput.value
            .slice(0, start)
            .replace(/\D/g, "").length;

        const nationalIndex = digitsBeforeCursor - prefixLength - 1;

        if (nationalIndex < 0) {
            event.preventDefault();
            return;
        }

        const nationalDigits = allDigits.slice(prefixLength);

        const updatedDigits =
            nationalDigits.slice(0, nationalIndex) +
            nationalDigits.slice(nationalIndex + 1);

        event.preventDefault();

        phoneInput.value = formatPhoneMask(updatedDigits);

        const digitsToKeep = prefixLength + nationalIndex;
        let cursor = 0;
        let digitCount = 0;

        while (cursor < phoneInput.value.length && digitCount < digitsToKeep) {
            if (/\d/.test(phoneInput.value[cursor])) {
                digitCount++;
            }
            cursor++;
        }

        phoneInput.setSelectionRange(cursor, cursor);
    });
}

// =========================================================
// ЗАДАНИЕ 05: Сохранение черновика сообщения (localStorage, input)
// =========================================================
function updateMessageCounter() {
    if (messageInput && messageCount) {
        messageCount.textContent = String(messageInput.value.length);
    }
}

if (messageInput) {
    messageInput.value = localStorage.getItem("draft") ?? "";
    updateMessageCounter();

    messageInput.addEventListener("input", function() {
        localStorage.setItem("draft", messageInput.value);
        updateMessageCounter();
    });
}

function validateService() {
    if (!serviceInput) {
        return false;
    }
    const valid = serviceInput.value.trim() !== "";
    return showResult(serviceInput, serviceError, valid ? "" : "Выберите услугу");
}

function validateMessage() {
    if (!messageInput) {
        return false;
    }
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(
        messageInput,
        messageError,
        valid ? "" : "Сообщение должно содержать от 10 до 500 символов"
    );
}

function validateAgreement() {
    if (!agreementInput) {
        return false;
    }
    const valid = agreementInput.checked;
    return showResult(
        agreementInput,
        agreementError,
        valid ? "" : "Необходимо подтвердить согласие"
    );
}

function clearValidation() {
    [nameInput, emailInput, phoneInput, serviceInput, messageInput, agreementInput].forEach(function(el) {
        if (el) {
            el.classList.remove("invalid", "valid");
            el.removeAttribute("aria-invalid");
        }
    });
    [nameError, emailError, phoneError, serviceError, messageError, agreementError].forEach(function(err) {
        if (err) {
            err.textContent = "";
        }
    });
    if (formFeedback) {
        formFeedback.textContent = "";
    }
}

// =========================================================
// ЗАДАНИЕ 14: Управление состояниями интерфейса (Loading, Success, Error)
// =========================================================
function setState(type, message = "") {
    if (!statusEl || !statusTextEl) {
        return;
    }
    statusEl.classList.remove("loading", "success", "error");
    statusEl.classList.add(type);
    statusEl.hidden = false;

    if (spinnerEl) {
        spinnerEl.hidden = type !== "loading";
    }
    statusTextEl.textContent = message;

    if (sendBtn) {
        sendBtn.disabled = type === "loading";
    }
}

// =========================================================
// ЗАДАНИЕ 12: Создание Promise для имитации отправки формы
// =========================================================
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята!");
            } else {
                reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }
        }, 2000);
    });
}

// =========================================================
// ЗАДАНИЕ 13: Асинхронная обработка формы (async/await, try/catch/finally)
// =========================================================
let sending = false;

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        if (sending) {
            return;
        }

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        if (!checks.every(Boolean)) {
            if (formFeedback) {
                formFeedback.textContent = "Проверьте правильность заполнения полей";
            }
            return;
        }

        if (formFeedback) {
            formFeedback.textContent = "";
        }

        const data = Object.fromEntries(new FormData(contactForm));
        console.log("Отправляемые данные (локальная имитация):", data);

        sending = true;
        setState("loading", "Отправляем..."); // ЗАДАНИЕ 14

        try {
            const result = await sendForm(Math.random() > 0.3); // ЗАДАНИЕ 12
            contactForm.reset();
            clearValidation();
            updateMessageCounter();
            localStorage.removeItem("draft"); // ЗАДАНИЕ 05
            setState("success", result); // ЗАДАНИЕ 14
        } catch (err) {
            setState("error", err.message); // ЗАДАНИЕ 14
        } finally {
            sending = false;
            if (sendBtn) {
                sendBtn.disabled = false;
            }
        }
    });
}