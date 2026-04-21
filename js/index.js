let favorite = document.getElementById('favorite')
let history = document.getElementById('history')
let home1 = document.getElementById('home1')
let home2 = document.getElementById('home2')

function Home() {
    localStorage.setItem("page", "home")

    home1.classList.remove('d-none')
    home2.classList.remove('d-none')
    history.classList.add('d-none')
    favorite.classList.add('d-none')
}

function Favorite() {
    localStorage.setItem("page", "favorite")

    home1.classList.add('d-none')
    home2.classList.add('d-none')
    history.classList.add('d-none')
    favorite.classList.remove('d-none')
}

function History() {
    localStorage.setItem("page", "history")

    home1.classList.add('d-none')
    home2.classList.add('d-none')
    history.classList.remove('d-none')
    favorite.classList.add('d-none')
}

window.onload = function () {
    let page = localStorage.getItem("page")

    if (page == "favorite") {
        Favorite()
    }
    else if (page == "history") {
        History()
    }
    else {
        Home()
    }
}