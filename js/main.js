// Simulate posts
const posts = [
    { id: 1, author: "Andrea", content: "Busco recursos sobre edición genética.", category: "preguntas", date: "2025-08-06" },
    { id: 2, author: "Laura", content: "Nuevo paper sobre energías renovables.", category: "investigacion", date: "2025-08-05" }
];

// Load posts
function loadPosts() {
    const postsGrid = document.getElementById("postsGrid");
    postsGrid.innerHTML = "";
    posts.forEach(post => {
        const postElement = document.createElement("div");
        postElement.classList.add("posts__card");
        postElement.innerHTML = `
            <h3 class="posts__card-title">${post.author} (${post.category})</h3>
            <p>${post.content}</p>
            <small>${post.date}</small>
            <button class="like-button" onclick="likePost(${post.id})">Me gusta</button>
            <button onclick="commentPost(${post.id})">Comentar</button>
        `;
        postsGrid.appendChild(postElement);
    });
}

// Add new post
document.getElementById("postForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const content = document.querySelector(".post-form__input").value;
    const category = document.querySelector(".post-form__category").value;
    const newPost = {
        id: posts.length + 1,
        author: "Usuario Actual",
        content,
        category,
        date: new Date().toISOString().split("T")[0]
    };
    posts.push(newPost);
    loadPosts();
    this.reset();
    alert("Publicación creada con éxito");
});

// Like and comment simulations
function likePost(id) {
    alert(`Me gusta la publicación ${id}`);
}
function commentPost(id) {
    alert(`Comentario en la publicación ${id}`);
}

// Load posts on page load
window.onload = loadPosts;

// Register
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = this.querySelectorAll(".auth__input")[0].value;
    const email = this.querySelectorAll(".auth__input")[1].value;
    const password = this.querySelectorAll(".auth__input")[2].value;
    const role = this.querySelectorAll(".auth__input")[3].value;
    localStorage.setItem("user", JSON.stringify({ name, email, role }));
    alert("Registro exitoso. Por favor, inicia sesión.");
    this.reset();
});

// Login
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const email = this.querySelectorAll(".auth__input")[0].value;
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === email) {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "index.html";
    } else {
        alert("Correo o contraseña incorrectos");
    }
});

// Restrict access
if (window.location.pathname.includes("index.html") && !localStorage.getItem("isLoggedIn")) {
    window.location.href = "login.html";
}

// Load profile
function loadProfile() {
    const user = JSON.parse(localStorage.getItem("user"));
    const profileInfo = document.getElementById("profileInfo");
    if (user) {
        profileInfo.innerHTML = `
            <h3>${user.name}</h3>
            <p>Rol: ${user.role}</p>
            <p>Intereses: ${user.interests || "No especificado"}</p>
            <p>Carrera: ${user.career || "No especificado"}</p>
            <p>Bio: ${user.bio || "No especificado"}</p>
        `;
    }
    const userPosts = posts.filter(post => post.author === user.name);
    const postsContainer = document.getElementById("userPosts");
    postsContainer.innerHTML = "";
    userPosts.forEach(post => {
        const postElement = document.createElement("div");
        postElement.classList.add("posts__card");
        postElement.innerHTML = `
            <h3 class="posts__card-title">${post.content}</h3>
            <small>${post.date}</small>
        `;
        postsContainer.appendChild(postElement);
    });
}

// Edit profile
document.getElementById("editProfileForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    user.name = this.querySelectorAll(".profile__input")[0].value;
    user.interests = this.querySelectorAll(".profile__input")[1].value;
    user.career = this.querySelectorAll(".profile__input")[2].value;
    user.bio = this.querySelectorAll(".profile__input")[3].value;
    localStorage.setItem("user", JSON.stringify(user));
    this.style.display = "none";
    loadProfile();
    alert("Perfil actualizado");
});

document.querySelector(".profile__edit-button").addEventListener("click", () => {
    document.getElementById("editProfileForm").style.display = "block";
});

window.onload = loadProfile;

const events = [
    { id: 1, title: "Conferencia de Biología", description: "Evento sobre edición genética.", date: "2025-09-01", category: "conferencia" }
];

function loadEvents() {
    const eventsList = document.getElementById("eventsList");
    eventsList.innerHTML = "";
    events.forEach(event => {
        const eventElement = document.createElement("div");
        eventElement.classList.add("events__card");
        eventElement.innerHTML = `
            <h3>${event.title}</h3>
            <p>${event.description}</p>
            <small>${event.date} - ${event.category}</small>
            <button onclick="registerEvent(${event.id})">Inscribirse</button>
        `;
        eventsList.appendChild(eventElement);
    });
}

document.getElementById("eventForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const title = this.querySelectorAll(".events__input")[0].value;
    const description = this.querySelectorAll(".events__input")[1].value;
    const date = this.querySelectorAll(".events__input")[2].value;
    const category = this.querySelectorAll(".events__input")[3].value;
    events.push({ id: events.length + 1, title, description, date, category });
    loadEvents();
    this.reset();
    alert("Evento creado con éxito");
});

function registerEvent(id) {
    alert(`Inscrito al evento ${id}`);
}

window.onload = loadEvents;