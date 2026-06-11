function checkTest() {

    let score = 0;

    for (let i = 1; i <= 10; i++) {

        let answer =
            document.querySelector(
                `input[name="q${i}"]:checked`
            );

        if (answer) {
            score += Number(answer.value);
        }

    }

    let percent = score * 10;

    document.getElementById("progressBar").style.width =
        percent + "%";

    let grade = "";

    if (score >= 9) {
        grade = "5 (Отлично)";
    }
    else if (score >= 7) {
        grade = "4 (Хорошо)";
    }
    else if (score >= 5) {
        grade = "3 (Удовлетворительно)";
    }
    else {
        grade = "2 (Нужно повторить материал)";
    }

    document.getElementById("result").innerHTML =
        `
    Ваш результат: ${score} из 10 <br>
    Оценка: ${grade}
    `;

    if (score >= 7) {

        document.getElementById("certificate").style.display =
            "block";

        document.getElementById("certScore").innerHTML =
            `Результат: ${score} из 10`;

    }

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });

}