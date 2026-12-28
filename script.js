function showPage(number) {

    var pages = document.getElementsByClassName("page");

    for (var i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }

    pages[number].style.display = "block";

}