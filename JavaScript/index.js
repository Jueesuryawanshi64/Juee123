gsap.from("nav", {
    duration: 1,
    y: -60
});
document.querySelectorAll("nav a").forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        let target = document.querySelector(
            link.getAttribute("href")
        );

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});