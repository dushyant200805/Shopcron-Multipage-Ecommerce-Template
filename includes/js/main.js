
$(document).ready(function () {
  $(window).scrollTop(0);
  var tempcust = true;
  /* Preloader */
  setTimeout(function () {
    $('.preloader').hide();
  }, 1800);
});

// offcanvas menu close
$('.nav-link').not('.dropdown-link').on("click", function () {
  $('.close').click();
});

// dark & light mode
const themeToggle = document.getElementById("themeToggle");

let isDark = localStorage.getItem("dark") === "true";

setTheme(isDark);
themeToggle.checked = isDark;

// Toggle theme on change
themeToggle.addEventListener("change", () => {
  isDark = themeToggle.checked;
  setTheme(isDark);
  localStorage.setItem("dark", isDark);
});

function setTheme(isDark) {
  if (isDark) {
    document.documentElement.setAttribute("data-shopcron-theme", "dark");
  } else {
    document.documentElement.setAttribute("data-shopcron-theme", "light");
  }
}



if ($('#testimonial-slider').length > 0) {
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('#testimonial-slider', {
      type: 'loop',
      perPage: 3,
      perMove: 1,          // move 1 slide at a time
      autoplay: true,
      interval: 3000,       // not too fast
      speed: 700,        // smooth transition
      easing: 'ease-in-out',
      arrows: false,
      pagination: false,
      pauseOnHover: true,
      gap: 20,
      breakpoints: {
        1200: {
          perPage: 3,
        },
        1024: {
          perPage: 2,          // tablets
        },
        768: {
          perPage: 1,          // mobile
        }
      }
    }).mount();
  });
}
// location slider
if ($('#location-slider').length > 0) {
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('#location-slider', {
      type: 'loop',
      perPage: 3,
      perMove: 1,
      autoplay: true,
      interval: 3000,
      speed: 700,
      easing: 'ease-in-out',
      arrows: false,
      pagination: false,
      pauseOnHover: true,
      gap: 20,
      breakpoints: {
        1200: {
          perPage: 3,
        },
        1024: {
          perPage: 2,
        },
        768: {
          perPage: 1,
        }
      }
    }).mount();
  });
}

// Owner slider
if ($('#owner-slider').length > 0) {
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('#owner-slider', {
      type: 'loop',
      perPage: 2,
      perMove: 1,
      autoplay: true,
      interval: 3000,
      speed: 700,
      easing: 'ease-in-out',
      arrows: false,
      pagination: false,
      pauseOnHover: true,
      gap: 20,
      breakpoints: {
        1200: {
          perPage: 2,
        },
        1024: {
          perPage: 1,
        },
        768: {
          perPage: 1,
        }
      }
    }).mount();
  });
}

// products slider
if ($('#product-slider').length > 0) {
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('#product-slider', {
      type: 'loop',
      perPage: 5,
      perMove: 1,
      autoplay: true,
      interval: 3000,
      speed: 700,
      gap: 17,
      easing: 'ease-in-out',
      arrows: false,
      pagination: false,
      pauseOnHover: true,
      breakpoints: {
        1200: {
          perPage: 4,
        },
        1150: {
          perPage: 3,
        },
        768: {
          perPage: 2,
        },
        567: {
          perPage: 1,
        }
      }
    }).mount();
  });
}

// recomd product slider
if ($('#product2-slider').length > 0) {
  document.addEventListener('DOMContentLoaded', function () {
    new Splide('#product2-slider', {
      type: 'loop',
      perPage: 5,
      perMove: 1,
      autoplay: true,
      interval: 3000,
      speed: 700,
      gap: 17,
      easing: 'ease-in-out',
      arrows: false,
      pagination: false,
      pauseOnHover: true,
      breakpoints: {
        1200: {
          perPage: 5,
        },
        1150: {
          perPage: 3,
        },
        768: {
          perPage: 2,
        },
        567: {
          perPage: 1,
        }
      }
    }).mount();
  });
}

$(function () {
  $('.star-rating').each(function () {
    let $c = $(this), r = parseFloat($c.data('rating'));
    for (let i = 1; i <= 5; i++) $c.append('<span class="star">&#9733;</span>');
    $c.find('.star').each(function (i) {
      if (i + 1 <= r) $(this).addClass('filled');
      else if (i < r) $(this).addClass('half');
    });
  });
});



//   back to top
var btn = $('#backtotop');
$(window).scroll(function () {
  if ($(window).scrollTop() > 300) {
    btn.addClass('show');
  } else {
    btn.removeClass('show');
  }
});
btn.on('click', function scrollToTop(e) {
  window.scrollTo(0, 0);
});

// current year
$(document).ready(function () {
  var year = new Date().getFullYear();
  $('.currentyear').text(year);
});


// newsletter Form validate  
$("#contactform").validate({
  rules: {
    fname: { required: true },
    lname: { required: true },
    cPhone: {
      required: true,
      digits: true,
      minlength: 10,
      maxlength: 10
    },
    email: { required: true },
    message: { required: true }
  },
  messages: {
    cPhone: {
      required: "Please Enter Your phone",
      digits: "Only digits are allowed",
      minlength: "Phone must be exactly 10 digits",
      maxlength: "Phone must be exactly 10 digits"
    },
    fname: { required: "Please Enter Your First Name" },
    lname: { required: "Please Enter Your last Name" },
    email: { required: "Please Enter Your Email" },
    message: { required: "Please Enter Your Message" }
  },
  errorElement: 'div'
});


// login form
$("#Loginform").validate({
  rules: {
    lemail: { required: true },
    lpassword: { required: true }
  },
  messages: {
    lemail: { required: "Please Enter Your Email" },
    lpassword: { required: "Please Enter Your Password" },
  },
  errorElement: 'div'
});

// create account
$("#createform").validate({
  rules: {
    Cfname: { required: true },
    Clname: { required: true },
    Cemail: { required: true },
    Cpassword: { required: true }
  },
  messages: {
    Cfname: { required: "Please Enter Your First Name" },
    Clname: { required: "Please Enter Your last Name" },
    Cemail: { required: "Please Enter Your Email" },
    Cpassword: { required: "Please Enter Your Password" },
  },
  errorElement: 'div'
});

// Forgot  account
$("#forgotform").validate({
  rules: {
    femail: { required: true },
  },
  messages: {
    femail: { required: "Please Enter Your Email" },
  },
  errorElement: 'div'
});

$("#newsletter").validate({
  rules: {
    n_email: { required: true },
  },
  messages: {
    n_email: { required: "Please Enter Your Email" },
  },
  errorElement: 'div'
});

// Delivery Form validate  
$("#deliveryform").validate({
  rules: {
    Dfname: { required: true },
    Dlname: { required: true },
    Dcode: { required: true },
    message: { required: true },
    Dcity: { required: true },
    Daddreass: { required: true },
  },
  messages: {
    fname: { required: "Please Enter Your First Name" },
    lname: { required: "Please Enter Your last Name" },
    Dcity: { required: "Please Enter Your City" },
    Dcode: { required: "Enter a ZIP / postal code" },
    Daddreass: { required: "Please Enter Your Address" },
  },
  errorElement: 'div'
});

// Payment Form validate  
$("#payform").validate({
  rules: {
    Pcnumber: { required: true },
    Pdate: { required: true },
    Pscode: { required: true },
    Pcname: { required: true },
  },
  messages: {
    Pcnumber: { required: "Enter A Card Number" },
    Pdate: { required: "Enter A Valid Expiration Date" },
    Pscode: { required: "Enter The CVV Or Security Code On Your Card" },
    Pcname: { required: "Enter Your Card Name Exactly As It’s Written On Your Card" },

  },
  errorElement: 'div'
});



var header = $('header');
$(window).scroll(function () {
  if ($(window).scrollTop() > 100) {
    header.addClass('fix');
  } else {
    header.removeClass('fix');
  }
});

// ui pluge-in
// AOS.init();


// Search modal

if ($('#searchModal').length > 0) {
  const searchModal = document.getElementById('searchModal');
  const searchInput = searchModal.querySelector('.search-input');

  searchModal.addEventListener('hidden.bs.modal', () => {
    searchInput.value = '';
  });
}

if ($('#videoModal').length > 0) {
  // video play
  const videoModal = document.getElementById('videoModal');
  const video = document.getElementById('videoPlayer');

  videoModal.addEventListener('hidden.bs.modal', function () {
    video.pause();
    video.currentTime = 0;
  });

}

// collection filter
function handleProductFilters() {
  const isDesktop = window.innerWidth >= 992; // lg breakpoint
  const collapses = document.querySelectorAll('#product-filter .accordion-collapse');

  collapses.forEach(el => {
    if (isDesktop) {
      // show all
      el.classList.add('show');

      // disable accordion behaviour
      el.removeAttribute('data-bs-parent');
    } else {
      // hide all (optional – Bootstrap will manage)
      el.classList.remove('show');

      // enable accordion behaviour again
      el.setAttribute('data-bs-parent', '#product-filter');
    }
  });
}

window.addEventListener('load', handleProductFilters);
window.addEventListener('resize', handleProductFilters);


// email success/fail message
window.onload = function () {
  var successMessage = localStorage.getItem("successMessage");
  var errorMessage = localStorage.getItem("emailfailed");

  if (successMessage) {
    // Display the success message in a Bootstrap alert
    var alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show position-absolute top-0 start-50 translate-middle-x alertmsg z-3';
    alertDiv.role = 'alert';
    alertDiv.innerHTML = successMessage +
      '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';
    document.body.prepend(alertDiv);

    // Remove the success message from localStorage after displaying it
    localStorage.removeItem("successMessage");
  }
  else if (errorMessage) {
    // Display the success message in a Bootstrap alert
    var alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show position-absolute top-0 start-50 translate-middle-x alertmsg z-3';
    alertDiv.role = 'alert';
    alertDiv.innerHTML = errorMessage +
      '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';
    document.body.prepend(alertDiv);

    // Remove the success message from localStorage after displaying it
    localStorage.removeItem("emailfailed");
  }
};


// product detail
if ($('.main-slider').length > 0) {


  const $zoomBox = $('.zoom-box');
  const $zoomedImage = $('#zoomed-image');

  // Main slider
  const mainSwiper = new Swiper('.main-slider', {
    slidesPerView: 1,
    navigation: {
      nextEl: '.main-slider .swiper-button-next',
      prevEl: '.main-slider .swiper-button-prev',
    },
    spaceBetween: 10
  });

  // Thumbnail slider
  const thumbSwiper = new Swiper('.thumbnail-swiper', {
    slidesPerView: 4,
    spaceBetween: 10,
    navigation: {
      nextEl: '.thumbnail-swiper .swiper-button-next',
      prevEl: '.thumbnail-swiper .swiper-button-prev',
    },
    arrows: false,
    watchSlidesProgress: true,
    watchSlidesVisibility: true,
    slideToClickedSlide: true
  });

  // Click on thumbnail changes main image
  thumbSwiper.on('click', function (swiper) {
    if (swiper.clickedIndex !== undefined) mainSwiper.slideTo(swiper.clickedIndex);
  });

  // Update zoom and thumbnail active state
  mainSwiper.on('slideChange', function () {
    const src = $(mainSwiper.slides[mainSwiper.activeIndex]).find('img').attr('src');
    $zoomedImage.attr('src', src);

    $('.thumbnail-swiper .swiper-slide').removeClass('swiper-slide-thumb-active');
    $(thumbSwiper.slides[mainSwiper.activeIndex]).addClass('swiper-slide-thumb-active');

    // Ensure active thumbnail is visible in viewport
    thumbSwiper.slideTo(mainSwiper.activeIndex - 1);
  });

  // Zoom logic
  $('.main-slider').on({
    mouseenter: function () { $zoomBox.show(); },
    mouseleave: function () { $zoomBox.hide(); },
    mousemove: function (e) {
      const $activeImg = $(mainSwiper.slides[mainSwiper.activeIndex]).find('img');
      const offset = $activeImg.offset();
      const x = e.pageX - offset.left;
      const y = e.pageY - offset.top;

      const zoomRatioX = $activeImg[0].naturalWidth / $activeImg.width();
      const zoomRatioY = $activeImg[0].naturalHeight / $activeImg.height();

      let offsetX = x * zoomRatioX - $zoomBox.width() / 2;
      let offsetY = y * zoomRatioY - $zoomBox.height() / 2;

      offsetX = Math.max(0, Math.min(offsetX, $activeImg[0].naturalWidth - $zoomBox.width()));
      offsetY = Math.max(0, Math.min(offsetY, $activeImg[0].naturalHeight - $zoomBox.height()));

      $zoomedImage.css({ left: `-${offsetX}px`, top: `-${offsetY}px` });
    }
  });

  // Set first thumbnail active
  $(thumbSwiper.slides[0]).addClass('swiper-slide-thumb-active');
}


// QUANTITY
function changeQty(button, amount) {

  let box = button.closest('.quantity-box');
  let qty = box.querySelector('.quantity');

  let current = parseInt(qty.textContent);
  current += amount;

  if (current < 1) current = 1;

  qty.textContent = current;
}





// checkout page card delete
$('.delete-btn').click(function () {
  $(this).closest('.order-summary-container').remove();
});
// mega menu
$('.header_menu_toggle').on('click', function () {
  $('.header_menu_item').toggleClass('d-none d-flex');
});

// Bottom Navigation
$(document).ready(function () {
  $(".bottom-nav-item").on("click", function () {
    $(".bottom-nav-item").removeClass("active");
    $(this).addClass("active");
  });
});


// payment message animation
function runConfetti() {
  const confettiContainer = document.querySelector(".confetti-container");

  if (!confettiContainer) return;

  // clear previous confetti
  confettiContainer.innerHTML = "";

  const colors = ["#ff3d00", "#ffea00", "#00e5ff", "#00c853", "#ff4081"];

  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";

    confettiContainer.appendChild(confetti);

    setTimeout(function () {
      confetti.remove();
    }, 3000);
  }
}

// checkout page form
$(document).ready(function () {

  let currentStep = 0;
  let steps = $(".form-step");

  function showStep(index) {
    steps.removeClass("active");
    steps.eq(index).addClass("active");

    $(".step").removeClass("active");
    $(".step").eq(index).addClass("active");
  }

  /* STEP 1 → DELIVERY FORM SUBMIT */
  $("#deliveryform").on("submit", function (e) {
    e.preventDefault(); // stop reload

    if ($(this).valid()) {
      if (currentStep < steps.length - 1) {
        currentStep++;
        showStep(currentStep);
      }
    }
  });

  /* STEP 2 → CONTINUE BUTTON */
  $(".form-step .next").click(function (e) {
    e.preventDefault();

    if (currentStep < steps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });

  /* BACK BUTTON */
  $(".prev").click(function (e) {
    e.preventDefault();

    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });

  /* PAYMENT FORM SUBMIT */
  $("#payform").on("submit", function (e) {
    e.preventDefault();

    if ($(this).valid()) {
      currentStep++;
      showStep(currentStep);
      runConfetti();
    }
  });

  /* CASH ON DELIVERY */
  $("#cashOrder").click(function (e) {
    e.preventDefault();

    currentStep++;
    showStep(currentStep);
    runConfetti();
  });

});



var $dropdown = $('.mobile-menu-box');
var $body = $('body');

$('.mobile-page-menu').on('click', function () {
  $dropdown.toggleClass('active');
  $body.toggleClass('no-scroll');
});

function checkScreen() {
  if ($(window).width() > 991) {
    $('.mobile-menu-box').removeClass('active');
    $('body').removeClass('no-scroll');
  }
}

// Run on load
checkScreen();

// Run on resize
$(window).on('resize', function () {
  checkScreen();
});