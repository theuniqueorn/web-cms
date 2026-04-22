# Web-Based Course Management System

Web-based dashboard for managing course activities – abstracts, projects and presentation schedules.
Built with focus on organizing course workflow for both students and instructors.

## Features

* Create and manage abstract topics with resources and notes
* Add, edit and organize project ideas
* Assign students to projects
* Schedule presentation (defense) slots with selectable dates and times
* Admin panel for approvals and restricted actions

## Tech stack

HTML, CSS, JavaScript, PHP, MySQL

## Architecture
* Client-server architecture with REST API
* Frontend handles UI logic and validation
* Backend processes requests and interacts with the database

## Security considerations
* Input validation on both client and server side
* Basic protection against XSS (escaping user input)
* Reduced risk of SQL injection through controlled queries
* Admin actions protected with password and session handling
* Basic secure coding practices applied when handling user input

## Screenshots

### Edit abstract topics
Manage and edit abstract topics and resources.

![Edit abstract topics](/screenshots/ref_1.jpg "Edit abstract topics")
___
### Import abstracts

Import topics from a spreadsheet for easier migration.

![Import abstract topics](/screenshots/ref_2.jpg "Import abstract topics")
___
### Projects

Overview of available project topics.

![Project topics table view](/screenshots/proj_1.jpg "Project topics table view")
___
### Edit project

Edit project details and resources.

![Edit project topics and resources](/screenshots/proj_2.jpg "Edit project topics and resources")
___
### Enroll in a project

Sign up for a selected project.

![Enroll in a project](/screenshots/proj_3.jpg "Enroll in a project")
___
### Defences

View available presentation slots.

![Defences preview](/screenshots/def_1.jpg "Defences preview")
___
### Choose time slot
Select date and time for presentation.

![Defences preview](/screenshots/def_2.jpg "Defences preview")
___
### Admin panel
Admin dashboard with system controls.

![Admin page](/screenshots/admin_1.jpg "Admin page")
___
### Approvals

Approve or reject submitted topics.

![Admin approval page](/screenshots/admin_2.jpg "Admin approval page")
