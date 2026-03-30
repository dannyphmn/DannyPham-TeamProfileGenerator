const inquirer = require("inquirer");
const fs = require("fs");
const path = require("path");

const Manager = require("./lib/Manager");
const Engineer = require("./lib/Engineer");
const Intern = require("./lib/Intern");

let teamMembers = [];

function promptManager() {
  inquirer
    .prompt([
      {
        type: "input",
        name: "name",
        message: "Enter the team manager's name: ",
      },
      {
        type: "input",
        name: "id",
        message: "Enter the team manager's ID: ",
      },
      {
        type: "input",
        name: "email",
        message: "Enter the team manager's email: ",
      },
      {
        type: "input",
        name: "officeNumber",
        message: "Enter the team manager's office number: ",
      },
    ])
    .then((answers) => {
      const manager = new Manager(
        answers.name,
        answers.id,
        answers.email,
        answers.officeNumber
      );
      teamMembers.push(manager);
      promptMenu();
    });
}

function promptMenu() {
  inquirer
    .prompt([
      {
        type: "list",
        name: "action",
        message: "What would you like to do next?",
        choices: [
          "Add an Engineer",
          "Add an Intern",
          "Finish building my team",
        ],
      },
    ])
    .then((choice) => {
      if (choice.action === "Add an Engineer") {
        promptEngineer();
      } else if (choice.action === "Add an Intern") {
        promptIntern();
      } else {
        generateHTML();
      }
    });
}

function promptEngineer() {
  inquirer
    .prompt([
      {
        type: "input",
        name: "name",
        message: "Enter the engineer's name: ",
      },
      {
        type: "input",
        name: "id",
        message: "Enter the engineer's ID: ",
      },
      {
        type: "input",
        name: "email",
        message: "Enter the engineer's email: ",
      },
      {
        type: "input",
        name: "github",
        message: "Enter the engineer's GitHub username: ",
      },
    ])
    .then((answers) => {
      const engineer = new Engineer(
        answers.name,
        answers.id,
        answers.email,
        answers.github
      );
      teamMembers.push(engineer);
      promptMenu();
    });
}

function promptIntern() {
  inquirer
    .prompt([
      {
        type: "input",
        name: "name",
        message: "Enter the intern's name: ",
      },
      {
        type: "input",
        name: "id",
        message: "Enter the intern's ID: ",
      },
      {
        type: "input",
        name: "email",
        message: "Enter the intern's email: ",
      },
      {
        type: "input",
        name: "school",
        message: "Enter the intern's school: ",
      },
    ])
    .then((answers) => {
      const intern = new Intern(
        answers.name,
        answers.id,
        answers.email,
        answers.school
      );
      teamMembers.push(intern);
      promptMenu();
    });
}

function generateHTML() {
  let htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>My Team</title>
      <style>
        .card {
          border: 1px solid #ccc;
          margin: 10px;
          padding: 10px;
          width: 200px;
        }
        .container {
          display: flex;
          flex-wrap: wrap;
        }
      </style>
    </head>
    <body>
      <h1>My Team</h1>
      <div class="container">
  `;

  teamMembers.forEach((member) => {
    htmlContent += `
      <div class="card">
        <h3>${member.getName()}</h3>
        <p>Role: ${member.getRole()}</p>
        <p>ID: ${member.getId()}</p>
        <p>Email: <a href="mailto:${member.getEmail()}">${member.getEmail()}</a></p>
    `;

    if (member.getRole() === "Engineer") {
      htmlContent += `<p>GitHub: <a href="https://github.com/${member.getGithub()}" target="_blank">${member.getGithub()}</a></p>`;
    }

    if (member.getRole() === "Intern") {
      htmlContent += `<p>School: ${member.getSchool()}</p>`;
    }

    if (member.getRole() === "Manager") {
      htmlContent += `<p>Office Number: ${member.getOfficeNumber()}</p>`;
    }

    htmlContent += `</div>`;
  });

  htmlContent += `
      </div>
    </body>
    </html>
  `;

  fs.writeFileSync(path.join(__dirname, "dist", "team.html"), htmlContent);
  console.log("Team profile generated in dist/team.html!");
}

promptManager();