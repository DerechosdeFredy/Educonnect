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