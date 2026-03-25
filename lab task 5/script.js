function analyzeText()
{

var text = document.getElementById("textInput").value;

 
if(text.trim() === "")
{
alert("Please enter some text");
return;
}

 
var charCount = text.length;

 
var words = text.trim().split(/\s+/);
var wordCount = words.length;
 
var reversedText = text.split("").reverse().join("");
 
var resultDiv = document.getElementById("result");

resultDiv.innerHTML = 
"Total Characters: " + charCount + "<br>" +
"Total Words: " + wordCount + "<br>" +
"Reversed Text: " + reversedText;

}