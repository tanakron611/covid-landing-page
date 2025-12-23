document.addEventListener("DOMContentLoaded", function () {

    // ตั้งค่า Options สำหรับ IntersectionObserver
    const counterObserverOptions = {
        root: null, // ใช้ viewport เป็นกรอบอ้างอิง
        rootMargin: "0px",
        threshold: 0.1 // เริ่มทำงานเมื่อ element ปรากฏขึ้นมา 10%
    }
    const counterElements = document.querySelectorAll('.counter-box h2');

    // สร้าง Observer เพื่อคอยดูว่า element ปรากฏบนหน้าจอหรือไม่
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // ถ้า element ปรากฏบนหน้าจอ (isIntersecting เป็น true)
            if (entry.isIntersecting) {
                const counterElement = entry.target;
                const targetNumber = 492667; // ตัวเลขเป้าหมายที่ต้องการให้นับไปถึง
                const duration = 2000; // ระยะเวลาอนิเมชั่น 2 วินาที
                const startTime = performance.now(); // เก็บเวลาเริ่มต้น

                // ฟังก์ชันสำหรับอัปเดตตัวเลขในแต่ละเฟรม
                const updateCounter = (currentTime) => {
                    const elapsed = currentTime - startTime; // เวลาที่ผ่านไปแล้ว
                    console.log("elapsed:", elapsed);
                    const progress = Math.min(elapsed / duration, 1); // คำนวณความคืบหน้า (0 ถึง 1)
                    console.log("progress:", progress);
                    // คำนวณตัวเลข ณ ปัจจุบันตามความคืบหน้า
                    counterElement.innerHTML = Math.floor(progress * targetNumber);

                    // ถ้ายังไม่ครบ 100% ให้เรียก updateCounter ในเฟรมถัดไป
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                };

                // เริ่มต้นอนิเมชั่น
                requestAnimationFrame(updateCounter);
                // เลิกสังเกต element นี้เมื่อเริ่มทำงานแล้ว (เพื่อให้ทำแค่ครั้งเดียว)
                observer.unobserve(counterElement);
            }
        })
    }, counterObserverOptions)

    // สั่งให้ Observer เริ่มจับตาดูทุก element ที่เลือกไว้
    counterElements.forEach(couterElement => {
        counterObserver.observe(couterElement);
    })


});


// Scroll to Top Button
let caleSrollValue = () => {
    const scrollTopButton = document.querySelector('.scroll-top-button');
    const scrollTopProgress = document.querySelector('.scroll-top-value');


    let pos = document.documentElement.scrollTop || document.body.scrollTop;
    let calcHeight = document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
    let scrollValue = Math.round((pos * 100) / calcHeight);

    if (pos > 100) {
        scrollTopButton.style.display = "grid";
    } else {
        scrollTopButton.style.display = "none";
    }
    scrollTopButton.addEventListener('click', () => {
        document.documentElement.scrollTop = 0;
    })
    scrollTopButton.style.background =
        `conic-gradient(#03cc65 ${scrollValue}%, #d7d7d7 ${scrollValue}%)`;
}
window.addEventListener('scroll',()=>{
    activateMenuAtCurrentSection();
    caleSrollValue();
}) 
window.onload = caleSrollValue;


// active navbar links on scroll 
const sections = document.querySelectorAll('section');
const menuLinks = document.querySelectorAll('#menu li a');
function activateMenuAtCurrentSection(){
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if(top >= offset && top < offset + height){
            menuLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector(`#menu li a[href*='${id}']`).classList.add('active');
            })
        }
    })
}