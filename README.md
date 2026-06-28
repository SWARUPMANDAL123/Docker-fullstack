# 🐳 Docker Fullstack App

A fully containerized full-stack application using:

- **Frontend**: React.js (served via Nginx)
- **Backend**: Node.js + Express (REST API)
- **Database**: MongoDB
- **Reverse Proxy**: Nginx
- **Orchestration**: Docker Compose

---

## 📁 Folder Structure

```
docker-fullstack/
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── nginx.conf           # Nginx config for React app
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── server/                  # Node.js + Express backend
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── items.js
│   ├── index.js
│   ├── .env
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── nginx/
│   └── default.conf         # Nginx reverse proxy config
│
├── docker-compose.yml       # Main orchestration file
├── .gitignore
└── README.md
```

---

## 🚀 Running Locally with Docker Compose

### Prerequisites
- [Docker](https://www.docker.com/get-started) installed
- [Docker Compose](https://docs.docker.com/compose/) installed

### Steps

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd docker-fullstack

# 2. Build and start all services
docker-compose up --build

# 3. Open browser
# App will be live at: http://localhost
```

### Useful Commands

```bash
# Run in background (detached mode)
docker-compose up --build -d

# Stop all containers
docker-compose down

# Stop and remove volumes (clears MongoDB data)
docker-compose down -v

# View logs
docker-compose logs -f

# View logs of specific service
docker-compose logs -f server
```

---

## 📡 API Endpoints

| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| GET    | /api/health       | Health check       |
| GET    | /api/items        | Get all items      |
| GET    | /api/items/:id    | Get single item    |
| POST   | /api/items        | Create new item    |
| PUT    | /api/items/:id    | Update item        |
| DELETE | /api/items/:id    | Delete item        |

### Example Request Body (POST/PUT)
```json
{
  "name": "Item Name",
  "description": "Item description",
  "price": 199
}
```

---

## ☁️ Cloud Deployment Notes

### Option 1: DigitalOcean Droplet

```bash
# 1. Create a Droplet (Ubuntu 22.04, $6/mo minimum)
# 2. SSH into the server
ssh root@your-droplet-ip

# 3. Install Docker + Docker Compose
apt update && apt install -y docker.io docker-compose

# 4. Upload your project files (via git or SCP)
git clone <your-repo-url>
cd docker-fullstack

# 5. Run the app
docker-compose up --build -d

# App will be live at: http://your-droplet-ip
```

### Option 2: AWS EC2

```bash
# 1. Launch EC2 instance (Ubuntu, t2.micro for free tier)
# 2. Open port 80 in Security Group
# 3. SSH into EC2
ssh -i your-key.pem ubuntu@your-ec2-ip

# 4. Install Docker
sudo apt update
sudo apt install -y docker.io docker-compose
sudo usermod -aG docker ubuntu

# 5. Clone and run
git clone <your-repo-url>
cd docker-fullstack
docker-compose up --build -d
```

### Option 3: Railway / Render (Free Tier)

1. Push code to GitHub
2. Go to [railway.app](https://railway.app) or [render.com](https://render.com)
3. Create new project → Deploy from GitHub repo
4. Add a MongoDB service (Railway provides it)
5. Set env variable: `MONGO_URI=<your-mongo-url>`
6. Deploy!

---

## 🔧 Environment Variables

| Variable   | Default                         | Description         |
|------------|---------------------------------|---------------------|
| MONGO_URI  | mongodb://mongo:27017/myapp     | MongoDB connection  |
| PORT       | 5000                            | Server port         |

---

## 🏗️ Architecture

```
Browser
   │
   ▼
[Nginx :80]  ←── Reverse Proxy
   ├── /          →  [React Client :80]
   └── /api/      →  [Node Server :5000]
                              │
                              ▼
                       [MongoDB :27017]
```

---

## 👨‍💻 Author

Built for Alfido Tech Internship – Task 4: Dockerize & Deploy
