document.querySelectorAll(".menubar li").forEach((item) => {
    item.addEventListener("mousemove", (event) => {
        const box = item.getBoundingClientRect();
        const mouseX = event.clientX - box.left;
        const offset = (mouseX / box.width - 0.5) * 10;

        item.style.setProperty("--pull", `${offset}px`);
    });

    item.addEventListener("mouseleave", () => {
        item.style.setProperty("--pull", "0px");
    });
});

function darkmode(){
    document.getElementById("body").style.backgroundColor = "rgb(1, 1, 83)"
}