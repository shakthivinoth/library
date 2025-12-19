/* ------------------------------------------------
   LOGIN PAGE VALIDATION
-------------------------------------------------*/

if (document.body.classList.contains("login-page")) {

    function checkLogin() {
        let role = document.getElementById("role").value;
        let user = document.getElementById("user").value;
        let pass = document.getElementById("pass").value;

        const accounts = {
            hod: { username: "hod", password: "hod123" },
            admin: { username: "admin", password: "admin123" },
            ja: { username: "ja", password: "ja123" },
            staff: { username: "staff", password: "staff123" },
            student: { username: "student", password: "student123" }
        };

        if (user === accounts[role].username && pass === accounts[role].password) {
            window.location.href = "index.html";
        } else {
            document.getElementById("message").innerText = "Invalid Username or Password!";
        }
    }

    window.checkLogin = checkLogin;
}


/* ------------------------------------------------
   INDEX PAGE BOOK PREVIEW UPDATE
-------------------------------------------------*/

if (document.body.classList.contains("dashboard-page")) {

    const books = [
        {
            title: "Programming in C",
            author: "Ritchie & Kernighan",
            image: "book1.jpg",
            pages: "204",
            year: "2005",
            rating: "⭐⭐⭐⭐⭐",
            desc: "A complete guide to C language fundamentals with practical examples."
        },
        {
            title: "DSA Made Easy",
            author: "N. Karumanchi",
            image: "book2.jpg",
            pages: "380",
            year: "2015",
            rating: "⭐⭐⭐⭐⭐",
            desc: "Simplifies data structures and algorithms for students."
        },
        {
            title: "Python Crash Course",
            author: "Eric Matthes",
            image: "book3.jpg",
            pages: "600",
            year: "2020",
            rating: "⭐⭐⭐⭐⭐",
            desc: "Fast-paced introduction to Python with hands-on examples."
        },
        {
            title: "Clean Code",
            author: "Robert C. Martin",
            image: "book4.jpg",
            pages: "520",
            year: "2012",
            rating: "⭐⭐⭐⭐⭐",
            desc: "A handbook on writing readable and maintainable code."
        }
    ];

    const coverImg = document.querySelector(".preview .cover");
    const titleBox = document.querySelector(".preview h2");
    const authorBox = document.querySelector(".preview p");
    const pageBox = document.querySelectorAll(".details span")[0];
    const yearBox = document.querySelectorAll(".details span")[1];
    const ratingBox = document.querySelectorAll(".details span")[2];
    const descBox = document.querySelector(".preview .desc");

    const bookCards = document.querySelectorAll(".book-card");

    bookCards.forEach((card, i) => {
        card.addEventListener("click", () => {

            coverImg.src = books[i].image;
            titleBox.textContent = books[i].title;
            authorBox.textContent = books[i].author;
            pageBox.textContent = `${books[i].pages} Pages`;
            yearBox.textContent = books[i].year;
            ratingBox.textContent = books[i].rating;
            descBox.textContent = books[i].desc;

            document.querySelector(".preview").style.transform = "scale(1.05)";
            setTimeout(() => {
                document.querySelector(".preview").style.transform = "scale(1)";
            }, 200);

        });
    });
}
