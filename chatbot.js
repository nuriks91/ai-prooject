function askAI() {

    let text =
        document
            .getElementById("userInput")
            .value
            .toLowerCase();

    let answer = "";

    if (text.includes("что такое ии")) {

        answer =
            "ИИ — это технология, которая позволяет компьютерам обучаться и принимать решения.";

    }

    else if (text.includes("chatgpt")) {

        answer =
            "ChatGPT — нейросеть от OpenAI для генерации текста и программного кода.";

    }

    else if (text.includes("python")) {

        answer =
            "Python является одним из самых популярных языков для разработки ИИ.";

    }

    else if (text.includes("нейросеть")) {

        answer =
            "Нейросеть — математическая модель, вдохновлённая работой человеческого мозга.";

    }

    else if (text.includes("github copilot")) {

        answer =
            "GitHub Copilot помогает программистам писать код быстрее с помощью ИИ.";

    }

    else {

        answer =
            "Попробуйте спросить про ИИ, ChatGPT, Python, нейросети или GitHub Copilot.";

    }

    document.getElementById("answer").innerHTML = answer;

}