const API = "https://YOUR-BACKEND-SERVER.com";

function login() {
  localStorage.setItem("token", "demo");
  window.location = "dashboard.html";
}

function upload() {
  const file = document.getElementById("file").files[0];
  const form = new FormData();
  form.append("file", file);

  fetch(API + "/upload", {
    method: "POST",
    body: form
  }).then(() => alert("Uploaded"));
}

function startBot() {
  const name = document.getElementById("botname").value;
  fetch(API + "/start/" + name).then(() => alert("Started"));
}

function stopBot() {
  const name = document.getElementById("botname").value;
  fetch(API + "/stop/" + name).then(() => alert("Stopped"));
}