# Student Records Manager

## 1. Project Description

The Student Records Manager is a web-based application designed to manage student information through Create, Read, Update, and Delete (CRUD) operations.

The system allows users to add new student records, view existing records, search for students, update student information, and delete records.

The application uses HTML, CSS, and JavaScript for the frontend, PHP for the backend, and MySQL for database management. JavaScript communicates with the PHP backend through the Fetch API without requiring a page reload.

The application runs locally using Docker with Apache, PHP, and MySQL.

## 2. Team Members and Responsibilities
1. Member 2, Dagon

docs/motto-dagon
- Get Member 3's approval.
- Merge into main.
- No conflict resolution is required for this first PR.

Conflict resolution 1
2. Member 3, Alvarez

docs/motto-alvarez
- Pull the updated main.
- Merge main into the motto branch.
- Resolve the README conflict.
- Push the resolution.
- Get approval and merge.

Conflict resolution 2
3. Member 4, Dalde

docs/motto-dalde
- Pull the latest main, including Member 3's motto.
- Merge main into the motto branch.
- Resolve the conflict.
- Push the resolution.
- Get approval and merge.

Conflict resolution 3
4. Member 5, Cabaluna

docs/motto-cabaluna
- Pull the latest main, including Members 2, 3, and 4.
- Merge main into the motto branch.
- Resolve the conflict.
- Push the resolution.
- Get approval and merge.
| Member | Name | Role | Assigned Feature |
|---|---|---|---|
| 1 | DAGON, JOHN WINLOYD S. | Team Leader / Repository Maintainer | Project Setup, Database, Documentation |
| 2 | DAGON, JOHN WINLOYD S. | Full-stack Developer | Create Student Records |
| 3 | ALVAREZ, KIAN CLARK P. | Full-stack Developer | Read and Search Student Records |
| 4 | DALDE, LEANNE JANELLE B. | Full-stack Developer | Update Student Records |
| 5 | CABALUNA, RICHARDSON C. | Full-stack Developer / UI | Delete Student Records and Styling |

### Code Review Assignments

| Developer | Assigned Reviewer |
|---|---|
| Member 1 | Member 5 |
| Member 2 | Member 3 |
| Member 3 | Member 4 |
| Member 4 | Member 2 |
| Member 5 | Member 1 |

## 3. Technologies Used

- HTML5
- CSS3
- JavaScript
- PHP 8
- MySQL 8
- PDO
- Docker
- Git
- GitHub
- Visual Studio Code

## 4. Project Folder Structure

```text
student-records-crud/
│
├── index.html
├── README.md
│
├── database/
│   ├── database.sql
│   └── seed.sql
│
├── config/
│   └── db.php
│
├── api/
│   ├── create.php
│   ├── read.php
│   ├── update.php
│   └── delete.php
│
├── js/
│   ├── api.js
│   ├── create.js
│   ├── read.js
│   ├── update.js
│   └── delete.js
│
└── css/
    └── style.css
```

### File Responsibilities

| File | Description |
|---|---|
| index.html | Main application interface |
| README.md | Project documentation |
| database/database.sql | Creates the database and students table |
| database/seed.sql | Contains five sample student records |
| config/db.php | Handles the PDO database connection |
| api/create.php | Processes new student records |
| api/read.php | Retrieves and searches student records |
| api/update.php | Updates existing student records |
| api/delete.php | Deletes student records |
| js/api.js | Shared JavaScript API request function |
| js/create.js | Handles student registration |
| js/read.js | Displays and searches student records |
| js/update.js | Handles student editing |
| js/delete.js | Handles student deletion |
| css/style.css | Handles application styling |

## 5. Prerequisites

Before running the application, install the following:

1. Git
2. Visual Studio Code
3. Docker Desktop
4. A GitHub account
5. PHP Intelephense extension for VS Code
6. GitHub Pull Requests extension for VS Code

The Docker environment must provide Apache, PHP 8, MySQL, and phpMyAdmin.

## 6. Installation and Setup

### Step 1. Clone the Repository

Open Visual Studio Code and launch the terminal.

Navigate to your Docker web directory:

```bash
cd C:\docker-php83\src
```

Clone the repository:

```bash
git clone https://github.com/TheGon67/student-records-crud.git
```

Open the cloned project folder in Visual Studio Code.

### Step 2. Start Docker

Open Docker Desktop and make sure the Docker service is running.

Open a terminal in the directory containing your `docker-compose.yml` file.

Start the containers:

```bash
docker compose up -d --build
```

Check the running containers:

```bash
docker compose ps
```

Make sure the PHP application and MySQL containers are running.

### Step 3. Import the Database

1. Open phpMyAdmin.
2. Log in using your configured MySQL credentials.
3. Select the Import tab.
4. Click Choose File.
5. Select `database/database.sql` from the project folder.
6. Click Import or Go.
7. Verify that the `student_records` database has been created.
8. Open the database and check the `students` table.

### Step 4. Configure the Database Connection

Open:

```text
config/db.php
```

Configure the connection settings according to your Docker Compose configuration.

For the provided Docker setup:

```php
$host = 'db';
$dbname = 'student_records';
$user = 'root';
$pass = 'rootpassword';
```

The hostname `db` refers to the MySQL service inside the Docker network.

If your local Docker configuration uses different credentials, update the connection settings accordingly.

Do not commit personal database credentials to the shared repository.

### Step 5. Import Sample Student Records

The project includes a `seed.sql` file containing five sample students.

To import the sample records:

1. Open phpMyAdmin.
2. Select the `student_records` database.
3. Click Import.
4. Select `database/seed.sql`.
5. Click Import or Go.
6. Open the `students` table to verify the sample records.

Import `database.sql` before importing `seed.sql`.

## 7. Running the Application

After completing the setup:

1. Make sure Docker Desktop is running.
2. Confirm that Apache and MySQL containers are active.
3. Open your web browser.
4. Enter the following address:

```text
http://localhost:8083/student-records-crud/
```

The Student Records Manager application should appear.

## 8. Database Information

**Database Name:** `student_records`

**Table Name:** `students`

### Students Table Structure

| Field | Data Type | Description |
|---|---|---|
| id | INT | Unique student identifier |
| name | VARCHAR(100) | Student full name |
| course | VARCHAR(50) | Student course |
| year_level | TINYINT | Student year level |
| created_at | TIMESTAMP | Record creation date |

### Database SQL

The database is created using the following structure:

```sql
CREATE DATABASE IF NOT EXISTS student_records;

USE student_records;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course VARCHAR(50) NOT NULL,
    year_level TINYINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 9. Application Features

The application is divided into four main operations.

### Create Student Records

Allows users to add new student information, including their name, course, and year level.

### Read Student Records

Displays the list of registered students and provides a search function for student names and courses.

### Update Student Records

Allows users to select an existing student and edit their information.

### Delete Student Records

Allows users to remove student records after confirming the deletion.

## 10. Backend API Endpoints

The PHP backend provides separate endpoints for each CRUD operation.

| Endpoint | HTTP Method | Description | Assigned Member |
|---|---|---|---|
| api/create.php | POST | Adds a student record | Member 2 |
| api/read.php | GET | Retrieves and searches student records | Member 3 |
| api/update.php | PUT | Updates a student record | Member 4 |
| api/delete.php | DELETE | Deletes a student record | Member 5 |

All endpoints communicate using JSON responses.

The backend uses prepared statements to handle database queries and validate submitted information.

## 11. Git and GitHub Collaboration Workflow

The team uses Git and GitHub to manage development and collaboration.

Each member works on a separate feature branch.

### Branch Assignments

| Member | Branch |
|---|---|
| Member 1 | feature/setup-docs |
| Member 2 | feature/create |
| Member 3 | feature/read |
| Member 4 | feature/update |
| Member 5 | feature/delete |

### Development Procedure

1. Clone the shared repository.
2. Switch to the main branch.
3. Pull the latest changes.
4. Create the assigned feature branch.
5. Develop the assigned functionality.
6. Test the changes locally.
7. Make at least three meaningful commits.
8. Push the feature branch to GitHub.
9. Open a pull request.
10. Assign the designated reviewer.
11. Address review comments.
12. Merge the approved pull request through the Team Leader.

### Common Git Commands

Update the main branch:

```bash
git checkout main
git pull origin main
```

Create a feature branch:

```bash
git checkout -b feature/branch-name
```

Check modified files:

```bash
git status
```

Stage changes:

```bash
git add .
```

Commit changes:

```bash
git commit -m "feat: describe your changes"
```

Push a new branch:

```bash
git push -u origin feature/branch-name
```

Push later changes:

```bash
git push
```

Update your feature branch with the latest main:

```bash
git checkout main
git pull origin main
git checkout feature/branch-name
git merge main
```

### Team Collaboration Rules

1. Do not push directly to the main branch.
2. Every feature must go through a pull request.
3. Every pull request requires at least one reviewer approval.
4. Each pull request must include at least two review comments.
5. Pull the latest main branch before starting work.
6. Commit changes regularly using clear commit messages.
7. Resolve merge conflicts before merging.
8. Database structure changes must go through a pull request.

### Required Pull Request Merging Order

1. Member 1: Setup and Documentation
2. Member 2: Create
3. Member 3: Read
4. Member 4: Update
5. Member 5: Delete and Styling

## 12. Testing and Validation

The completed application must pass the following tests:

| Test | Expected Result |
|---|---|
| Create student | Successfully saves a new student |
| Invalid student information | Rejects blank fields and invalid year levels |
| Display students | Shows saved student records |
| Search students | Filters records by name or course |
| Update student | Saves changes to an existing record |
| Cancel update | Restores the original form |
| Delete student | Requests confirmation before deletion |
| Database persistence | Records remain after refreshing the page |
| HTML input safety | Displays submitted HTML as plain text |
| Apostrophe handling | Accepts names such as O'Brien without SQL errors |

## 13. Project Repository

**GitHub Repository:**

https://github.com/TheGon67/student-records-crud

**Local Application Address:**

http://localhost:8083/student-records-crud/

## 14. Project Release

The completed project will be published through GitHub Releases.

**Release Tag:** `v1.0.0`

**Release Title:** Student Records Manager v1.0

The release will be published after the team completes integration and testing.

## Team Motto

- Team motto: Delete the bugs, not the database.
- Team motto: Small commits, big progress
- Team motto: You Only Lived Once
- Team motto: Code together, ship together.
