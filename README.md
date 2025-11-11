# 🧠 Fullstack NoteApp (Django + React + JWT Auth)

A modern full-stack **note-taking application** built with **Django REST Framework** for the backend and **ReactJS** for the frontend — featuring secure **JWT authentication**, a clean UI, and full CRUD functionality.

---

## 🚀 Overview

**Fullstack NoteApp** lets users securely log in, create notes, edit them, and delete them — all through a responsive React interface connected to a Django REST API using JSON Web Tokens (JWT).

This project is a solid foundation for any full-stack app using **React + Django + JWT**.

---

## ✨ Features

- 🔐 **User Authentication (JWT)** – secure login & signup using DRF SimpleJWT  
- 🗒️ **CRUD Notes** – create, read, update, and delete notes  
- ⚡ **RESTful API** – clean, modular Django REST Framework backend  
- 🎨 **React Frontend** – responsive UI built with TailwindCSS  
- 🧩 **Reusable Components** – modular design for easy scaling  
- 🗄️ **SQLite by default** – easy setup, configurable for PostgreSQL/MySQL  
- 🚀 **Production ready** – React build easily served by Django  

---

## 🧰 Tech Stack

### Frontend
- ReactJS (Vite or CRA)
- TailwindCSS
- Axios
- React Router DOM
- JWT (stored in localStorage)

### Backend
- Django
- Django REST Framework (DRF)
- djangorestframework-simplejwt
- SQLite (default database)

---

## 🏗️ Project Structure

```
fullstack-noteapp/
├── client/
│   └── react-app/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── hooks/
│       │   ├── App.js
│       │   └── main.jsx
│       └── package.json
├── server/
│   ├── manage.py
│   ├── server/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── notes/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       └── urls.py
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/fullstack-noteapp.git
cd fullstack-noteapp
```

---

### 2️⃣ Backend Setup (Django)

```bash
cd server
python -m venv venv
source venv/bin/activate   # macOS/Linux
# Windows: venv\Scripts\activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

If no file yet, manually install:
```bash
pip install django djangorestframework djangorestframework-simplejwt
```

Run migrations:
```bash
python manage.py migrate
```

Create superuser (optional):
```bash
python manage.py createsuperuser
```

Run the server:
```bash
python manage.py runserver
```

Your Django API will be available at:  
➡️ **http://127.0.0.1:8000/**

---

### 3️⃣ Frontend Setup (React)

In a new terminal:
```bash
cd client/react-app
npm install
npm start
```

Your React app runs at:  
➡️ **http://localhost:3000/**

Make sure your API URL (or proxy) points to the Django backend.

---

## 🔐 Authentication Flow

1. User signs up via React form → POST to `/api/register/`  
2. User logs in → receives **access** and **refresh** JWT tokens  
3. Tokens are stored in **localStorage**  
4. Protected routes and actions (CRUD) require valid token  
5. React automatically refreshes the token when it expires  

**Example endpoints:**
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/api/register/` | Register a new user |
| POST | `/api/token/` | Login (get access/refresh) |
| POST | `/api/token/refresh/` | Refresh access token |
| GET | `/api/notes/` | Fetch all user notes |
| POST | `/api/notes/` | Create a new note |
| PUT | `/api/notes/<id>/` | Update note |
| DELETE | `/api/notes/<id>/` | Delete note |

---

## 💡 Usage

1. Register a new account or log in  
2. Create notes from the dashboard  
3. Edit or delete existing notes  
4. Log out to invalidate the session  

---

## 🧠 Development Tips

- Update CORS settings in `settings.py`:
  ```python
  INSTALLED_APPS = [
      ...,
      "corsheaders",
  ]

  MIDDLEWARE = [
      "corsheaders.middleware.CorsMiddleware",
      ...
  ]

  CORS_ALLOW_ALL_ORIGINS = True
  ```
- Update your `urls.py` to include API routes:
  ```python
  path("api/", include("notes.urls")),
  path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
  path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
  ```

---

## 🧩 Build for Production

Build React frontend and serve from Django:

```bash
cd client/react-app
npm run build
```

Then copy the `/build` folder to your Django `static/` or configure Django to serve static files.

---

## 🤝 Contributing

Contributions are welcome!

To contribute:
1. Fork this repository  
2. Create a feature branch  
   ```bash
   git checkout -b feature/my-feature
   ```
3. Commit changes  
   ```bash
   git commit -m "Added my feature"
   ```
4. Push to your fork and create a Pull Request  

---

## 📜 License

This project is licensed under the **MIT License**  
© 2025 Boogey

---

## 📬 Contact

- **GitHub:** [@boogey](https://github.com/boogey)
- **Project Repo:** [Fullstack NoteApp](https://github.com/boogey/fullstack-noteapp)

---

### ⭐ If this project helps you, give it a star on GitHub!
