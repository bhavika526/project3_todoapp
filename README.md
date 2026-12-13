Interactive To-Do List App

A to-do list built with HTML, CSS and JavaScript. You can add tasks, mark them as done, delete them, and your list is saved in the browser.

Task Steps
Step	Where it is done
1. Create HTML layout	index.html: a heading, a form with a text box and Add button, the task list, an empty message, and a summary bar
2. Add CSS styling	style.css: card layout, form, task rows, crossed-out completed tasks, buttons, and a phone layout
3. Write JS to add, toggle, delete tasks	script.js: the submit handler adds a task, the checkbox change handler toggles it, and the delete button handler deletes it

Features
Add a task with the Add button or the Enter key
Empty or space-only tasks are not added, and an error message is shown
Tick the checkbox (or click the task text) to mark a task as done. Done tasks are crossed out
Delete a task with the × button
Counter that shows how many tasks are left
Clear completed button
The list is saved in the browser, so it stays after you refresh the page
Text typed by the user is shown as plain text, so it cannot inject HTML into the page
Works with the keyboard, and screen readers hear a message after each action
Responsive layout for phones and computers

Project Structure
todo-app/
├── index.html
├── style.css
├── script.js
└── README.md

How to Run
Download or clone this repository.
Keep index.html, style.css and script.js in the same folder.
Open index.html in any web browser.

How It Works
The tasks are stored in a JavaScript array, for example { id: 1, text: "Buy milk", done: false }.
The render() function draws the whole list from that array, so the page always matches the data.
Add, toggle and delete only change the array, save it, and call render() again.
The list uses event handling on the <ul>, so it works for tasks added later too.
Technologies Used
HTML5
CSS3
JavaScript (no libraries)
