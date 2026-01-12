const questions = [
    {
        q: "1. Keluarga yang tinggal satu rumah disebut keluarga …",
        a: ["jauh", "besar", "inti", "tetangga"],
        correct: 2
    },
    {
        q: "2. Ayah, ibu, dan anak merupakan contoh dari …",
        a: ["masyarakat", "keluarga inti", "keluarga besar", "tetangga"],
        correct: 1
    },
    {
        q: "3. Pekerjaan ayah atau ibu bertujuan untuk …",
        a: ["bermain", "beristirahat", "mencari nafkah", "berlibur"],
        correct: 2
    },
    {
        q: "4. Contoh pekerjaan yang menghasilkan jasa adalah …",
        a: ["petani", "nelayan", "guru", "pedagang"],
        correct: 2
    },
    {
        q: "5. Tempat tinggal penduduk disebut juga dengan …",
        a: ["sekolah", "lingkungan", "pasar", "sawah"],
        correct: 1
    },
    {
        q: "6. Contoh sikap rukun di lingkungan rumah adalah …",
        a: ["bertengkar", "mengejek", "kerja bakti", "bermain sendiri"],
        correct: 2
    },
    {
        q: "7. Pasar adalah tempat untuk …",
        a: ["belajar", "berjualan dan membeli barang", "beribadah", "berolahraga"],
        correct: 1
    },
    {
        q: "8. Orang yang menjual barang di pasar disebut …",
        a: ["pembeli", "petani", "pedagang", "buruh"],
        correct: 2
    },
    {
        q: "9. Contoh alat transportasi darat adalah …",
        a: ["kapal", "pesawat", "sepeda", "perahu"],
        correct: 2
    },
    {
        q: "10. Sikap yang harus kita lakukan kepada orang tua adalah …",
        a: ["membantah", "menghormati", "melawan", "mengabaikan"],
        correct: 1
    }
];

let index = 0;
let score = 0;
let timeLeft = 15;
let timer;

function updateScore() {
    document.getElementById("scoreNow").innerText = "Skor: " + score;
}

function startTimer() {
    timeLeft = 15;
    document.getElementById("timer").innerText = "Waktu: " + timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = "Waktu: " + timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            index++;
            if (index < questions.length) {
                loadQuestion();
            } else {
                showScore();
            }
        }
    }, 1000);
}

function loadQuestion() {
    clearInterval(timer);
    startTimer();

    document.getElementById("question").innerText = questions[index].q;
    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    questions[index].a.forEach((answer, i) => {
        const btn = document.createElement("button");
        btn.innerText = answer;
        btn.onclick = () => checkAnswer(i);
        answersDiv.appendChild(btn);
    });
}

function checkAnswer(i) {
    clearInterval(timer);

    if (i === questions[index].correct) {
        document.getElementById("benar").play();
        score += 10;
    } else {
        document.getElementById("salah").play();
    }

    updateScore();

    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    document.getElementById("timer").innerText = "";
    document.getElementById("question").innerText = "🎉 Game Selesai 🎉";
    document.getElementById("answers").innerHTML = "";
    document.getElementById("score").innerText =
        "Skor Akhir Kamu: " + score;
}

updateScore();
loadQuestion();
