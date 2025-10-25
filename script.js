let lastScrollY = 0;
let ticking = false;

function updateNavbar() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', function() {
  if (!ticking) {
    window.requestAnimationFrame(function() {
      updateNavbar();
      ticking = false;
    });
    ticking = true;
  }
});

function initGeolocation() {
  var geoStatus = document.getElementById('geo-status');
  var geoOutput = document.getElementById('geo-output');
  if (!geoStatus || !geoOutput) return;

  if (!('geolocation' in navigator)) {
    geoStatus.textContent = 'Geolocation is not supported on this browser.';
    return;
  }
  
  geoStatus.textContent = 'Locating…';
  
  navigator.geolocation.getCurrentPosition(function(pos) {
    var lat = pos.coords.latitude.toFixed(5);
    var lng = pos.coords.longitude.toFixed(5);
    geoStatus.textContent = 'Your approximate location:';
    var link = document.createElement('a');
    link.href = 'https://www.google.com/maps?q=' + lat + ',' + lng;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = `Open in Google Maps (${lat}, ${lng})`;
    geoOutput.innerHTML = '';
    geoOutput.appendChild(link);
  }, function(err) {
    geoStatus.textContent = `Unable to retrieve your location (${err.message}). Please make sure location services are enabled.`;
  });
}




  document.getElementById('consultation-btn').addEventListener('click', function() {
    // Action when the button is clicked, for example:
    alert("Button Clicked! Redirecting to consultation page...");
    window.location.href = "https://your-consultation-page.com"; // Replace with your URL
  });


    // Initialize Bootstrap Carousel manually if required
  var myCarousel = document.querySelector('#carousel1Clients');
  var carousel = new bootstrap.Carousel(myCarousel, {
    interval: 2000,  // Change slides every 2 seconds
    wrap: true       // Loop through the slides
  });

