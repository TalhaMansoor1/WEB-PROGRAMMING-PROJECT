# MyWebsite Project

## Overview
MyWebsite is a web application built using PHP and MySQL, designed to allow users to submit inquiries and subscribe to email notifications. The project is structured to facilitate easy management of user inquiries and subscriptions.

## Project Structure
```
mywebsite
├── assets
│   ├── css
│   │   └── style.css        # Styles for the website
│   └── js
│       └── script.js       # JavaScript functions for form handling
├── includes
│   ├── header.php          # Header section with navigation
│   ├── footer.php          # Footer section
│   └── db.php              # Database connection setup
├── admin
│   ├── inquiries.php        # Admin page to view all inquiries
│   └── view_inquiry.php     # Admin page to view details of a specific inquiry
├── contact.php              # Contact form for user inquiries
├── contact_submit.php       # Processes contact form submissions
├── subscribe.php            # Processes email subscription submissions
├── .htaccess                # Apache configuration file
├── sql
│   └── schema.sql          # SQL schema for database tables
└── README.md                # Project documentation
```

## Features
- **Contact Form**: Users can submit inquiries through a contact form.
- **Email Subscription**: Users can subscribe to receive email notifications.
- **Admin Panel**: Admins can view all inquiries and details of specific inquiries.
- **Database Integration**: All user submissions are stored in a MySQL database.

## Setup Instructions
1. **Clone the Repository**: Clone this repository to your local machine.
2. **Set Up XAMPP**: Ensure you have XAMPP installed and running.
3. **Create Database**: Use the `schema.sql` file to create the necessary tables in your MySQL database.
4. **Configure Database Connection**: Update the `db.php` file with your database credentials.
5. **Access the Application**: Open your web browser and navigate to `http://localhost/mywebsite/contact.php` to access the contact form.

## Usage
- Users can fill out the contact form to submit inquiries.
- Users can enter their email addresses to subscribe to notifications.
- Admins can access the inquiries through the admin panel to manage user submissions.

## License
This project is open-source and available for modification and distribution under the MIT License.