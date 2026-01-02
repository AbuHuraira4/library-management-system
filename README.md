after clonong 
go to backend 
npm install

 database
Create a file named .env inside library-backend and add:
 DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password
DB_DATABASE=library_db

Make sure PostgreSQL is running and the database library_db exists.
Run backend server
npm run start:dev

Database Setup
Open pgAdmin

Create a database named:library_db

Frontend Setup (React)
Step 1: Open a new terminal
Go to project root:
cd library-frontend
Step 2: Install dependencies
npm install
