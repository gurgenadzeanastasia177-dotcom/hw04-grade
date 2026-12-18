// grade.js - calculates grade, pass/fail status, and message for a score (0-100)
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "შესანიშნავი შედეგია.";
    break;
  case "B":
    message = "ძალიან კარგი შედეგია.";
    break;
  case "C":
    message = "კარგი შედეგია.";
    break;
  case "D":
    message = "დამაკმაყოფილებელია.";
    break;
  case "E":
    message = "მინიმალური გამსვლელი შედეგია.";
    break;
  default:
    message = "ვერ ჩააბარე.";
    break;
}

console.log(`Score: ${score} | Grade: ${grade} | Status: ${status} | ${message}`);
