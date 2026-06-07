  
// NAVBAR SHADOW EFFECT
window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(navbar){

    if(window.scrollY > 20){
      navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
    }
    else{
      navbar.style.boxShadow = "none";
    }

  }

});



// MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

if(menuToggle && mobileNav){

  menuToggle.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
  });

}



// CONNECT USER POPUP
function connectUser(name){

  let popup = document.createElement("div");
  popup.classList.add("connect-popup");

  popup.innerHTML = `
    <div class="connect-box">
      <h3>Connect Request Sent</h3>
      <p>You sent request to ${name}</p>
      <button onclick="this.parentElement.parentElement.remove()">
        OK
      </button>
    </div>
  `;

  document.body.appendChild(popup);

  popup.style.display = "flex";
}



// LOG
console.log("STAXTUP Loaded Successfully 🚀");

function createPost(){

  let input = document.getElementById("postInput");
  let text = input.value.trim();
  let mediaInput = document.getElementById("mediaInput");
  let file = mediaInput.files[0];

  if(text === "" && !file){
    alert("Write something or add media!");
    return;
  }

  let post = document.createElement("div");
  post.classList.add("feed-post");

  let mediaHTML = "";

  // IMAGE OR VIDEO HANDLING
  if(file){

    let url = URL.createObjectURL(file);

    if(file.type.startsWith("image")){
      mediaHTML = `<img src="${url}" class="post-media">`;
    }

    else if(file.type.startsWith("video")){
      mediaHTML = `
        <video controls class="post-media">
          <source src="${url}">
        </video>
      `;
    }
  }

  post.innerHTML = `
    <h3>Harsh</h3>
    <p>${text}</p>

    ${mediaHTML}

    <div class="post-actions">

      <button onclick="likePost(this)">
        ❤️ Like <span>0</span>
      </button>

      <button onclick="toggleComment(this)">
        💬 Comment
      </button>

      <button onclick="sharePost(this)">
        🔁 Share
      </button>

    </div>

    <div class="comment-box" style="display:none; margin-top:10px;">
      <input type="text" placeholder="Write comment...">
      <button onclick="addComment(this)">Send</button>
      <div class="comments"></div>
    </div>
  `;

  document.getElementById("postsContainer").prepend(post);

  input.value = "";
  mediaInput.value = "";
}


/* LIKE */
function likePost(btn){
  let span = btn.querySelector("span");
  span.innerText = parseInt(span.innerText) + 1;
}


/* COMMENT TOGGLE */
function toggleComment(btn){

  let post = btn.closest(".feed-post");
  let box = post.querySelector(".comment-box");

  box.style.display = (box.style.display === "none" || box.style.display === "") 
    ? "block" 
    : "none";
}


/* COMMENT ADD */
function addComment(btn){

  let box = btn.parentElement;
  let input = box.querySelector("input");
  let comments = box.querySelector(".comments");

  if(input.value.trim() === "") return;

  let p = document.createElement("p");
  p.innerText = input.value;

  comments.appendChild(p);
  input.value = "";
}


/* SHARE FEATURE */
function sharePost(btn){

  let post = btn.closest(".feed-post");
  let text = post.innerText;

  navigator.clipboard.writeText(text);

  alert("Post copied! You can share it 🚀");
}


#to_upload_photo 
function createPost(){

  let text = document.getElementById("postInput").value;
  let file = document.getElementById("mediaInput").files[0];

  let post = document.createElement("div");
  post.classList.add("feed-post");

  let mediaHTML = "";

  if(file){

    let url = URL.createObjectURL(file);

    if(file.type.startsWith("image")){
      mediaHTML = `<img src="${url}" style="width:100%; border-radius:10px; margin-top:10px;">`;
    }
    else if(file.type.startsWith("video")){
      mediaHTML = `<video src="${url}" controls style="width:100%; border-radius:10px; margin-top:10px;"></video>`;
    }
  }

  post.innerHTML = `
    <h3>Harsh</h3>
    <p>${text}</p>
    ${mediaHTML}
  `;

  document.getElementById("postsContainer").prepend(post);
}



document
.getElementById("logoutBtn")
.addEventListener("click", function(e){

  e.preventDefault();

  /* CLEAR STORAGE */

  localStorage.clear();

  sessionStorage.clear();

  /* REDIRECT */

  window.location.href =
  "login.html";

});

