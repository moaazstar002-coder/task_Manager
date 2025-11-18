📝 Task Manager

A simple and elegant task management web app with Dark Mode, search, statistics, and full LocalStorage support.

🚀 Features

Add Tasks: Add new tasks with one click or by pressing Enter.

Delete Tasks:

Delete a specific task.

Delete the last task added.

Clear all tasks with confirmation.

Mark as Completed: Toggle task completion with a single button.

Real-time Search: Instantly filter tasks by typing.

Statistics Panel:

Total number of tasks.

Number of completed tasks.

Dark / Light Mode: Theme switcher with LocalStorage saving user preference.

LocalStorage Support: All tasks are saved even after refreshing the page.

Smooth UI / Animations: Clean, modern, responsive user interface.

📂 Project Structure
project-folder/
│── index.html
│── style_task.css
│── tasks.js
└── README.md

🖥️ Technologies Used

HTML5

CSS3 (Gradient UI + Animations)

JavaScript

LocalStorage API

⚙️ How It Works
➕ Adding a Task

User enters text in the input field and clicks Add Task.

The task is saved as an object:

{
  id: Date.now(),
  text: "Task text",
  completed: false
}


Tasks are saved in LocalStorage and rendered on the screen.

🔍 Searching Tasks

Search filters through tasks in real-time based on the text content.

🌙 Dark Mode

Toggles using a button.

Mode is saved in LocalStorage:

localStorage.setItem("darkMode", true/false)

📊 Stats Updating

After every update, stats are recalculated:

Total tasks

Completed tasks

🗄️ LocalStorage Keys

tasks → Stores the array of task objects.

darkMode → Saves the current theme.


🧩 Future Improvements

Task categories

Edit task text

Sort by completed / newest / oldest

Drag & Drop ordering

 Author

Developed by Moaaz
