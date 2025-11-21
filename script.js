    
        function toggleMenu(){
            let nav = document.querySelector(".nav-links");
            nav.style.display = nav.style.display === "flex" ? "none" : "flex";
        }
    


    const sections = document.querySelectorAll("section, #blog, #contact");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(sec => {
            const top = window.scrollY;
            const offset = sec.offsetTop - 200; 
            const height = sec.clientHeight;

            if (top >= offset && top < offset + height) {
                current = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

