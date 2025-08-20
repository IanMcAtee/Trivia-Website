

const questionText = document.getElementById("question-text");
const answerText = document.getElementById("answer-text");
const nextQuestionBtn = document.getElementById("next-question-btn");
const showAnswerBtn = document.getElementById("show-answer-btn");
let curQuestionNum = 0;
let questionSet;


// Wrap the async code in an IIFE
(async function() {
    try 
    {
        questionSet = await getTriviaSet();
        questionText.innerHTML = questionSet.results[0].question;
        
    } 
    catch (error) 
    {
        console.error("Failed to load trivia questions:", error);
    }
})();

nextQuestionBtn.addEventListener("click", () => 
{
    curQuestionNum++;
    answerText.innerHTML = "";
    questionText.innerHTML = questionSet.results[curQuestionNum].question;
});

showAnswerBtn.addEventListener("click", () => 
{
    answerText.innerHTML = questionSet.results[curQuestionNum].correct_answer;
});




//////////////////////////////////////////////////////////
async function getTriviaSet() 
{
  const url = "https://opentdb.com/api.php?amount=50&category=9";
  try 
  {
    const response = await fetch(url);
    if (!response.ok) 
    {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } 
  catch (error) 
  {
    console.error(error.message);
  }
}