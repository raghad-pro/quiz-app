let question = document.querySelector(".question");
let spanCount = document.querySelector(".count span");
let spans = document.querySelector(".spans");
let answers = document.querySelector(".answers");
let button = document.querySelector("button");
let end = document.querySelector(".end");
let result = document.querySelector(".results span");
let countdownElement = document.querySelector(".timer");

let currentIndex = 0;
let rightAnswer = 0;
let countdownInterval;

function getQuestions() {
  let myReq = new XMLHttpRequest();
  myReq.onreadystatechange = function () {
    if (this.status === 200 && this.readyState === 4) {
      let questionObject = JSON.parse(this.responseText);

      let qCount = questionObject.length;
      createSpans(qCount);
      addQuestionData(questionObject[currentIndex], qCount);
      countdown(5, qCount);
      button.onclick = () => {
        let theRightAnswer = questionObject[currentIndex].right_answer;
        currentIndex++;
        checkAnswer(theRightAnswer, qCount);
        question.textContent = "";
        answers.textContent = "";
        addQuestionData(questionObject[currentIndex], qCount);

        handleBullets();
        clearInterval(countdownInterval);
        countdown(5, qCount);
        showResults(qCount);
      };
    }
  };
  myReq.open("GET", "quiz.json");
  myReq.send();
}
getQuestions();

function createSpans(num) {
  spanCount.innerHTML = num;
  for (let i = 0; i < num; ++i) {
    let span = document.createElement("span");
    if (i === 0) span.classList.add("on");
    spans.appendChild(span);
  }
}

function addQuestionData(obj, count) {
  if (currentIndex < count) {
    let h2 = document.createElement("h2");
    h2.textContent = obj["title"];

    for (let i = 1; i <= 4; ++i) {
      // let random = Math.floor(Math.random() * 4);
      // console.log(obj[`answer_${random}`]);
      let div = document.createElement("div");
      div.className = "answer";
      let input = document.createElement("input");
      input.type = "radio";
      input.id = `answer_${i}`;
      input.name = "answers";
      input.dataset.answer = obj[`answer_${i}`];

      if (i === 1) {
        input.checked = true;
      }
      let label = document.createElement("label");
      label.htmlFor = `answer_${i}`;
      label.textContent = obj[`answer_${i}`];
      div.appendChild(input);
      div.appendChild(label);
      answers.appendChild(div);
      question.appendChild(h2);
      question.appendChild(answers);
    }
  }
}
function checkAnswer(rAnswer, count) {
  let answerss = document.getElementsByName("answers");
  let theChooseAnswer;
  for (let i = 0; i < answerss.length; i++) {
    if (answerss[i].checked) {
      theChooseAnswer = answerss[i].dataset.answer;

      if (rAnswer === theChooseAnswer) {
        rightAnswer++;
      }
    }
  }
}
function handleBullets() {
  let bulletsSpan = document.querySelectorAll(".end .spans span");
  let arrayOfSpans = Array.from(bulletsSpan);
  arrayOfSpans.forEach((span, index) => {
    if (currentIndex === index) {
      span.className = "on";
    }
  });
}

function countdown(duration, count) {
  if (currentIndex < count) {
    let min, sec;

    countdownInterval = setInterval(() => {
      min = parseInt(duration / 60);
      sec = parseInt(duration % 60);
      min = min < 10 ? `0${min}` : min;
      sec = sec < 10 ? `0${sec}` : sec;
      countdownElement.innerHTML = `${min}:${sec}`;
      if (--duration < 0) {
        clearInterval(countdownInterval);
        button.click();
      }
    }, 1000);
  }
}

function showResults(count) {
  if (currentIndex === count) {
    question.remove();
    button.remove();
    end.remove();
    document.querySelector(".results").style.display = "block";
    if (rightAnswer === count) {
      result.classList.add("perfect");
      result.textContent = `Perfect , ${rightAnswer} from ${count}`;
    } else if (rightAnswer > count / 2 && rightAnswer < count) {
      result.classList.add("good");
      result.textContent = `Good , ${rightAnswer} from ${count}`;
    } else {
      result.classList.add("bad");
      result.textContent = `Bad , ${rightAnswer} from ${count}`;
    }
  }
}
