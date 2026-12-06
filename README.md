# Student Task Manager

A simple web application where students can **add tasks**, **view their task list** and **mark tasks as completed**.
Developed as a lab project for the **Software Project III** course.

## Features
- Add a new task by typing it and clicking **Add Task** (or pressing Enter)
- Warning message when the input is empty
- Mark a task as completed (struck-through and green) and undo it
- "Tasks remaining" counter
- Responsive layout for desktop and mobile (Flexbox and a CSS media query)

## Technologies Used
- HTML5
- CSS3
- JavaScript (vanilla, no libraries)

## Project Structure
```
student-task-manager/
├── index.html       # page structure
├── style.css        # styling and responsive layout
├── script.js        # add, validate and complete tasks
├── screenshots/     # images used in this README
└── README.md
```

## How to Run
1. Download the project (**Code → Download ZIP**) or clone it:
   ```
   git clone https://github.com/Matul-Hossain/student-task-manager.git
   ```
2. Open the project folder.
3. Double-click `index.html` to open it in any web browser.

No installation or server is needed.

## Screenshots
**Desktop view**

![Desktop view](screenshots/desktop.png)

**Mobile view**

![Mobile view](screenshots/mobile.png)

## Limitations
Tasks are stored only while the page is open; they are not saved after refreshing the page (no database is used in this version).

## Contributors
- Matul Hossain Mamun (221-15-5289): developer

## Course
Software Project III, Department of Computer Science and Engineering, Daffodil International University
