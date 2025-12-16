let slides = document.querySelectorAll(".slide");
let priceBox = document.getElementById("price");
let index = 0;

function showSlide() {
  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");
  // تأكد أنك تستخدم data-info للوصف و data-price للسعر في HTML
  priceBox.textContent = slides[index].dataset.price;
  
  // تحديث محتوى .info
  document.querySelector('.info').innerHTML = slides[index].dataset.info;

  index = (index + 1) % slides.length;
}

// ابدأ العرض وتكراره
showSlide();
setInterval(showSlide, 7000); // تغيير كل 7 ثواني


// -----------------------------------------------------------------
// وظيفة ملء الشاشة
// -----------------------------------------------------------------
function toggleFullscreen() {
    // تحديد العنصر الذي نريد وضعه في وضع ملء الشاشة
    const element = document.documentElement; // يمثل العنصر <html>

    // التحقق مما إذا كان هناك عنصر بالفعل في وضع ملء الشاشة
    if (document.fullscreenElement) {
        // إذا كان هناك، اخرج من وضع ملء الشاشة
        document.exitFullscreen();
    } else {
        // إذا لم يكن هناك، اطلب الدخول في وضع ملء الشاشة
        // نستخدم البادئات (Prefixes) لضمان التوافق
        if (element.requestFullscreen) {
            element.requestFullscreen();
        } else if (element.mozRequestFullScreen) { // Firefox
            element.mozRequestFullScreen();
        } else if (element.webkitRequestFullscreen) { // Chrome, Safari, Edge
            element.webkitRequestFullscreen();
        } else if (element.msRequestFullscreen) { // IE/Edge
            element.msRequestFullscreen();
        }
    }
}