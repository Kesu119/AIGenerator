// scriptjs


  // Wait for DOM to load
  document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const images = document.querySelectorAll(".ai-pic");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Remove 'active' class from all buttons
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        // Add 'active' to the clicked button
        btn.classList.add("active");

        const filterValue = btn.getAttribute("data-filter");

        images.forEach((img) => {
          if (filterValue === "all" || img.classList.contains(filterValue)) {
            img.style.display = "block";
          } else {
            img.style.display = "none";
          }
        });
      });
    });
  });




  const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let currentSectionId = [...sections]
    .reverse()
    .find(section => window.scrollY + 80 >= section.offsetTop)
    ?.id;

  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
  });
});

//GSAP ANIMATION.....

//s1 hero section

// Create the timeline
const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

// Animate "Create Stunning" from left
tl.from(".left-text", { x: -100, opacity: 0, duration: 1 })

// Animate "Images in Seconds" from right (FIXED here)
.from(".right-text", { x: 100, opacity: 0, duration: 1 }, "-=0.5")

// Animate "AI-Generated" with a bounce scale-in
.from(".fade-in-text", { scale: 0.8, opacity: 0, duration: 1, ease: "back.out(1.7)" }, "-=0.5");

 gsap.from(".section",{
         y:20,
        duration:2,
    })

    gsap.from(".sec1-btn",{
      x:-200,
      duration:1,
    })

    gsap.from(".sec1-btn2",{
       x:300,
      duration:1,
    })

    gsap.from("#icon1",{
     transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#icon1",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#icon2",{
     transform:"translateY(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#icon2",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#icon3",{
     transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#icon3",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#digit-info",{
      transform:"translateY(20%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#digit-info",
      start: "top 70%",
      end:"top -30%",
     }
    })

// s2 feature section
    gsap.from(".feature-title",{
      transform:"translateY(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#feature-1",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#feature-1",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#feature-1",
      start: "top 80%",
      end:"top -30%",
     }
    })

     gsap.from("#feature-2",{
      transform:"translateY(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#feature-2",
      start: "top 80%",
      end:"top -30%",
     }
    })

     gsap.from("#feature-3",{
      transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#feature-3",
      start: "top 80%",
      end:"top -30%",
     }
    })

    //s3 about section
     gsap.from("#about-left",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#about-left",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#about-list-1",{
      transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#about-list-1",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#about-list-2",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#about-list-2",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#about-left-1",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#about-left-1",
      start: "top 80%",
      end:"top -30%",
     }
    })

     gsap.from("#about-left-2",{
      transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#about-left-2",
      start: "top 80%",
      end:"top -30%",
     }
    })

     gsap.from("#about-last",{
      transform:"translateY(20%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#about-last",
      start: "top 80%",
      end:"top -30%",
     }
    })

   //s4 Gallery section
    gsap.from("#gallery-title",{
      transform:"translateY(-50%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#gallery-title",
      start: "top 60%",
      end:"top -30%",
       end:"top -30%",
     }
    })

    gsap.from("#photo-1",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#photo-1",
      start: "top 80%",
       end:"top -30%",
     }
    })

    gsap.from("#photo-3",{
      transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#photo-3",
      start: "top 80%",
       end:"top -30%",
     }
    })

     gsap.from("#photo-2",{
      transform:"translateY(20%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#photo-2",
      start: "top 80%",
       end:"top -30%",
     }
    })

    //s5 Review section

     gsap.from("#review-title",{
      transform:"translateY(-20%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#review-title",
      start: "top 60%",
       end:"top -30%",
     }
    })

     gsap.from("#review-1",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#review-1",
      start: "top 80%",
       end:"top -30%",
     }
    })  
    
    gsap.from("#review-3",{
    transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#review-3",
      start: "top 80%",
       end:"top -30%",
     }
    })  

     gsap.from("#review-2",{
    transform:"translateY(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#review-2",
      start: "top 80%",
       end:"top -30%",
     }
    })  
    
     gsap.from("#review-digit-info",{
    transform:"translateY(-20%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#review-digit-info",
      start: "top 80%",
       end:"top -30%",
     }
    })  

    //s6 Price section

    gsap.from("#price-title",{
      transform:"translateY(30%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#price-title",
      start: "top 60%",
       end:"top -30%",
     }
    })

     gsap.from(".price-1",{
      transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: ".price-1",
      start: "top 80%",
       end:"top -30%",
     }
    })

     gsap.from(".price-3",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: ".price-3",
      start: "top 80%",
       end:"top -30%",
     }
    })

    //faqs section
     gsap.from("#faq-title",{
      transform:"translateY(-30%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#faq-title",
      start: "top 60%",
       end:"top -30%",
     }
    })

   gsap.from("#accordionExample",{
      transform:"translateY(30%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#accordionExample",
      start: "top 60%",
       end:"top -30%",
     }
    })
    
    gsap.from("#que-box",{
      transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#que-box",
      start: "top 80%",
       end:"top -30%",
     }
    })

   //blog section
    gsap.from("#blog-title",{
      transform:"translateY(30%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#blog-title",
      start: "top 60%",
      end:"top -30%",
     }
    })

    gsap.from("#blog-1",{
      transform:"translateX(-10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#blog-1",
      start: "top 80%",
      end:"top -30%",
     }
    })
   
     gsap.from("#blog-3",{
      transform:"translateX(10%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#blog-3",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#blog-2",{
      transform:"translateY(-20%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#blog-2",
      start: "top 80%",
      end:"top -30%",
     }
    })

    gsap.from("#blog-last-box",{
      transform:"translateY(20%)",
      duration:1,
      opacity:0,
     scrollTrigger:{
      trigger: "#blog-last-box",
      start: "top 80%",
      end:"top -30%",
     }
    })

