//Dom elements

const startScreen=document.getElementById("start-screen");
const questionScreen=document.getElementById("question-screen");
const resultScreen=document.getElementById("result-screen");
const startButton=document.getElementById("start-btn");
const questionText=document.getElementById("question");
const answerContainer=document.getElementById("answer-container");
const currentQuestionSpan=document.getElementById("currentQuestion");
const totalQuestionSpan=document.getElementById("totalQuestions");
const scoreSpan=document.getElementById("currentscore");
const finalScoreSpan=document.getElementById("final-score");
const maxScoreSpan=document.getElementById("max-score");
const resultMessage=document.getElementById("final-message");
const restartButton=document.getElementById("restart-btn");
const progressBar=document.getElementById("progress");

const quizQuestions=[
    {
        question:"it's a free weekend,what's sound most exciting?",
        answers:[
            {text:"Exploring a new city or hiking trail",type:"adventurer"},
            {text:"Reading a fascinating book",type:"thinker"},
            {text:"Working on an art or creative project",type:"creator"},
            {text:"Going out with friends",type:"socializer"},

        ],
    },
    {
        question:"You are given a surprise day off. What do you do?",
        answers:[
            {text: "Take a spontaneous trip",type:"adventurer"},
            {text:"learn a new skill online",type:"thinker"},
            {text:"Write, draw, or create something",type:"creator"},
            {text:"Organize a hangout",type:"socializer"},
        ],
    },
    {
        question:"What kind of movie do you enjoy the most?",
        answers:[
            {text:"Action and Adventure",type:"adventurer"},
            {text:"mystery and documentaries",type:"thinker"},
            {text:"fantasy and artistic films",type:"creator"},
            {
                text:"Comedy and feel-good movies", type: "socializer" 
            },
        ],
    },
    {
        question:"Which superpower would you choose?",
        answers:[
            { text: "Teleportation", type: "adventurer" },
            { text: "Super intelligence", type: "thinker" },
            { text: "Reality manipulation", type: "creator" },
            { text: "Mind communication", type: "socializer" },
        ],
    },
    {
        question:"Which quote do you relate to most?",
        answers:[
            { text: "Life begins at the end of your comfort zone.", type: "adventurer" },
            { text: "Knowledge is power.", type: "thinker" },
            { text: "Creativity takes courage.", type: "creator" },
            { text: "Happiness is only real when shared.", type: "socializer" },
        ],
    }
]

let personalityScore={
    adventurer:0,
    thinker:0,
    creator:0,
    socializer:0,
};

let currentQuestionIndex=0;
let answerDisabled=false;

totalQuestionSpan.textContent=quizQuestions.length;


//event listeners

startButton.addEventListener("click",startQuiz);
// restartButton.addEventListener("click",restartQuiz);

function startQuiz(){
    console.log("start button clicked");
    //reset vars
    finalScoreSpan.textContent=0;
    currentQuestionIndex=0;

    startScreen.classList.remove("active");
    questionScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    //reset state
    answerDisabled=false;

    //updating the question 
    const currentQuestion=quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent=currentQuestionIndex+1;

    //progress bar
    const progressPercent=((currentQuestionIndex)/quizQuestions.length)*100;
    progressBar.style.width=progressPercent+"%";

    questionText.textContent=currentQuestion.question;

    //resetting the old answers
    answerContainer.innerHTML="";

    currentQuestion.answers.forEach(answers=>{
        const button=document.createElement("button");
        button.textContent=answers.text;
        button.classList.add("answer-btn");

        //using dataset to store custom data in the button
        button.dataset.type=answers.type;

        button.addEventListener("click",selectAnswer);
        answerContainer.appendChild(button)
    });

}

function selectAnswer(event){
    //optimization check
    if(answerDisabled) return;

    answerDisabled=true;

    const selectedButton=event.target;
    const personality=selectedButton.dataset.type;

    Array.from(answerContainer.children).forEach((button)=>{
        if(button===selectedButton){
            button.classList.add("selected");
        }
    });

    //upadting score on personality types
    personalityScore[personality]++;

    
  setTimeout(()=>{
    currentQuestionIndex++;

    //check if there are more questions or if the quiz is over
    if (currentQuestionIndex<quizQuestions.length){
      showQuestion();

    }else{
      showResults();
    }

  }, 1000);

};


function showResults(){
    questionScreen.classList.remove("active");
    resultScreen.classList.add("active");

    let maxKey=null;
    let maxValue=-Infinity;

    for(const key in personalityScore){
        if(personalityScore[key]>maxValue){
            maxValue=personalityScore[key];
            maxKey=key;
        }
    }
    resultMessage.innerHTML=maxKey;

};



// const highestValue = Math.max(...Object.values(personalityScore));
// resultMessage.innerHTML=highestValue;
