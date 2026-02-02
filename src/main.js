const navbar = document.querySelector (".navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.remove("mt-lg-5", "mt-md-5");
    navbar.classList.add("shadow");
  } else {
    navbar.classList.add("mt-lg-5", "mt-md-5");
    navbar.classList.remove("shadow");
  }
});

document.getElementById('play-button').addEventListener('click', function() {
  document.getElementById('video-thumbnail').style.display = 'none';
  document.getElementById('play-button').style.display = 'none';
  document.getElementById('video-iframe').classList.remove('d-none'); 
});