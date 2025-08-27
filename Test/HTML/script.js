// Questions Array
const questions = [
    {
        number: 1,
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperloop Text Machine Language", "None of the above"],
        answer: 0
    },
    {
        number: 2,
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["&lt;img&gt;", "&lt;a&gt;", "&lt;link&gt;", "&lt;href&gt;"],
        answer: 1
    },
    {
        number: 3,
        question: "What is the correct format for an HTML comment?",
        options: ["&lt;-- This is a comment --&gt;", "&lt;!-- This is a comment --&gt;", "/* This is a comment */", "{ This is a comment }"],
        answer: 1
    },
    {
        number: 4,
        question: "Which tag is used for creating a line break in HTML?",
        options: ["&lt;br&gt;", "&lt;lb&gt;", "&lt;break&gt;", "&lt;line&gt;"],
        answer: 0
    },
    {
        number: 5,
        question: "Which attribute is used to specify the destination of a hyperlink?",
        options: ["src", "href", "link", "target"],
        answer: 1
    },
    {
        number: 6,
        question: "What is the purpose of the <title> tag in HTML?",
        options: ["To create a title for the webpage visible in the body", "To define the title of a document, shown in the browser's title bar or tab", "To style the page", "To create a clickable button"],
        answer: 1
    },
    {
        number: 7,
        question: "Which of the following is the correct structure of an HTML document?",
        options: ["&lt;html&gt;&lt;head&gt;&lt;body&gt;&lt;/body&gt;&lt;/head&gt;&lt;/html&gt;", "&lt;html&gt;&lt;body&gt;&lt;head&gt;&lt;/head&gt;&lt;/body&gt;&lt;/html&gt;", "&lt;html&gt;&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;&lt;/html&gt;", "&lt;html&gt;&lt;body&gt;&lt;/body&gt;&lt;head&gt;&lt;/head&gt;&lt;/html&gt;"],
        answer: 2
    },
    {
        number: 8,
        question: "Which tag is used to display an image in HTML?",
        options: ["&lt;image&gt;", "&lt;img&gt;", "&lt;src&gt;", "&lt;picture&gt;"],
        answer: 1
    },
    {
        number: 9,
        question: "Which tag is used to create an unordered list in HTML?",
        options: ["&lt;ul&gt;", "&lt;ol&gt;", "&lt;li&gt;", "&lt;list&gt;"],
        answer: 0
    },
    {
        number: 10,
        question: "How can you open a link in a new tab in HTML?",
        options: ["Add target=&quot;_blank&quot;", "Add rel=&quot;tab&quot;", "Add new=&quot;tab&quot;", "Add href=&quot;newtab&quot;"],
        answer: 0
    },
    {
        number: 11,
        question: "Which HTML tag is used to define a table row?",
        options: ["&lt;td&gt;", "&lt;tr&gt;", "&lt;th&gt;", "&lt;table&gt;"],
        answer: 1
    },
    {
        number: 12,
        question: "What does the <thead> tag represent in a table?",
        options: ["Table heading row", "Table data", "Footer row of the table", "Style of the table"],
        answer: 0
    },
    {
        number: 13,
        question: "Which of the following is NOT a semantic HTML tag?",
        options: ["&lt;header&gt;", "&lt;div&gt;", "&lt;article&gt;", "&lt;footer&gt;"],
        answer: 1
    },
    {
        number: 14,
        question: "What is the purpose of the alt attribute in the <img> tag?",
        options: ["To display the size of the image", "To specify the format of the image", "To provide alternative text when the image cannot be displayed", "To define the border of the image"],
        answer: 2
    },
    {
        number: 15,
        question: "What is the default alignment of text in an HTML <p> tag?",
        options: ["Center", "Right", "Justify", "Left"],
        answer: 3
    },
    {
        number: 16,
        question: "How do you add a background color in HTML?",
        options: ["&lt;body bg=&quot;color&quot;&gt;", "&lt;body background=&quot;color&quot;&gt;", "&lt;body style=&quot;background-color:color;&quot;&gt;", "&lt;background color=&quot;color;&quot;&gt;"],
        answer: 2
    },
    {
        number: 17,
        question: "Which attribute is used to set the width of a table?",
        options: ["border", "cellspacing", "width", "height"],
        answer: 2
    },
    {
        number: 18,
        question: "Which tag is used to define a drop-down list?",
        options: ["&lt;select&gt;", "&lt;dropdown&gt;", "&lt;list&gt;", "&lt;option&gt;"],
        answer: 0
    },
    {
        number: 19,
        question: "How do you make text bold in HTML?",
        options: ["&lt;b&gt;", "&lt;strong&gt;", "Both a and b", "&lt;bold&gt;"],
        answer: 2
    },
    {
        number: 20,
        question: "Which tag is used to define a section of navigation links?",
        options: ["&lt;nav&gt;", "&lt;footer&gt;", "&lt;aside&gt;", "&lt;header&gt;"],
        answer: 0
    },
    {
        number: 21,
        question: "Which tag is used to create a text input field in an HTML form?",
        options: ["&lt;input&gt;", "&lt;textarea&gt;", "&lt;form&gt;", "&lt;textfield&gt;"],
        answer: 0
    },
    {
        number: 22,
        question: "How can you embed a video in an HTML document?",
        options: ["&lt;media&gt;", "&lt;video&gt;", "&lt;embed&gt;", "&lt;play&gt;"],
        answer: 1
    },
    {
        number: 23,
        question: "Which attribute is used to define the size of text input fields in a form?",
        options: ["length", "size", "width", "height"],
        answer: 1
    },
    {
        number: 24,
        question: "How do you create a checkbox in HTML?",
        options: ["&lt;input type=&quot;checkbox&quot;&gt;", "&lt;checkbox&gt;", "&lt;input type=&quot;box&quot;&gt;", "&lt;box&gt;"],
        answer: 0
    },
    {
        number: 25,
        question: "What is the purpose of the <iframe> tag?",
        options: ["To embed another HTML page within the current page", "To create a frame layout", "To insert an image", "To create an input field"],
        answer: 0
    }
];

// Populate Questions
const form = document.getElementById("quizForm");
questions.forEach((q, index) => {
    const questionBlock = document.createElement("div");
    questionBlock.classList.add("question");

    const questionText = document.createElement("p");
    questionText.textContent = `${index + 1}. ${q.question}`;
    questionBlock.appendChild(questionText);

    q.options.forEach((option, i) => {
        const label = document.createElement("label");
        label.innerHTML = `<input type="radio" name="q${index}" value="${i}"> ${option}`;
        questionBlock.appendChild(label);
        questionBlock.appendChild(document.createElement("br"));
    });

    form.appendChild(questionBlock);
});

// Handle Submit Button
const submitBtn = document.getElementById("submitBtn");
const resultSection = document.getElementById("resultSection");
const scoreDisplay = document.getElementById("score");

submitBtn.addEventListener("click", () => {
    let score = 0;
    const formData = new FormData(form);

    questions.forEach((q, index) => {
        const userAnswer = formData.get(`q${index}`);
        const correctAnswer = q.answer;

        const questionBlock = form.querySelectorAll(".question")[index];
        if (userAnswer == correctAnswer) {
            score++;
            questionBlock.querySelector("p").classList.add("correct");
        } else {
            questionBlock.querySelector("p").classList.add("wrong");
        }
    });

    const totalScore = score * 1; // Each question is worth 1 points
    scoreDisplay.textContent = `You scored ${totalScore} out of ${questions.length * 1}`;
    resultSection.classList.remove("hidden");
});

// Retry Button
const retryBtn = document.getElementById("retryBtn");
retryBtn.addEventListener("click", () => {
    form.reset();
    resultSection.classList.add("hidden");
    document.querySelectorAll(".question p").forEach(p => {
        p.classList.remove("correct", "wrong");
    });
});
