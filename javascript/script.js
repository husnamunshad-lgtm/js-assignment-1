let name=prompt("enter your name");
let subject1=Number(prompt("Enter mark for subject1"));
let subject2=Number(prompt("Enter mark for subject2"));
let Subject3=Number(prompt("Enter mark for subject3"));
let subject4=Number(prompt("Enter mark for subject4"));
let subject5=Number(prompt("Enter mark for subject5"));
let total=subject1+subject2+Subject3+subject4+subject5;
console.log("Total mark", total);
let average=total/5;
console.log("Average of mark", average);
let grade;
switch(true){
    case (average>=90):
        grade="A+";
        break;
        case(average>=80 && average<=89):
        grade="A";
        break;
        case(average>=70 && average<=79):
        grade="B";
        break;
        case(average>=60 && average<=69):
        grade="c";
        break;
        case(average>=50 && average<=59):
        grade="D";
        break;
        case(average<50):
        grade="F";

}alert("Your grade is " + grade)