📄 PRODUCT REQUIREMENT DOCUMENT (PRD)
Project: Shinwari Jongara – Desi Shinwari Restaurant Website / App
Location: Saddar, Peshawar
Brand Colors: RED (#D30000), BLACK (#000000), WHITE (#FFFFFF)
Version: 1.0
1. Product Overview

Shinwari Jongara is a Peshawar-based desi restaurant specializing in lamb, chicken, Shinwari BBQ, Karahi, Tikka, and large meat platters.
The digital platform (website + optional mobile app) must allow customers to:

View menu with high-quality images/videos

Order food (delivery, pickup, dine-in)

Reserve tables

View gallery (videos + photos that you will provide)

Access promotions & offers

Track orders

Contact restaurant easily

The design must follow a Modern Shinwari Feel using Red, Black, White ONLY.

2. Target Users
Customer Types

Families (dine-in & takeout)

Office workers in Saddar

Meat lovers / Shinwari enthusiasts

Tourists & travellers

Internal Users

Admin / Manager

Kitchen staff

Delivery riders

3. Business Objectives

Digitize ordering to reduce queue time

Increase takeaway & delivery sales

Improve brand identity online

Showcase real food videos/photos

Simplify reservations

Build future Android/iOS app from same codebase

4. Key Features
Customer Side
4.1 Home Page

Hero banner (videos/images you provide)

Quick buttons: Order Now, Menu, Reserve Table

Highlight Special Dishes

Offers Banner

Navigation (Home, Menu, Gallery, Contact, Reserve)

4.2 Menu Page

Categories:

Shinwari BBQ

Lamb Karahi

Chicken Karahi

Tikka / Grill

Shinwari Platters

Drinks

Each item:

Image

Description

Price

Serving Size

Add to Cart

4.3 Cart & Checkout

Edit quantity

Delivery/Pickup option

Delivery information

Payment Methods (Cash, Digital)

Order Confirmation Screen

4.4 Order Tracking

Status: Received → Cooking → Ready → Out for Delivery → Delivered

4.5 Reservation System

Choose date/time

Select table size

Optional advance payment (if enabled)

4.6 Gallery

Photos + vertical videos

Category filters

Click to expand & share

4.7 Contact Page

Map location

Phone numbers

WhatsApp button

Opening hours

Admin/Kitchen Side
4.8 Admin Panel

Login

Manage Menu (add, edit, delete, toggle availability)

View All Orders

Manage Reservations

Upload Photos/Videos

Set Daily Specials

4.9 Kitchen Display (KDS)

Order queue

Each order shows: items, time, type

Mark as: Cooking → Ready → Delivered

5. Technical Requirements
5.1 Tech Stack

Frontend: React + Tailwind (best for Cursor AI)

Auth & Database: InstantDB

Backend: Serverless actions inside Cursor (edge functions)

Storage: InstantDB Storage or Supabase bucket

Hosting: Vercel (recommended)

6. Database Schema (InstantDB)
Collections:
restaurants

id

name

description

address

contact

opening_hours

menu_categories

id

name

order_index

menu_items

id

category_id

name

description

price

images[]

videos[]

tags[]

is_available

orders

id

customer_id

items[]

payment_status

order_status

delivery_type

timestamp

reservations

id

customer

date_time

pax

status

gallery

id

type (photo/video)

url

caption

7. UI / UX Requirements
7.1 Color Theme (STRICT)
Element	Color
Primary	Red (#D30000)
Secondary	Black (#000000)
Background	White (#FFFFFF)
Buttons	Red with white text
Navbar	Black or Red
Text	Black / White depending on background
7.2 Typography

English: Poppins / Inter

Urdu/Pashto: Jameel Noori Nastaleeq

7.3 Layout

Bold, clean, modern

Large food images

Rounded corners

Minimalist structure

Consistent spacing

7.4 Visual Style

Heavy use of red accent lines and buttons

Black/white background contrast

Video banners for authenticity

8. User Flows
Flow 1: Order Food

Home → Menu → Item Detail → Add to Cart → Checkout → Order Tracking

Flow 2: Reserve Table

Home → Reserve → Select Time → Confirm

Flow 3: View Menu

Home → Menu → Category → Dish

4. Key Features
Customer Side
4.1 Home Page

Hero banner (videos/images you provide)

Quick buttons: Order Now, Menu, Reserve Table

Highlight Special Dishes

Offers Banner

Navigation (Home, Menu, Gallery, Contact, Reserve)

4.2 Menu Page

Categories:

Shinwari BBQ

Lamb Karahi

Chicken Karahi

Tikka / Grill

Shinwari Platters

Drinks

Each item:

Image

Description

Price

Serving Size

Add to Cart

4.3 Cart & Checkout

Edit quantity

Delivery/Pickup option

Delivery information

Payment Methods (Cash, Digital)

Order Confirmation Screen

4.4 Order Tracking

Status: Received → Cooking → Ready → Out for Delivery → Delivered

4.5 Reservation System

Choose date/time

Select table size

Optional advance payment (if enabled)

4.6 Gallery

Photos + vertical videos

Category filters

Click to expand & share

4.7 Contact Page

Map location

Phone numbers

WhatsApp button

Opening hours

Admin/Kitchen Side
4.8 Admin Panel

Login

Manage Menu (add, edit, delete, toggle availability)

View All Orders

Manage Reservations

Upload Photos/Videos

Set Daily Specials

4.9 Kitchen Display (KDS)

Order queue

Each order shows: items, time, type

Mark as: Cooking → Ready → Delivered

5. Technical Requirements
5.1 Tech Stack

Frontend: React + Tailwind (best for Cursor AI)

Auth & Database: InstantDB

Backend: Serverless actions inside Cursor (edge functions)

Storage: InstantDB Storage or Supabase bucket

Hosting: Vercel (recommended)

6. Database Schema (InstantDB)
Collections:
restaurants

id

name

description

address

contact

opening_hours

menu_categories

id

name

order_index

menu_items

id

category_id

name

description

price

images[]

videos[]

tags[]

is_available

orders

id

customer_id

items[]

payment_status

order_status

delivery_type

timestamp

reservations

id

customer

date_time

pax

status

gallery

id

type (photo/video)

url

caption

7. UI / UX Requirements
7.1 Color Theme (STRICT)

| Element    | Color                                 |
| ---------- | ------------------------------------- |
| Primary    | **Red (#D30000)**                     |
| Secondary  | **Black (#000000)**                   |
| Background | **White (#FFFFFF)**                   |
| Buttons    | Red with white text                   |
| Navbar     | Black or Red                          |
| Text       | Black / White depending on background |



7.2 Typography

English: Poppins / Inter

Urdu/Pashto: Jameel Noori Nastaleeq

7.3 Layout

Bold, clean, modern

Large food images

Rounded corners

Minimalist structure

Consistent spacing

7.4 Visual Style

Heavy use of red accent lines and buttons

Black/white background contrast

Video banners for authenticity

8. User Flows
Flow 1: Order Food

Home → Menu → Item Detail → Add to Cart → Checkout → Order Tracking

Flow 2: Reserve Table

Home → Reserve → Select Time → Confirm

Flow 3: View Menu

Home → Menu → Category → Dish

Flow 4: Admin Adds a New Dish

Admin Login → Menu Manager → Add Item → Upload Media → Save




9. Non-Functional Requirements

Fast loading (<2 seconds)

Responsive (mobile-first)

SEO optimized

Secure auth

Works offline (InstantDB support)

High image quality

10. Brand & Content Requirements

You will provide custom videos & photos

All visuals must match Shinwari theme

No stock photography

Menu descriptions must reflect authentic Shinwari cooking

11. File Structure (for Cursor AI)

/src
  /components
  /pages
  /assets (photos + videos)
  /styles
  /hooks
  /db (InstantDB schema + queries)


12. Deliverables

Full website

Admin dashboard

Kitchen view

Reservation system

Order system

Gallery

Deployment on Vercel

13. How to Use This PRD in Cursor AI

Follow this exact process:

STEP 1 — Create a New Workspace in Cursor

Open Cursor

Click New Project

Choose React + Tailwind template

Create repo

STEP 2 — Upload this PRD

Drag and drop this PRD text file into Cursor (or paste it in a file named PRD.md).

Cursor will read this file as your main project specification.

