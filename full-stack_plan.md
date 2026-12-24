# Full-Stack Portfolio — Development Plan

**Project:** Alexander Balakirev — Personal Portfolio  
**Document:** Technical Architecture & Implementation Roadmap  
**Version:** 1.0  
**Status:** Implementation specification  
**Frontend:** React 19 + TypeScript + Vite + Tailwind CSS v4  
**Backend:** Python + Flask + SQLAlchemy  
**Database:** MySQL  
**Deployment:** Static frontend + Python WSGI backend

---

# 1. Project Overview

## 1.1 Objective

Transform the existing React portfolio into a complete, database-driven full-stack application while preserving the existing public-facing design.

The application must provide:

- A public portfolio accessible without authentication.
- A secure administration panel.
- Complete content management.
- Project management with drag-and-drop ordering.
- English and French content management.
- Contact message management.
- Website visit tracking and analytics.
- Image and document management.
- A Flask REST API.
- Persistent MySQL storage.
- Compatibility with standard Python WSGI hosting.

The frontend must remain visually consistent with the original portfolio.

The primary objective is to separate the presentation layer from the content management layer.

The administrator must be able to modify the website without editing React source files or manually redeploying the frontend for every content modification.

## 1.2 Main Design Principle

**Preserve the existing portfolio design.**

The current frontend should be refactored only where necessary to retrieve its content from the Flask API.

Existing components, styling, animations, responsive layouts, navigation, project modals and language switching should remain intact.

The backend should manage the content, not dictate how the public website looks.

## 1.3 Main Application Areas

The application consists of three major parts:

1. Public portfolio.
2. Administration dashboard.
3. Flask backend and MySQL database.

Architecture:

```text
                    VISITORS
                       |
                       v
             PUBLIC REACT WEBSITE
               Static production
                       |
                       | HTTPS / REST API
                       v
                 FLASK BACKEND
                       |
          +------------+------------+
          |            |            |
          v            v            v
       Content      Messages     Analytics
       Management   Management   Tracking
          |            |            |
          +------------+------------+
                       |
                       v
                   MYSQL DB


                 ADMINISTRATOR
                       |
                       v
                ADMIN DASHBOARD
                       |
                       | HTTPS / REST API
                       v
                 FLASK BACKEND
                       |
                       v
                   MYSQL DB
```

---

# 2. Existing Frontend Analysis

## 2.1 Current Technology

The original portfolio uses:

| Technology | Purpose |
|---|---|
| React 19 | Frontend framework |
| TypeScript | Type safety |
| Vite | Development and build system |
| Tailwind CSS v4 | Styling |
| Lucide React | Icons |
| React Icons | Additional icons |
| React Context | Language management |

The existing project is bilingual.

Languages:
- English (`en`)
- French (`fr`)

## 2.2 Existing Public Sections

The existing application contains:

```text
src/
├── App.tsx
├── components/
│   ├── animations/
│   │   ├── FadeIn.tsx
│   │   └── ScrollReveal.tsx
│   │
│   ├── backgrounds/
│   │   ├── RadialGradientBackground.tsx
│   │   └── WaveBackground.tsx
│   │
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── SkipLink.tsx
│   │
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   │
│   └── ui/
│       ├── Card.tsx
│       ├── ProjectCard.tsx
│       └── ProjectModal.tsx
│
├── context/
│   ├── LanguageContext.tsx
│   └── languageContextValue.ts
│
└── data/
    ├── english/
    └── french/
```

All these sections must remain available after the migration.

## 2.3 Existing Project Data

The current projects already contain structured information:

- ID
- Title
- Description
- Image
- Category
- Technologies
- Metrics
- Demo URL
- GitHub URL
- Gallery
- README-style descriptions
- Specifications
- Optional notes

This structure must be preserved.

The new database model should support all existing project fields and allow additional metadata in the future.

## 2.4 Frontend Refactoring Strategy

Do not rewrite the public frontend.

Instead:

1. Introduce a centralized API service.
2. Create TypeScript interfaces matching the backend responses.
3. Replace static data imports with API queries.
4. Keep the existing components.
5. Keep the existing CSS classes.
6. Keep existing animations.
7. Keep existing language switching.
8. Add loading and error handling.
9. Add a fallback to the original bundled content.

The original static data should be migrated into MySQL during database initialization.

---

# 3. Technology Stack

## 3.1 Frontend

| Technology | Responsibility |
|---|---|
| React 19 | User interface |
| TypeScript | Types and interfaces |
| Vite | Build system |
| Tailwind CSS v4 | Styling |
| React Router | Admin navigation |
| TanStack Query | API caching and synchronization |
| dnd-kit | Drag-and-drop ordering |
| React Hook Form | Admin forms |
| Zod | Form validation |

Existing frontend dependencies should be retained whenever possible.

New dependencies should be introduced only when necessary.

## 3.2 Backend

| Technology | Responsibility |
|---|---|
| Python 3.11+ | Backend runtime |
| Flask | Web framework |
| Flask-SQLAlchemy | ORM |
| SQLAlchemy | Database abstraction |
| Flask-Migrate | Database migrations |
| Flask-JWT-Extended or secure sessions | Authentication |
| Flask-CORS | Cross-origin configuration |
| Flask-Limiter | Rate limiting |
| Marshmallow or Pydantic | API validation |
| Pillow | Image validation and processing |
| Gunicorn | Optional local/server WSGI server |

The backend must expose a standard WSGI application.

## 3.3 Database

MySQL 8 or a compatible MySQL hosting service.

Use:
- InnoDB.
- UTF-8 (`utf8mb4`).
- Foreign key constraints.
- Appropriate indexes.
- UTC timestamps.
- Database migrations.

---

# 4. Repository Architecture

Recommended final repository:

```text
portfolio/
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   └── documents/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── sections/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── admin/
│   │   ├── data/
│   │   └── App.tsx
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   │
│   │   ├── models/
│   │   │   ├── user.py
│   │   │   ├── project.py
│   │   │   ├── content.py
│   │   │   ├── message.py
│   │   │   ├── analytics.py
│   │   │   └── media.py
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.py
│   │   │   ├── projects.py
│   │   │   ├── content.py
│   │   │   ├── messages.py
│   │   │   ├── analytics.py
│   │   │   ├── uploads.py
│   │   │   └── settings.py
│   │   │
│   │   ├── services/
│   │   ├── schemas/
│   │   ├── security/
│   │   ├── utils/
│   │   └── extensions.py
│   │
│   ├── migrations/
│   ├── tests/
│   ├── uploads/
│   ├── scripts/
│   ├── requirements.txt
│   ├── config.py
│   ├── wsgi.py
│   └── .env.example
│
├── docs/
│   ├── API.md
│   ├── DATABASE.md
│   ├── DEPLOYMENT.md
│   └── ADMIN_GUIDE.md
│
├── PLAN.md
└── README.md
```

The frontend and backend must be independently deployable.

---

# 5. Database Design

The database should be designed before implementing the API.

## 5.1 Tables Overview

| Table | Description |
|---|---|
| admin_users | Administrator accounts |
| projects | Main project records |
| project_translations | Localized project content |
| project_images | Project screenshots and galleries |
| site_content | General website content |
| content_translations | Translated section content |
| experiences | Professional experience |
| experience_translations | Translated experience |
| skills | Technical skills |
| skill_categories | Skill groupings |
| testimonials | Testimonials |
| testimonial_translations | Translated testimonials |
| messages | Contact form messages |
| visitor_sessions | Anonymous visitor sessions |
| analytics_events | Page and section tracking |
| media_files | Uploaded media |
| site_settings | Global configuration |
| audit_logs | Administrative actions |

## 5.2 Admin Users

Table: `admin_users`

Fields:

```text
id
username
email
password_hash
is_active
last_login_at
created_at
updated_at
```

Requirements:

- Only authorized administrators can access the dashboard.
- Passwords must be hashed using a secure password hashing algorithm.
- No passwords stored in plain text.
- Login attempts must be rate-limited.
- Password reset must use a secure token.
- Account activation and deactivation must be supported.

Initially, only one administrator is required.

The architecture should nevertheless allow multiple administrator accounts later.

## 5.3 Projects

Table: `projects`

Fields:

```text
id
slug
category
cover_image_id
sort_order
is_published
featured
created_at
updated_at
```

Important fields:

`sort_order` determines the public display position.

`is_published` controls whether a project is publicly visible.

`featured` allows highlighting selected projects.

The database must not rely on the numeric project ID for ordering.

## 5.4 Project Translations

Table: `project_translations`

Fields:

```text
id
project_id
language
title
description
metrics
demo_url
github_url
note
readme_json
specs_json
created_at
updated_at
```

Unique constraint:

```text
UNIQUE(project_id, language)
```

Supported languages:

```text
en
fr
```

`readme_json` stores the existing structured project description:

```json
[
  {
    "title": "About",
    "text": "Project description"
  },
  {
    "title": "Key features",
    "items": [
      "Feature one",
      "Feature two"
    ]
  }
]
```

`specs_json` stores:

```json
[
  {
    "label": "Frontend",
    "value": "React, TypeScript"
  },
  {
    "label": "Backend",
    "value": "Flask"
  }
]
```

Validate JSON structures on the backend before saving.

## 5.5 Project Images

Table: `project_images`

Fields:

```text
id
project_id
media_file_id
image_type
sort_order
alt_text
created_at
```

Image types:

- Cover
- Gallery

Allow multiple gallery images per project.

Support reordering gallery images independently of project ordering.

## 5.6 General Website Content

Table: `site_content`

Fields:

```text
id
content_key
section
content_type
is_published
created_at
updated_at
```

Table: `content_translations`

Fields:

```text
id
content_id
language
content_value
created_at
updated_at
```

Examples of content keys:

```text
hero.title
hero.subtitle
hero.description
hero.cta_primary
hero.cta_secondary

about.title
about.description

contact.title
contact.description

footer.copyright
```

This allows the administrator to modify public content without changing the React application.

Structured content such as bullet lists and complex section data should use validated JSON where appropriate.

## 5.7 Professional Experience

Table: `experiences`

Fields:

```text
id
company
position
location
start_date
end_date
is_current
sort_order
is_published
created_at
updated_at
```

Table: `experience_translations`

Fields:

```text
id
experience_id
language
description
responsibilities_json
```

Support:

- Company name.
- Position.
- Dates.
- Current employment status.
- Description.
- Responsibilities.
- Display ordering.

## 5.8 Skills

Tables:

`skill_categories`

```text
id
name
sort_order
is_published
```

`skills`

```text
id
category_id
name
icon
proficiency
sort_order
is_published
```

The admin should be able to add, edit, delete and reorder skills.

## 5.9 Testimonials

Tables:

`testimonials`

```text
id
author_name
author_role
company
image_id
sort_order
is_published
created_at
```

`testimonial_translations`

```text
id
testimonial_id
language
content
```

Support publishing and hiding testimonials.

## 5.10 Messages

Table: `messages`

Fields:

```text
id
sender_name
sender_email
subject
message
status
is_spam
created_at
read_at
```

Status values:

```text
unread
read
archived
```

Messages should be retained independently of the contact form frontend.

The administrator must be able to search, view, mark as read, archive and delete messages.

## 5.11 Analytics Sessions

Table: `visitor_sessions`

Fields:

```text
id
visitor_hash
started_at
last_seen_at
consent_status
landing_page
referrer_domain
device_type
browser_family
country_code
```

Do not store raw IP addresses.

Use anonymous identifiers only when permitted by the visitor's consent and the applicable privacy rules.

## 5.12 Analytics Events

Table: `analytics_events`

Fields:

```text
id
session_id
event_type
page_path
section_name
referrer_domain
device_type
country_code
created_at
```

Event types:

```text
page_view
section_view
```

Indexes:

```text
INDEX(created_at)
INDEX(event_type, created_at)
INDEX(page_path, created_at)
INDEX(session_id)
```

Implement a retention policy to periodically delete old detailed analytics events.

## 5.13 Media Files

Table: `media_files`

Fields:

```text
id
filename
original_filename
storage_path
mime_type
file_size
width
height
alt_text
created_at
```

The database stores metadata and file locations, not image binary data.

Images should be stored in a persistent upload directory or external object storage.

---

# 6. Backend Implementation

## 6.1 Flask Application Factory

Use Flask's application factory pattern.

File: `backend/app/__init__.py`

Responsibilities:

- Create Flask application.
- Load environment configuration.
- Initialize SQLAlchemy.
- Initialize migrations.
- Register blueprints.
- Configure authentication.
- Configure CORS.
- Register error handlers.
- Configure logging.

Example:

```python
from flask import Flask

def create_app(config_object=None):
    app = Flask(__name__)

    app.config.from_object(
        config_object or "app.config.ProductionConfig"
    )

    # Initialize extensions.
    # Register API blueprints.
    # Register error handlers.

    return app
```

## 6.2 WSGI Entry Point

File: `backend/wsgi.py`

```python
from app import create_app

application = create_app()
```

The WSGI server must import `application`.

This supports:

- Apache mod_wsgi.
- Compatible Python WSGI hosting.
- Gunicorn.
- Other WSGI-compliant servers.

Do not depend on Flask's development server in production.

## 6.3 Environment Configuration

Required environment variables:

```env
FLASK_ENV=production
SECRET_KEY=replace_with_secure_secret

DATABASE_URL=mysql+pymysql://USER:PASSWORD@HOST/DBNAME

FRONTEND_URL=https://portfolio.example.com

UPLOAD_FOLDER=/path/to/uploads
MAX_CONTENT_LENGTH=10485760

SESSION_COOKIE_SECURE=True
SESSION_COOKIE_HTTPONLY=True
SESSION_COOKIE_SAMESITE=Lax
```

Additional secrets must never be committed to Git.

Provide `.env.example` with placeholder values.

## 6.4 API Versioning

All endpoints should use:

```text
/api/v1/
```

This allows future API improvements without breaking the existing frontend.

## 6.5 API Response Format

Successful response:

```json
{
  "success": true,
  "data": {},
  "message": null
}
```

Error response:

```json
{
  "success": false,
  "data": null,
  "message": "Validation failed",
  "errors": {}
}
```

Use appropriate HTTP status codes.

Examples:

- 200: Successful request.
- 201: Resource created.
- 204: Successfully deleted.
- 400: Invalid request.
- 401: Authentication required.
- 403: Insufficient permissions.
- 404: Resource not found.
- 409: Conflict.
- 422: Validation error.
- 429: Too many requests.
- 500: Internal server error.

Never return internal stack traces in production.

---

# 7. Authentication and Security

## 7.1 Admin Authentication

The admin panel must be private.

Recommended implementation:

Secure server-side session cookies with CSRF protection.

If JWT is chosen instead, tokens must be stored securely, preferably in HttpOnly cookies rather than browser localStorage.

Authentication requirements:

- Login.
- Logout.
- Session expiration.
- Session renewal.
- Password hashing.
- Login throttling.
- CSRF protection.
- Protected API endpoints.
- Account activation.
- Secure password reset.

## 7.2 Authorization

All administrative API endpoints must require authentication.

Public endpoints must expose only published content.

Example:

```text
GET /api/v1/projects
```

Returns published projects.

```text
GET /api/v1/admin/projects
```

Requires administrator authentication and returns all projects.

Never rely only on frontend route protection.

Backend authorization is mandatory.

## 7.3 Security Requirements

Implement:

- Parameterized database queries through SQLAlchemy.
- Input validation.
- Output escaping.
- Secure HTTP headers.
- HTTPS.
- Restricted CORS origins.
- CSRF protection.
- File upload validation.
- Request size limits.
- Rate limiting.
- Password hashing.
- Secure cookie configuration.
- Audit logging for sensitive administrative actions.

Avoid exposing private information through analytics or error messages.

---

# 8. Public REST API

## 8.1 Public Projects

```text
GET /api/v1/projects
GET /api/v1/projects/{slug}
```

Optional query parameters:

```text
?language=en
?category=Full%20Stack
?featured=true
```

Requirements:

- Return only published projects.
- Sort by `sort_order`.
- Return translated content.
- Return project galleries.
- Return technologies and specifications.
- Support project filtering.
- Preserve the existing frontend project structure where practical.

## 8.2 Public Website Content

```text
GET /api/v1/content?language=en
GET /api/v1/experience?language=en
GET /api/v1/skills?language=en
GET /api/v1/testimonials?language=en
GET /api/v1/settings
```

Only published content should be returned.

## 8.3 Contact Form

```text
POST /api/v1/messages
```

Request:

```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "subject": "Project inquiry",
  "message": "Hello, I would like to discuss a project."
}
```

Validation:

- Name required.
- Valid email address.
- Subject required if enabled in the form.
- Message required.
- Maximum message length.
- No arbitrary HTML execution.

Spam protection:

- Rate limiting.
- Honeypot field.
- Server-side validation.
- Optional CAPTCHA if spam becomes a problem.

On successful submission:

1. Validate the request.
2. Check spam protections.
3. Save the message in MySQL.
4. Set status to `unread`.
5. Return confirmation.

Never expose message retrieval through public endpoints.

---

# 9. Admin Dashboard

## 9.1 General Requirements

The admin panel should be accessible at:

```text
/admin
```

It must be responsive and usable on desktop, tablet and mobile.

The admin dashboard should use a modern, clean interface, separate from the public portfolio's design where appropriate.

Recommended layout:

```text
+--------------------------------------------------+
| Logo / Admin                       User / Logout |
+----------------+---------------------------------+
|                |                                 |
| Dashboard      |                                 |
| Projects       |          Main Content           |
| Messages       |                                 |
| Analytics      |                                 |
| About          |                                 |
| Experience     |                                 |
| Skills         |                                 |
| Testimonials   |                                 |
| Media          |                                 |
| Settings       |                                 |
|                |                                 |
+----------------+---------------------------------+
```

## 9.2 Dashboard Overview

Display:

- Total projects.
- Published projects.
- Draft projects.
- Unread messages.
- Total visits.
- Unique visitors where consent and available identifiers permit.
- Visits today.
- Visits this week.
- Visits this month.
- Recent messages.
- Recent visitor activity.

Use API-driven statistics.

Do not hardcode dashboard numbers.

## 9.3 Project Management

This is one of the most important modules.

The administrator must be able to manage the complete project lifecycle.

### Project list

Display:

- Thumbnail.
- Project title.
- Category.
- Technologies.
- Publication status.
- Featured status.
- Current position.
- Last modification.

Actions:

- Create.
- Edit.
- Duplicate.
- Delete.
- Publish.
- Unpublish.
- Preview.
- Reorder.

### Drag-and-drop ordering

Use `dnd-kit`.

The interface must allow the administrator to drag projects vertically.

After a drop:

1. Determine the new order.
2. Send the ordered project IDs to the backend.
3. Validate that all IDs belong to the expected project set.
4. Update `sort_order` in a database transaction.
5. Return the updated ordering.
6. Refresh the admin state.
7. Ensure the public portfolio uses the new order.

Endpoint:

```text
PUT /api/v1/admin/projects/reorder
```

Request:

```json
{
  "project_ids": [5, 2, 8, 1, 4]
}
```

Backend requirements:

- Authenticate the administrator.
- Validate the submitted IDs.
- Reject duplicates.
- Verify that all projects are included when performing a full reorder.
- Perform updates atomically.
- Roll back on failure.

Do not rely on changing IDs to reorder projects.

### Project editor

Organize the project editor into tabs.

**Tab 1 — General**

- Title.
- Slug.
- Category.
- Publication status.
- Featured status.
- Metrics.

**Tab 2 — English content**

- Description.
- Note.
- README sections.
- Features.
- Specifications.

**Tab 3 — French content**

- Description.
- Note.
- README sections.
- Features.
- Specifications.

**Tab 4 — Technologies**

Allow adding, editing and removing technology tags.

**Tab 5 — Images**

- Cover image.
- Gallery images.
- Image previews.
- Image replacement.
- Gallery ordering.
- Alt text.

**Tab 6 — Links**

- Demo URL.
- GitHub URL.
- Optional external links.

**Tab 7 — Preview**

Display the project as it will appear on the existing public portfolio.

### Project publication workflow

Recommended workflow:

```text
Create project
     |
     v
Enter English content
     |
     v
Enter French content
     |
     v
Upload images
     |
     v
Configure technologies and links
     |
     v
Preview
     |
     v
Publish
```

Support drafts so incomplete projects do not appear publicly.

## 9.4 Messages Management

Admin route:

```text
/admin/messages
```

Features:

- View all messages.
- Search by name.
- Search by email.
- Search message content.
- Filter by status.
- Filter by date.
- View complete message.
- Mark as read.
- Mark as unread.
- Archive.
- Delete.
- Display received date.

Suggested message statuses:

```text
Unread
Read
Archived
```

Message list should show:

- Sender.
- Email.
- Subject.
- Message preview.
- Date.
- Status.

Unread messages should be visually distinguishable.

The dashboard should display the unread count.

### Admin message endpoints

```text
GET    /api/v1/admin/messages
GET    /api/v1/admin/messages/{id}
PATCH  /api/v1/admin/messages/{id}
DELETE /api/v1/admin/messages/{id}
```

Filtering:

```text
?status=unread
?search=john
?from=2026-01-01
?to=2026-12-31
?page=1
&per_page=20
```

Implement pagination.

Deleting a message should require confirmation.

## 9.5 Website Analytics

Admin route:

```text
/admin/analytics
```

Analytics must be implemented using a lightweight first-party tracking solution.

### Metrics

**Overview**

- Total page views.
- Unique visitors.
- Sessions.
- Average pages per session.
- Visits today.
- Visits this week.
- Visits this month.

**Time analysis**

Display daily, weekly and monthly trends.

**Popular pages**

Examples:

```text
/
Projects
About
Experience
Contact
```

**Popular sections**

Track the sections:

- Hero.
- About.
- Skills.
- Projects.
- Experience.
- Testimonials.
- Contact.

**Traffic sources**

Classify:

- Direct traffic.
- Search engines.
- External referrals.
- Other identifiable campaigns.

**Devices**

Classify:

- Desktop.
- Mobile.
- Tablet.

**Countries**

Display country-level information only where reliable and permitted.

### Analytics dashboard layout

```text
+--------------------------------------------------+
| Analytics                         Last 30 days  |
+--------------------------------------------------+
| Total Visits | Unique | Sessions | Page Views    |
+--------------------------------------------------+
|                                                  |
|               Traffic Chart                      |
|                                                  |
+--------------------------------------------------+
| Popular Pages          | Traffic Sources         |
|                        |                         |
+--------------------------------------------------+
| Devices                | Countries               |
+--------------------------------------------------+
| Popular Sections                                  |
+--------------------------------------------------+
```

### Tracking implementation

Create a small frontend analytics service.

Example:

```typescript
trackPageView("/");
trackSectionView("projects");
```

Page views should be recorded when a route is visited.

Section views should be recorded when a section becomes sufficiently visible in the viewport.

Use IntersectionObserver rather than continuous scroll event tracking.

Prevent duplicate section events within the same page visit.

### Unique visitor calculation

Use an anonymous random first-party visitor identifier.

Do not use fingerprinting.

Where consent is required, do not set non-essential analytics identifiers or perform non-essential tracking before consent.

The application should provide a privacy-conscious consent mechanism.

Possible choices:

- Accept analytics.
- Reject analytics.
- Change preferences.

Do not store raw IP addresses.

If anonymous analytics are rejected, essential server-side security logs may still be maintained according to a separate, documented policy.

### Analytics retention

Recommended initial retention:

- Detailed events: 13 months maximum, subject to the applicable privacy policy.
- Aggregated statistics: longer-term retention where appropriate.
- Anonymous session identifiers: rotate or expire according to the retention policy.

Implement a scheduled cleanup command.

### Analytics endpoints

```text
POST /api/v1/analytics/events

GET /api/v1/admin/analytics/overview
GET /api/v1/admin/analytics/traffic
GET /api/v1/admin/analytics/pages
GET /api/v1/admin/analytics/sections
GET /api/v1/admin/analytics/sources
GET /api/v1/admin/analytics/devices
GET /api/v1/admin/analytics/countries
```

All analytics endpoints returning administrative statistics must require authentication.

## 9.6 About Management

Admin route:

```text
/admin/about
```

Allow editing:

- About title.
- Description.
- Profile picture.
- Location.
- Professional introduction.
- Personal information displayed publicly.

The administrator should be able to edit both languages.

## 9.7 Experience Management

Admin route:

```text
/admin/experience
```

Allow:

- Adding professional experiences.
- Editing companies.
- Editing positions.
- Changing dates.
- Marking current positions.
- Editing descriptions.
- Editing responsibilities.
- Reordering experiences.
- Publishing and hiding entries.

## 9.8 Skills Management

Admin route:

```text
/admin/skills
```

Allow:

- Adding skills.
- Editing skills.
- Deleting skills.
- Creating categories.
- Editing categories.
- Reordering skills.
- Reordering categories.
- Publishing and hiding skills.

## 9.9 Testimonials Management

Admin route:

```text
/admin/testimonials
```

Allow:

- Adding testimonials.
- Editing testimonial text.
- Managing authors.
- Uploading photographs.
- Translating content.
- Reordering.
- Publishing and hiding.

## 9.10 Media Library

Admin route:

```text
/admin/media
```

Features:

- Upload images.
- View all uploaded files.
- Preview images.
- Replace images.
- Edit alt text.
- Delete unused images.
- Search by filename.
- Display file dimensions and size.

Supported formats:

- JPEG.
- PNG.
- WebP.

Optional document formats:

- PDF.

Security:

- Verify actual MIME type.
- Validate file signatures.
- Limit file size.
- Generate safe filenames.
- Prevent executable uploads.
- Never trust user-supplied file extensions.

Deleting a media item referenced by published content must be blocked until references are removed or replaced.

## 9.11 Settings

Admin route:

```text
/admin/settings
```

Manage:

- Name.
- Professional title.
- Email address.
- Location.
- Social links.
- CV download URL.
- Default language.
- Supported languages.
- Contact form settings.
- Analytics settings.
- SEO metadata.
- Site maintenance settings.

Sensitive configuration such as database credentials and secret keys must remain in environment variables rather than editable database fields.

---

# 10. Frontend API Integration

## 10.1 Centralized API Client

Create:

```text
frontend/src/services/api.ts
```

Responsibilities:

- Configure API base URL.
- Set request headers.
- Handle authentication.
- Handle errors.
- Handle CSRF tokens.
- Parse responses.
- Support timeouts.

Do not make raw API requests independently in every component.

## 10.2 TypeScript Models

Create shared interfaces:

```text
frontend/src/types/
├── project.ts
├── content.ts
├── experience.ts
├── skill.ts
├── testimonial.ts
├── message.ts
└── analytics.ts
```

The frontend types should match the API response contracts.

## 10.3 Public Content Loading

The public application should:

1. Initialize the language.
2. Request content from the backend.
3. Load translated content.
4. Display loading states where necessary.
5. Use cached content where possible.
6. Fall back to bundled default content if the API is unavailable.

Do not leave visitors with an empty website when the backend temporarily becomes unavailable.

## 10.4 Language Management

Preserve the current language context.

Language selection should continue to support:

- Browser language detection.
- Saved user preference.
- Manual language switching.
- HTML language attribute synchronization.

The API should receive the selected language:

```text
?language=en
```

or:

```text
?language=fr
```

If a translation is missing, use a clearly defined fallback language.

Do not silently overwrite an existing translation.

## 10.5 Admin Routing

Add separate routes:

```text
/admin/login
/admin
/admin/projects
/admin/projects/new
/admin/projects/:id
/admin/messages
/admin/analytics
/admin/about
/admin/experience
/admin/skills
/admin/testimonials
/admin/media
/admin/settings
```

Protect every administrative route.

Authentication must be checked against the backend, not merely a local frontend flag.

---

# 11. Image and File Management

## 11.1 Storage Strategy

Do not store image binary data directly in MySQL.

Store files on persistent disk or compatible object storage.

MySQL stores metadata and paths.

Example:

```text
uploads/
├── projects/
│   ├── project-1/
│   └── project-2/
│
├── profiles/
│
├── testimonials/
│
└── documents/
```

## 11.2 Image Upload Workflow

1. Administrator selects an image.
2. Frontend validates file size and extension for usability.
3. Backend validates the actual file type.
4. Backend processes the image if necessary.
5. Backend generates a safe filename.
6. File is stored.
7. Metadata is saved in MySQL.
8. API returns the media URL.
9. Frontend updates the preview.

Use generated filenames rather than trusting original filenames.

## 11.3 Image Optimization

Optional image processing:

- Generate WebP versions.
- Create thumbnails.
- Preserve original files where needed.
- Generate appropriate dimensions.
- Avoid unnecessarily large images.

The public portfolio should use optimized images and lazy loading.

## 11.4 Static Hosting Considerations

The upload directory must be persistent.

Do not assume the WSGI application's temporary directory is persistent.

The deployment guide must explain how the hosting provider serves uploaded files securely.

---

# 12. Performance and Reliability

## 12.1 Public Website

Requirements:

- Preserve current lazy-loaded components.
- Avoid unnecessary API requests.
- Cache public content.
- Optimize images.
- Lazy-load gallery images.
- Keep JavaScript bundles reasonable.
- Avoid blocking the initial render on analytics.

## 12.2 API Performance

Requirements:

- Database indexes.
- Pagination.
- Efficient SQL queries.
- Avoid N+1 queries.
- Cache public content where appropriate.
- Set request timeouts.
- Limit payload sizes.

## 12.3 API Failure Handling

If the backend becomes unavailable:

- Existing bundled content should remain available.
- Contact submission should display a clear error.
- Analytics failure must not break navigation.
- Admin operations must report failures without losing unsaved changes.

Never show a success message if the backend did not confirm the operation.

## 12.4 Database Backups

Implement:

- Automated MySQL backups.
- Backup retention.
- Backup restoration documentation.
- Periodic restoration tests.

Back up uploaded files separately from the database.

A database backup without corresponding uploaded images is incomplete.

---

# 13. Testing Strategy

## 13.1 Backend Tests

Use pytest.

Test:

- Application creation.
- Database connection.
- Database migrations.
- Admin authentication.
- Login failures.
- Protected endpoints.
- Project CRUD.
- Project translations.
- Project ordering.
- Project publication.
- Message creation.
- Message management.
- Analytics tracking.
- Analytics aggregation.
- File uploads.
- Invalid input.
- Rate limiting.

## 13.2 Frontend Tests

Test:

- Public page rendering.
- API loading.
- API failure fallback.
- Language switching.
- Project filtering.
- Project modal.
- Contact form.
- Admin login.
- Admin route protection.
- Project creation.
- Project editing.
- Drag-and-drop.
- Image uploads.
- Message management.
- Analytics dashboard.

## 13.3 Integration Tests

Verify:

1. React can retrieve content from Flask.
2. Flask can read MySQL.
3. Administrator can modify content.
4. Public portfolio reflects published changes.
5. English and French translations are independent.
6. Project ordering persists after refreshing.
7. Messages appear in the admin panel.
8. Analytics events are recorded.
9. Analytics reports show correct aggregated values.
10. Uploaded images remain accessible after deployment.

## 13.4 End-to-End Tests

Use Playwright.

Important scenarios:

**Scenario A — Administrator login**

- Visit `/admin/login`.
- Enter valid credentials.
- Access dashboard.
- Log out.
- Verify protected pages are inaccessible.

**Scenario B — Project management**

- Create a project.
- Add English content.
- Add French content.
- Upload cover image.
- Upload gallery images.
- Publish.
- Verify public visibility.
- Change project ordering.
- Refresh the public portfolio.
- Verify order persistence.

**Scenario C — Contact messages**

- Submit the public contact form.
- Open admin messages.
- Verify the new message.
- Mark as read.
- Verify unread count decreases.

**Scenario D — Analytics**

- Accept analytics consent.
- Visit the public portfolio.
- Navigate between sections.
- Verify events in the database.
- Open admin analytics.
- Verify the correct totals.

**Scenario E — Privacy**

- Reject analytics consent.
- Verify non-essential analytics tracking does not run.
- Verify essential site functionality continues working.

---

# 14. Database Migration and Initial Content Import

This phase is particularly important.

The original portfolio already contains content in TypeScript files.

Do not ask the administrator to recreate everything manually.

Create a migration script to import the existing content.

## 14.1 Import Sources

English:

```text
src/data/english/
```

French:

```text
src/data/french/
```

The import should cover:

- General information.
- Hero content.
- About content.
- Projects.
- Experience.
- Skills.
- Testimonials.
- Contact information.
- Navigation.
- Footer.

## 14.2 Import Procedure

1. Create database schema.
2. Create administrator account.
3. Read existing TypeScript data.
4. Parse the content into structured records.
5. Match English and French records.
6. Import projects.
7. Import galleries.
8. Import project specifications.
9. Import experience and skills.
10. Import testimonials.
11. Verify record counts.
12. Compare imported content against original files.

Do not assume IDs are identical between languages.

Use stable identifiers or carefully defined matching rules.

## 14.3 Data Integrity

The import script must:

- Be repeatable or safely reject duplicate imports.
- Preserve original ordering.
- Preserve image paths.
- Preserve demo links.
- Preserve GitHub links.
- Preserve all project metadata.
- Report missing translations.
- Report missing images.
- Avoid silently dropping fields.

Create an import report.

---

# 15. Deployment Architecture

## 15.1 Frontend Deployment

Build the React application:

```bash
npm install
npm run build
```

Deploy the generated `dist/` directory to static hosting.

The frontend should use:

```env
VITE_API_BASE_URL=https://api.example.com/api/v1
```

No database credentials or private secrets may be included in the frontend build.

## 15.2 Backend Deployment

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Configure:

- Python environment.
- MySQL database.
- Environment variables.
- Upload directory.
- WSGI application path.

Run migrations:

```bash
flask db upgrade
```

Create the first administrator through a secure CLI command:

```bash
flask create-admin
```

Configure the hosting provider to load:

```text
backend/wsgi.py
```

Application object:

```python
application
```

## 15.3 MySQL Configuration

Create a dedicated database and user.

Grant only the required permissions.

Do not use the MySQL root account for the application.

Use connection pooling with sensible limits for the hosting provider.

## 15.4 CORS and Cookies

If frontend and backend are on separate origins:

- Configure explicit allowed origins.
- Enable credentials only when required.
- Configure CSRF protection.
- Use HTTPS.
- Configure cookie domain and SameSite behavior carefully.

Prefer placing both services under the same site, for example:

```text
portfolio.example.com
api.example.com
```

Test browser cookie behavior in production.

## 15.5 Production Checklist

- [ ] HTTPS configured.
- [ ] Database credentials configured.
- [ ] Secret key generated.
- [ ] WSGI entry point configured.
- [ ] Migrations applied.
- [ ] Admin account created.
- [ ] Upload folder writable.
- [ ] Upload folder persistent.
- [ ] CORS configured.
- [ ] CSRF protection enabled.
- [ ] Secure cookies enabled.
- [ ] Debug mode disabled.
- [ ] Logs configured.
- [ ] Backups configured.
- [ ] Frontend API URL configured.
- [ ] Analytics consent tested.
- [ ] Contact form tested.

---

# 16. Development Phases

The implementation should be divided into clearly defined milestones.

## Phase 1 — Repository Preparation

Tasks:

- Extract original portfolio.
- Review all existing sections.
- Review all existing data files.
- Review TypeScript interfaces.
- Document existing frontend behavior.
- Separate frontend and backend directories.
- Verify original production build.
- Create Git baseline.

Deliverables:

- Organized repository.
- Original design preserved.
- Technical inventory.

Acceptance criteria:

The existing portfolio must still build and render correctly.

## Phase 2 — Database and Backend Foundation

Tasks:

- Create Flask application.
- Implement application factory.
- Configure SQLAlchemy.
- Configure MySQL.
- Configure Flask-Migrate.
- Create database models.
- Create initial migrations.
- Implement configuration management.
- Implement error handling.
- Implement logging.
- Create WSGI entry point.

Deliverables:

- Working Flask application.
- MySQL schema.
- Initial migrations.
- WSGI-compatible backend.

Acceptance criteria:

The application can connect to MySQL and start through its WSGI entry point.

## Phase 3 — Initial Content Migration

Tasks:

- Import English content.
- Import French content.
- Import projects.
- Import project galleries.
- Import specifications.
- Import experience.
- Import skills.
- Import testimonials.
- Validate imported records.

Deliverables:

- Populated MySQL database.
- Repeatable import script.
- Import verification report.

Acceptance criteria:

Existing portfolio content must be preserved.

## Phase 4 — Authentication

Tasks:

- Create administrator model.
- Implement password hashing.
- Implement login.
- Implement logout.
- Implement session management.
- Implement CSRF protection.
- Implement protected API routes.
- Implement login throttling.
- Implement administrator CLI creation.

Deliverables:

- Secure authentication system.

Acceptance criteria:

Unauthenticated users cannot access administrative API endpoints.

## Phase 5 — Public API

Tasks:

- Projects API.
- Content API.
- Experience API.
- Skills API.
- Testimonials API.
- Settings API.
- Translation handling.
- Published-content filtering.
- API validation.
- API tests.

Deliverables:

- Complete public API.

Acceptance criteria:

Public content is correctly returned from MySQL in English and French.

## Phase 6 — Frontend API Integration

Tasks:

- Create centralized API client.
- Create TypeScript API types.
- Integrate projects.
- Integrate hero.
- Integrate about.
- Integrate skills.
- Integrate experience.
- Integrate testimonials.
- Integrate contact.
- Preserve language context.
- Add fallback content.
- Add loading and error states.

Deliverables:

- Database-driven public portfolio.

Acceptance criteria:

The public design remains visually consistent with the original portfolio.

## Phase 7 — Admin Dashboard Foundation

Tasks:

- Create admin layout.
- Create navigation.
- Create login screen.
- Create dashboard home.
- Add protected routing.
- Add responsive layout.
- Add API state management.
- Add error notifications.

Deliverables:

- Functional admin interface.

Acceptance criteria:

Administrator can log in and navigate the dashboard.

## Phase 8 — Project Management

Tasks:

- Project listing.
- Project creation.
- Project editing.
- Project deletion.
- Project duplication.
- Translation editing.
- Technology management.
- Gallery management.
- Cover image uploads.
- Publication controls.
- Featured controls.
- Drag-and-drop sorting.
- Backend transactional ordering.
- Project preview.

Deliverables:

- Complete project CMS.

Acceptance criteria:

Projects can be fully managed without editing source files.

## Phase 9 — Message Management

Tasks:

- Public contact submission.
- Message persistence.
- Admin message listing.
- Message search.
- Message filters.
- Read/unread state.
- Archive.
- Delete.
- Unread dashboard counter.
- Spam prevention.

Deliverables:

- Complete contact inbox.

Acceptance criteria:

Every valid contact submission is stored in MySQL and visible to the administrator.

## Phase 10 — Analytics

Tasks:

- Consent management.
- Anonymous visitor identifiers.
- Page view tracking.
- Section view tracking.
- Traffic source classification.
- Device classification.
- Country aggregation where available.
- Daily statistics.
- Weekly statistics.
- Monthly statistics.
- Analytics API.
- Analytics charts.
- Data retention cleanup.

Deliverables:

- Complete privacy-conscious analytics dashboard.

Acceptance criteria:

Analytics figures must be derived from actual stored events, not mock data.

## Phase 11 — Other Content Management

Tasks:

- About editor.
- Experience editor.
- Skills editor.
- Testimonials editor.
- General settings.
- Social links.
- CV management.
- SEO settings.
- English/French editing.

Deliverables:

- Complete content management system.

Acceptance criteria:

All designated editable public content can be managed through the dashboard.

## Phase 12 — Media Library

Tasks:

- Upload service.
- Image validation.
- Image processing.
- Image listing.
- Image previews.
- File metadata.
- Alt text editing.
- Image replacement.
- Safe deletion.
- Persistent storage configuration.

Deliverables:

- Centralized media management.

Acceptance criteria:

Images uploaded through the admin panel remain available after application restarts and deployments.

## Phase 13 — Testing and Hardening

Tasks:

- Backend tests.
- Frontend tests.
- API integration tests.
- Playwright end-to-end tests.
- Security checks.
- Accessibility checks.
- Responsive checks.
- Performance checks.
- Database integrity checks.
- Backup restoration test.

Deliverables:

- Tested production candidate.

Acceptance criteria:

All critical application workflows pass.

## Phase 14 — Production Deployment

Tasks:

- Configure static frontend hosting.
- Configure Python WSGI hosting.
- Configure MySQL.
- Configure environment variables.
- Configure HTTPS.
- Configure persistent uploads.
- Apply database migrations.
- Create administrator.
- Test production API.
- Test contact form.
- Test analytics.
- Verify backups.

Deliverables:

- Live full-stack portfolio.

Acceptance criteria:

The website and admin panel operate correctly in production.

---

# 17. Recommended Implementation Priority

The development should prioritize core functionality before secondary improvements.

| Priority | Feature |
|---|---|
| P0 | Existing frontend preservation |
| P0 | Flask + MySQL foundation |
| P0 | Database content migration |
| P0 | Admin authentication |
| P0 | Project management |
| P0 | Project drag-and-drop ordering |
| P0 | English/French translations |
| P1 | Contact message management |
| P1 | Website analytics |
| P1 | Image uploads |
| P1 | About and experience management |
| P1 | Skills and testimonials |
| P2 | Advanced analytics |
| P2 | Media library improvements |
| P2 | Advanced SEO settings |
| P2 | Additional administrator accounts |

P0 features must be completed before the application is considered functionally ready.

---

# 18. Functional Acceptance Criteria

The final application must satisfy the following requirements.

## Public Portfolio

- [ ] Original design preserved.
- [ ] Responsive behavior preserved.
- [ ] Existing animations preserved.
- [ ] English language works.
- [ ] French language works.
- [ ] Projects loaded from MySQL.
- [ ] Projects displayed in database order.
- [ ] Project filtering works.
- [ ] Project modals work.
- [ ] Project galleries work.
- [ ] Contact form works.
- [ ] Fallback content works.
- [ ] CV links work.

## Administration

- [ ] Secure login.
- [ ] Secure logout.
- [ ] Protected routes.
- [ ] Dashboard overview.
- [ ] Project creation.
- [ ] Project editing.
- [ ] Project deletion.
- [ ] Project reordering.
- [ ] Project publication.
- [ ] Translation editing.
- [ ] Image uploads.
- [ ] Gallery management.
- [ ] About management.
- [ ] Experience management.
- [ ] Skills management.
- [ ] Testimonials management.
- [ ] General settings.

## Messages

- [ ] Contact submissions stored.
- [ ] Messages listed.
- [ ] Full message details visible.
- [ ] Read/unread management.
- [ ] Search.
- [ ] Filtering.
- [ ] Archiving.
- [ ] Deletion.
- [ ] Unread counter.

## Analytics

- [ ] Consent mechanism.
- [ ] Page views.
- [ ] Section views.
- [ ] Unique visitor methodology documented.
- [ ] Traffic sources.
- [ ] Device breakdown.
- [ ] Country breakdown where available.
- [ ] Date filters.
- [ ] Daily chart.
- [ ] Monthly chart.
- [ ] Privacy-conscious retention.
- [ ] No raw IP address storage.
- [ ] Analytics errors do not break the public site.

## Deployment

- [ ] Static frontend deployment.
- [ ] WSGI-compatible backend.
- [ ] MySQL connection.
- [ ] Database migrations.
- [ ] Environment configuration.
- [ ] Persistent image storage.
- [ ] HTTPS.
- [ ] Backup procedure.
- [ ] Deployment documentation.

---

# 19. Documentation Requirements

The finished repository must include:

## README.md

Explain:

- Project overview.
- Technologies.
- Repository structure.
- Prerequisites.
- Installation.
- Development commands.
- Build commands.

## backend/README.md

Explain:

- Python environment.
- Dependencies.
- Flask configuration.
- MySQL configuration.
- Database migrations.
- Admin account creation.
- Local development.

## docs/API.md

Document:

- All API endpoints.
- HTTP methods.
- Authentication.
- Request examples.
- Response examples.
- Error codes.
- Pagination.
- Validation rules.

## docs/DATABASE.md

Document:

- Database tables.
- Relationships.
- Indexes.
- Constraints.
- Migration process.
- Backup and restoration.

## docs/DEPLOYMENT.md

Document:

- Static frontend deployment.
- WSGI configuration.
- MySQL hosting.
- Environment variables.
- Upload storage.
- HTTPS.
- Production testing.
- Troubleshooting.

## docs/ADMIN_GUIDE.md

Explain how to:

- Log in.
- Edit projects.
- Reorder projects.
- Upload images.
- Manage translations.
- Read messages.
- Review analytics.
- Update website content.

---

# 20. Final Definition of Done

The project is considered complete only when:

1. The original portfolio design is preserved.
2. The public website uses database-managed content.
3. The application supports English and French.
4. The administrator can manage all designated content.
5. Projects can be reordered through drag-and-drop.
6. Project ordering persists in MySQL.
7. Messages are received and manageable in the dashboard.
8. Analytics track actual visits and section views.
9. Analytics respect the applicable privacy requirements.
10. Images can be uploaded and managed.
11. Authentication is secure.
12. The backend runs through a standard WSGI interface.
13. The frontend can be deployed as static files.
14. Database migrations work.
15. Automated tests cover critical functionality.
16. Documentation is complete.
17. Production deployment has been tested.

**The final deliverable must be a complete, runnable repository, not just a collection of code examples or mockup screens.**

---

# 21. Development Rules for AI Coding Agents

If this document is used with an AI coding agent, the following rules must be followed.

1. Inspect the original repository before changing code.
2. Never redesign the public portfolio without explicit authorization.
3. Preserve existing components wherever possible.
4. Preserve all existing English and French content.
5. Never delete existing project metadata.
6. Never replace real content with placeholder content.
7. Implement backend functionality rather than simulating it in the frontend.
8. All administrative operations must be persisted in MySQL.
9. Project ordering must be stored in the database.
10. All administrative endpoints must enforce authentication.
11. Never expose database credentials to React.
12. Never store administrator passwords in plain text.
13. Never store raw IP addresses for analytics.
14. Never use mock analytics in the production dashboard.
15. Validate all API input on the backend.
16. Use database migrations for schema changes.
17. Add tests for every major feature.
18. Keep frontend and backend independently deployable.
19. Ensure uploaded media uses persistent storage.
20. Update documentation whenever implementation decisions change.

**Development workflow:**

For each phase:

1. Inspect relevant files.
2. Implement the functionality.
3. Run automated tests.
4. Verify integration with existing components.
5. Update documentation.
6. Check for regressions.
7. Mark the phase complete only after verification.

Do not attempt to implement the entire application in one unverified code-generation step.

---

# Final Architecture Decision

The selected architecture is:

**React 19 + TypeScript + Tailwind CSS v4 + Flask + SQLAlchemy + MySQL + WSGI.**

The public portfolio remains a static frontend.

The administration dashboard communicates with the Flask API.

MySQL is the single source of truth for editable content.

The existing project data is migrated rather than recreated.

Project order, messages, analytics and content modifications are persistent.

The system must remain portable across Python WSGI hosting providers.

The most important requirement is that the public website continues to look and behave like the original portfolio while gaining a complete, maintainable content management system behind it.