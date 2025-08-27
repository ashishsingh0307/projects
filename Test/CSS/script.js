// Questions Array
const questions = [
    {
        number: 1,
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Cascading System Styles"],
        answer: 0
    },
    {
        number: 2,
        question: "Which HTML tag is used to include an external CSS file?",
        options: ["&lt;css&gt;", "&lt;link&gt;", "&lt;style&gt;", "&lt;stylesheet&gt;"],
        answer: 1
    },
    {
        number: 3,
        question: "How do you add an inline CSS style to an element?",
        options: ["Using the class attribute", "Using the id attribute", "Using the style attribute", "Using the link tag"],
        answer: 2
    },
    {
        number: 4,
        question: "What is the correct syntax for selecting a class in CSS?",
        options: [".classname", "classname", "#classname", "*classname"],
        answer: 0
    },
    {
        number: 5,
        question: "What is the correct syntax for selecting an ID in CSS?",
        options: [".idname", "idname", "#idname", "*idname"],
        answer: 2
    },
    {
        number: 6,
        question: "Where in the HTML document should you place the <style> tag for internal CSS?",
        options: ["In the &lt;head&gt; section", "At the top of the &lt;body&gt;", "At the bottom of the &lt;body&gt;", "Anywhere in the document"],
        answer: 0
    },
    {
        number: 7,
        question: "Which property is used to change the text color of an element in CSS?",
        options: ["font-color", "text-color", "color", "foreground"],
        answer: 2
    },
    {
        number: 8,
        question: "How do you set the background color of a webpage in CSS?",
        options: ["background-color", "bgcolor", "background", "color"],
        answer: 0
    },
    {
        number: 9,
        question: "What is the default position of elements in CSS?",
        options: ["Fixed", "Absolute", "Relative", "Static"],
        answer: 3
    },
    {
        number: 10,
        question: "Which property is used to set the font size in CSS?",
        options: ["text-size", "font-weight", "font-size", "size"],
        answer: 2
    },
    {
        number: 11,
        question: "What is the correct way to apply a CSS rule to multiple elements?",
        options: ["Separate them with a semicolon", "Separate them with a comma", "Separate them with a space", "Write separate rules for each element"],
        answer: 1
    },
    {
        number: 12,
        question: "Which of the following is NOT a valid CSS unit?",
        options: ["px", "em", "cm", "pt"],
        answer: 2
    },
    {
        number: 13,
        question: "What does the z-index property in CSS control?",
        options: ["The stacking order of elements", "The zoom level of elements", "The opacity of elements", "The rotation of elements"],
        answer: 0
    },
    {
        number: 14,
        question: "How do you make a list display horizontally in CSS?",
        options: ["list-style: horizontal;", "display: inline;", "float: left;", "list-direction: horizontal;"],
        answer: 1
    },
    {
        number: 15,
        question: "Which property controls the spacing between elements inside the border?",
        options: ["margin", "padding", "border-spacing", "gap"],
        answer: 1
    },
    {
        number: 16,
        question: "Which property is used to make the text bold in CSS?",
        options: ["font-weight", "text-bold", "font-style", "text-style"],
        answer: 0
    },
    {
        number: 17,
        question: "How do you make an element take up the full width of its parent container?",
        options: ["width: auto;", "width: 100%;", "width: inherit;", "max-width: 100%;"],
        answer: 1
    },
    {
        number: 18,
        question: "Which of the following is part of the CSS Box Model?",
        options: ["Margin, Border, Padding, Content", "Margin, Padding, Content, Background", "Border, Content, Font, Padding", "Content, Font, Padding, Background"],
        answer: 0
    },
    {
        number: 19,
        question: "What does the overflow property do?",
        options: ["Sets the spacing around elements", "Defines how content is displayed when it overflows an element's box", "Resizes the parent container", "Adjusts text wrapping"],
        answer: 1
    },
    {
        number: 20,
        question: "Which pseudo-class is used to style an element when the mouse hovers over it?",
        options: [":mouse", ":focus", ":hover", ":active"],
        answer: 2
    },
    {
        number: 21,
        question: "Which property is used to create space between grid items?",
        options: ["gap", "spacing", "grid-space", "margin"],
        answer: 0
    },
    {
        number: 22,
        question: "Which CSS property is used to create rounded corners?",
        options: ["border-width", "border-radius", "corner-radius", "round-corner"],
        answer: 1
    },
    {
        number: 23,
        question: "What is the difference between absolute and fixed positioning?",
        options: ["absolute positions relative to the viewport, fixed positions relative to the parent element", "absolute positions relative to the parent element, fixed positions relative to the viewport", "Both are the same", "absolute is for inline elements, fixed is for block elements"],
        answer: 1
    },
    {
        number: 24,
        question: "How do you center a block element horizontally using CSS?",
        options: ["text-align: center;", "margin: auto;", "display: center;", "float: center;"],
        answer: 1
    },
    {
        number: 25,
        question: "What does the flex property in CSS do?",
        options: ["It adjusts an element's transparency", "It defines the alignment of child elements within a container", "It specifies how much space an item should take up in a flex container", "It controls text wrapping"],
        answer: 2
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
