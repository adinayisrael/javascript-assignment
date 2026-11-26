const changeButton = document.getElementById("changeButton");
const message = document.getElementById("message");

changeButton.addEventListener("click", function () {
    message.textContent = "The message has been changed!";
});
const colorInput = document.getElementById("colorInput");

colorInput.addEventListener("input", function () {
    document.body.style.backgroundColor = "lightblue";
});
const skillList = document.getElementById("skillList");
const addSkillButton = document.getElementById("addSkillButton");

addSkillButton.addEventListener("click", function () {
    const newSkill = document.createElement("li");
    newSkill.textContent = "JavaScript";
    skillList.appendChild(newSkill);
});

