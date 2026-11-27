# Campus Lost and Found System

A centralized web application built to help students and staff report, search, verify, and recover lost belongings on campus without relying on scattered chat groups or physical notice boards.

---

## Problem Statement
Students and staff struggle to recover lost belongings because notices are scattered across messaging groups and physical notice boards, making it difficult to track item status or verify rightful ownership.

## Project Objective
Build a centralized campus lost-and-found platform for reporting, searching, verifying, and claiming items with role-based access for students, staff, and administrators.

---

## Core Features
- **Role-Based Login:** Separate access flows for Students, Staff, and Admins.
- **Report Lost & Found Items:** Dedicated submission forms supporting item details, location, date, and photos, with private verification fields hidden from public view.
- **Browse, Search & Filter:** Quickly find reported items by category, status, location, or keywords.
- **Claim & Verification Workflow:** Claimants must submit proof/verification details before an item is approved; misleading or competing claims can be rejected or escalated to the security office.
- **Status Tracking & History:** Tracks item lifecycle (Lost, Found, Claimed, Returned) along with claimant history.
- **Messaging & Notifications:** Enables communication and updates between reporters, claimants, and admins.
- **Admin Moderation:** Admins can moderate listings, manage competing claims, mark items as resolved, and delete invalid entries.

---

## Technologies Used
- **HTML5** – Structure and semantic layout
- **CSS3** – Styling and responsive design
- **JavaScript (Vanilla JS)** – Application logic, role management, claim verification, and DOM interactivity
- **LocalStorage** – Client-side data persistence

---

## Project Structure
```text
campus-lost-and-found-system/
├── index.html        # Main HTML structure
├── style.css         # Stylesheet and layout rules
├── script.js         # Core JavaScript logic and LocalStorage handling
└── README.md         # Project documentation
