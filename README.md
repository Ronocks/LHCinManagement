# LH Cinema Management Project
## Project Overview
The project within this repository is the design and development of an information management system for cinemas. Being an avid movie fan myself, I knew immediately which system I wanted to target and delve into the operations and understandings of managing a local cinema system that wouldn't rely on one an entire cinema chain does. It also serves as an appropriate model and organisation for the type of information system I want to make. The main goal of the system is to help cinema managers organise and manage necessary operational information and data that goes through the system both for the long term and on the daily.
<br>
The system developed focuses on these four main areas:
<br>
Movie Management -> info on all movies that have played here
<br>
Screening Management -> organising all screenings that play at the location
<br>
Staff Management -> view all staff currently employed at cinema
<br>
Cleaning Management -> manage cleanings for all screenings, allocating staff for each
<br>
The application was developed using Javascipt, Node.js, Express and Microsoft SQL Server and follows CRUD operations (create, read, update, delete) so any of the four tables mentioned can add new data that can be read and then either update or delete said data. I will also mention the implementation of unit testing and API calling that brings the entire system together.
## System Requirements
So the main intended users for this system are managers at our independent cinema location that can maintain and manage records and data that needs to be updated daily based on cinema limitations. That being said we know this system targets four sectors of management.
### Functional
- Movies: add new releases or older movies being brought back for showings, view the history of all films played, edit movie details in case of miscommunication in details and delete a record in case of permanent ban etc.
- Screenings: create screenings for everyday that includes the film being played at the allocated time, view all screenings for management, update a screenings for the case of format changes and delete screenings if overlap occurs
- Staff: employ new staff members and record them here for timetable management and roles. Change information if they have new position or contact info, remove them if leaving.
- Cleaning: create cleanings after some screenings and update the current statuses for cleaning checklist.
- Searching: To navigate our tables, implement a basic search function amongst the tables to search for relevant movies, screenings and cleanings
- Data Validation: Require essential information when applying CRUD to prevent invalid data types
- Storage: Store all data in an SQL Server database and retrieve said data through backend API
### Non-Functional
- Navigation: application should house everything on one page without  any confusing front end features and visual clutter
- Performance: system should display all data accordingly with accuracy and unnecessary data following integrity rules
- File Layout: simple repository navigtion with 3 main files for front, back and tests
- Security: db credentials should be stored in environment variables
- Compatibility: accessible on most web browsers with standard technologies.
<br>
I described the likelihood of each table being used in terms of the purpose of them to highlight to you why I believe this information system can be a huge help for these managers that have to handle so much data on the daily. Some general requirements while not necessary, are valid points to be added to reduce the amount of human errors made when submitting data. This includes allowing our managers to edit these tables freely with the frontend forms with simple navigation and ensure that all data is within their given perimeters and rules. Important to note that these are the general business requirements and any additional features could possibly be implemented at a later date such as logins for security or new features.
### Further Requirements
When reflecting back on how the database will operate on the daily I also decided to include a search option that helps navigate most of the tables alot easier. I decided to add this to 3 of the 4 table lists as i felt the staff table didn't necessarily require it since for such small cinemas that this is intended for, the amount of staff wouldn't be large enough to matter. Some further implementations are considered for later development potentially include the following:
- User validation: cinema managers need to login to access this critical information and make changes, could be based on staff table credentials?
- Sorting: since how small based this cinema is it didn't feel necessary, but could use it if LH advances to a larger scale
- Reporting: could display upcoming screenings and connected cleanings in relation to when the screenings end
- More navigation/tables: at a much later stage implement a tab system to house each table feature and maybe add more such as snack features or staff timetables?
## Database Design
Using Microsoft SQL Server to manage and store the data. I felt MSS was appropriate because of how the system uses structured relational data. The relations between tables and constraints behind them which you will see need to be exact, so MSS was a perfect candidate for this purpose. I created a database named 10634766Cinema as well as four tables to reflect our requirements mentioned above:
<br>
Movies: MovieID, Title, Genre, Duration, AgeRating, ReleaseDate, FinalShowing, Description
<br>
Screenings: ScreeningID, MovieID, ScreenNum, ScreenDate, ScreenTime, ScreenFormat
<br>
Staff: StaffID, FirstName, LastName, Email, Phone, JobRole
<br>
CleaningAssignments: AssignmentID, ScreeningID, StaffID, CleaningStat
<br>
These tables are connected using primary and foreign keys throughout so the system can associate the relative data to the relative tables. Movies connect to Screenings via MovieID and Staff + Screenings to CleaningAssignments via Staff and Screening IDs. Constraints were also applied to maintain data integrity so unique values, formats and positives are present. Such as:
<br>
1. Movie duration greater than zero
2. Final showing date cant be before release
3. Screenings numbers greater than zero and formats restricted to standard, 3d or subtitled
4. Unique staff emails
5. Cleaning status set to pending by default, with options for in progress or completed
6. No duplicate staff for cleanings
### Database Diagram
<img width="1083" height="841" alt="image" src="https://github.com/user-attachments/assets/4773e495-7ed3-4391-936e-737e72f9f014" />


## System Architecture
The system operates using your typical client-server architecture consisting of a frontend, backend and database
### Front
I developed the frontend using a mixture of basic HTML, CSS and JavaScript for all files. The index.html uses combinations of forms, lists, buttons and tables to make input text that creates values in the tables upon button submission, giving free accessibility to the user. I incorporated some styling in CSS but not too much since it wasn't the primary focus of the project.Lastly JavaScript where every single function was written for each table method using CRUD. This JavaScript also handles user interactions and sends HTTP requests to backend with fetch()  function. Files include:
- index.html -> webpage structure, tables and html elements
- style.css -> general styling for index including format and colour use
- movie/screen/staff/clean.js -> handles frontend operations related to file 
### Back
The backend uses Node.js and Express.js to function. Within the back folder are subfolders controllers and routes which handle the requests sent in and correctly directs them to their respected functions. These backend functions can receive API requests, process application logic and communicate with the database for retrieval and display. Folders and files include:
- Routes -> Defines API endpoints and HTTP methods of each operation for front
- Controllers -> application logic and SQL queries for CRUD
- Server.js -> main entry point for backend, enables JSON requests handling and lsitens on port 3000 to connect to SQL through shared connection pool.
- Db.js -> shared connection pool for controllers to execute db queries
### Database
As discussed prior, I opted to use Microsoft SQL Server instead of non-sql for the tables as I felt it more beneficial with brainstorming and creation to use SQL. 
### Process
1. User inputs data and selects action
2. JavaScript sends request to backend
3. Express receives request through API route
4. Controller performs database opperation
5. Backend returns response to front
6. JavaScript updates tables accordingly
### Technologies
1. HTML + CSS
2. JavaScript
3. Node.js
4. Express.js
5. Microsoft SQL Server
6. dotenv
7. Jest
8. Supertest
## API and CRUD
Nearly the whole application rely on the API endpoints created to allow the frontend to gather and manage the data and processes from the backend. So I created multiple API endpoints within each file in the back with their dedicated route and controller file. Each endpoint realistically comes down to a HTTP method for each table (movies, screenings, staff and cleaning) following our CRUD requirements. So within the files we have:
- GET: retrieves movies, screenings, staff, cleanings records from db and displays in HTML tables
- POST: adds movies, screenings, staff, cleanings record from db
- PUT: updates movies, screenings, staff, cleaning from record db
- DELETE: deletes movies, screenings, staff, cleanings from records db
  <br>
Reminder that the fronend uses fetch() for these operations to retrieve the information changes.
- GET: /api/movies , /api/screenings , /api/staff , /api/cleaning
- POST: /api/movies , /api/screenings , /api/staff , /api/cleaning
- PUT: /api/movies/:id , /api/screenings/:id , /api/staff/:id , /api/cleaning/:id
- DELETE: /api/movies/:id , /api/screenings/:id , /api/staff/:id , /api/cleaning/:id
## Testing
Testing for the cinema application was decided with both Jest and Supertest for both unit tests and an integration test. This was one of the last steps when creating this project for myself and was heavily assisted with the use of AI which I'll highlight at the attribution.
### Unit Testing
So I created four files for unit testing, each representing the Javascript controller files for CRUD operations with each table. The tests use a mocked database connection to test controller behaviour without touching the actual local SQL one. They check all db operations are successful and should return 16 out of 16 green lights of approval displaying everything is responding as expected.
### Integration
Slightly different now from unit testing now with Supertest, this test send a GET request only to movies through Express and checks for a HTTP status 200 and contains movie records from the actual SQL server database. This confirms that our actual SQL Server database is up and running and that the express application, API routes and controllers are connected as it should be, unlike unit testing. If everything works after running 'npm test' in the terminal we should get 17 out of 17 returned with all five tests passed, knowing API endpoints and db connections are secure.
## How To Run Project
### Technology Requirements
- Node.js
- Microsoft SQL Server
- SQL Server Management
- VS Code
### Installation
Clone this repository from GitHub into your local project folder and 'npm install' in the terminal for all packages
### Database 
Create the database 10634766Cinema in SQL Server and tables displayed in their respects front js files with appropriate data types.
<br>
Also create a .env file in main and fill in the information reflecting your own database connections:
- DB_USER=db_username
- DB_PASSWORD=db_password
- DB_SERVER=sql_servername
- DB_DATABASE=10634766Cinema
### Starting
Lastly once everything before is completed you can run the project from VS with 'node Back/server.js' in the terminal for a localhost and run 'npm test' for unit and integration tests.
## References & Attributions
### Online Resources
- Node.js - nodejs.org. (n.d.). Node.Js V20.2.0 documentation. https://nodejs.org/docs/latest/api/.
- Express.js - OpenJS Foundation (2017). Express - node.Js web application framework.Expressjs.com. https://expressjs.com/.
- Microsoft SQL Server - Microsoft.com. (2022). Microsoft SQL server. https://www.microsoft.com/en-ie/sql-server.
- Jest - Jest (2017). Jest · 🃏 delightful JavaScript testing.https://jestjs.io/.
- Supertest - npm. (n.d.). Supertest.https://www.npmjs.com/package/supertest.
### Generative AI Assistance
I used OpenAI ChatGPT as a tool for development through the building of the project. Any code that was suggested was reviewed, adapted and tested by myself and implemented with my own hand. I have added comment throughout the code to the extent this was used in each file.  The extent that this tool was used includes the following:
- Explaining the back and front end development concepts
- Connecting the backend SQL database to the front end through db.js and server.js
- Assistance development of js files (extent mentioned in files)
- Assistance with some function bugs and search tool withing the back controllers and frontend operations with JavaScript
- Nearly full development with unit and integration testing
