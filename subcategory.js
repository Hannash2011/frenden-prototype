document.addEventListener("DOMContentLoaded", () => {

    // 1. Получаем параметры из адреса страницы

    const params = new URLSearchParams(window.location.search);

    const sectionKey = params.get("section");
    const categoryKey = params.get("category");

    const main = document.querySelector("main");

    // 2. Проверяем наличие необходимых данных

    if (!sectionKey || !categoryKey) {
        main.innerHTML = "<p>Category not specified.</p>";
        return;
    }

    const section = window.frenDenCategories?.[sectionKey];

    const category = section?.subcategories?.[categoryKey];

    if (!section || !category) {
        main.innerHTML = "<p>Category not found.</p>";
        return;
    }

    // 3. Получаем пользователей подраздела

    const usersKey = `${sectionKey}/${categoryKey}`;

    const userKeys =
        window.frenDenCategoryUsers?.[usersKey] || [];

    // 4. Создаём карточки пользователей

    const cards = userKeys
        .filter(key => window.profiles?.[key])
        .map(key => {

            const person = window.profiles[key];

            const looking = Array.isArray(person.looking)
                ? person.looking.join(" · ")
                : person.looking || person.activities || category.title;

            const activities = Array.isArray(person.activities)
                ? person.activities
                : [];

            return `
<a href="profile.html?person=${encodeURIComponent(key)}&from=${encodeURIComponent(categoryKey)}"
class="user-card">

<div class="user-top">

<div class="avatar">
${person.photo
                    ? `<img src="${person.photo}" alt="${person.name}">`
                    : ""}
</div>

<div class="user-info">
<h2>${person.name}, ${person.age}</h2>
<p>📍 ${person.location} • ${person.distance} km away</p>
</div>

<div class="status">
${person.status}
</div>

</div>

<div class="user-title">
${looking}
</div>

<div class="user-text">
${person.about || ""}
</div>

<div class="user-time">
🕒 ${person.time || "Flexible"}
</div>

<div class="tags">
${activities.slice(0, 3)
                    .map(item => `<span>${item}</span>`)
                    .join("")}
</div>

</a>
`;
        })
        .join("");

    // 5. Формируем страницу подраздела

    document.title = `${category.title} | FrenDen`;

    main.innerHTML = `

<div class="breadcrumbs">

<a href="index.html">Home</a>

<span>›</span>

<a href="${section.url}">
${section.title}
</a>

<span>›</span>

<span class="current">
${category.title}
</span>

</div>

<section class="intro">

<h1>${category.title}</h1>

<p>${category.description}</p>

</section>

<section class="filters">

<button>📅 Today</button>
<button>🗓 This Week</button>
<button>🌅 Morning</button>
<button>☀️ Afternoon</button>
<button>🌇 Evening</button>
<button>📍 Nearby</button>

</section>

<section class="user-cards">

${cards || "<p>No users found in this category yet.</p>"}

</section>

`;

});

