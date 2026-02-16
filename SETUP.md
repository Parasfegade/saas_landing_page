# Setup and Installation Guide

Complete step-by-step instructions for setting up the Nova SaaS Landing Page.

## 📋 Table of Contents

1. [System Requirements](#system-requirements)
2. [Local Development Setup](#local-development-setup)
3. [Production Setup](#production-setup)
4. [Configuration Guide](#configuration-guide)
5. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Minimum Requirements
- **Python**: 3.8 or higher
- **OS**: Windows, macOS, or Linux
- **RAM**: 512 MB
- **Disk Space**: 50 MB
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)

### Python Version Check
```bash
python --version
# or
python3 --version
```

---

## Local Development Setup

### Step 1: Prepare Your Environment

**Windows (PowerShell)**:
```powershell
# Navigate to project directory
cd "C:\Users\Dell\landing page\saas_landing"

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1
```

**macOS/Linux**:
```bash
cd ~/landing\ page/saas_landing

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate
```

### Step 2: Install Dependencies

```bash
# Upgrade pip
pip install --upgrade pip

# Install Flask
pip install flask

# (Optional) Create requirements.txt for future use
pip freeze > requirements.txt
```

### Step 3: Initialize Database

The database is automatically created on first run, but you can manually initialize it:

```bash
python
>>> from app import init_db
>>> init_db()
>>> exit()
```

This creates `leads.db` with the contacts table.

### Step 4: Run the Application

```bash
# Run development server
python app.py
```

**Expected Output**:
```
Database initialized.
 * Running on http://127.0.0.1:5000
 * Debug mode: on
```

### Step 5: Access the Application

Open your browser and navigate to:
```
http://localhost:5000
```

You should see the Nova SaaS landing page.

---

## Production Setup

### Option A: Deploy to Heroku

**Prerequisites**: Heroku account and CLI installed

1. **Create requirements.txt** (if not already created):
```bash
pip freeze > requirements.txt
```

2. **Create Procfile**:
```bash
echo "web: gunicorn app:app" > Procfile
```

3. **Install Gunicorn**:
```bash
pip install gunicorn
pip freeze > requirements.txt
```

4. **Create .gitignore**:
```bash
echo "venv/" > .gitignore
echo "leads.db" >> .gitignore
echo "__pycache__/" >> .gitignore
```

5. **Initialize Git and deploy**:
```bash
git init
git add .
git commit -m "Initial commit"
heroku login
heroku create your-app-name
git push heroku main
```

### Option B: Deploy to PythonAnywhere

1. Sign up at [PythonAnywhere.com](https://www.pythonanywhere.com)
2. Upload project files via web interface or Git
3. Set up virtual environment in PythonAnywhere
4. Configure WSGI file
5. Reload web app

### Option C: Deploy to Render

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set Build Command: `pip install -r requirements.txt`
5. Set Start Command: `gunicorn app:app`
6. Deploy

### Option D: Deploy to AWS

1. Use AWS Elastic Beanstalk
2. Create `.ebextensions/python.config`:
```yaml
option_settings:
  aws:elasticbeanstalk:container:python:
    WSGIPath: app:app
```
3. Deploy with EB CLI

---

## Configuration Guide

### 1. Environment Variables (Production)

Create a `.env` file for sensitive configuration:

```bash
# .env
FLASK_ENV=production
FLASK_DEBUG=False
DATABASE_URL=sqlite:///leads.db
GOOGLE_ANALYTICS_ID=UA-XXXXXXXXX-X
```

### 2. Update app.py for Production

Modify `app.py` for production:

```python
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.config['ENV'] = os.getenv('FLASK_ENV', 'development')
app.config['DEBUG'] = os.getenv('FLASK_DEBUG', False)

if __name__ == '__main__':
    init_db()
    app.run(
        debug=app.config['DEBUG'],
        host='0.0.0.0',  # Allow external access
        port=int(os.getenv('PORT', 5000))
    )
```

### 3. Customize HTML Content

Edit `templates/index.html`:

- **Line 8**: Update page title
```html
<title>Your Company | Your Tagline</title>
```

- **Line 9**: Update meta description
```html
<meta name="description" content="Your company description here">
```

- **Line 27**: Update logo/brand
```html
<div class="logo"><i class="fas fa-rocket"></i> YOUR BRAND</div>
```

- **Line 159-161**: Update contact info
```html
<span>your.email@company.com</span>
<span>Your City, Country</span>
```

- **Line 15 & 19**: Add Google Analytics ID
```html
gtag('config', 'UA-XXXXXXXXX-X');
```

### 4. Customize Styling

Edit `static/style.css` (lines 1-12):

```css
:root {
    --primary: #0a0e27;        /* Dark background */
    --secondary: #111635;      /* Secondary dark */
    --accent: #00d9ff;         /* Primary accent */
    --accent-2: #f093fb;       /* Secondary accent */
    --text: #ffffff;           /* Text color */
    --text-secondary: #b0b3c1; /* Secondary text */
    --success: #00ff9f;        /* Success color */
    --error: #ff6b6b;          /* Error color */
}
```

### 5. Email Notifications (Optional)

Add email functionality for form submissions:

```bash
pip install python-dotenv
pip install flask-mail
```

Update `app.py`:
```python
from flask_mail import Mail, Message

app.config['MAIL_SERVER'] = 'smtp.yourserver.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
mail = Mail(app)

@app.route('/api/signup', methods=['POST'])
def signup():
    # ... existing code ...
    try:
        # Save to database
        msg = Message('New Lead!', 
                     recipients=['admin@company.com'])
        msg.body = f"Name: {name}\nEmail: {email}\nMessage: {message}"
        mail.send(msg)
    except Exception as e:
        print(f"Email error: {e}")
```

---

## Troubleshooting

### Issue: "Python not found"
**Solution**: Add Python to system PATH or use full path:
```bash
C:\Python39\python.exe app.py
```

### Issue: "Port 5000 already in use"
**Solution**: Use different port in `app.py`:
```python
app.run(debug=True, port=5001)
```

Or free the port:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

### Issue: "ModuleNotFoundError: No module named 'flask'"
**Solution**: Make sure virtual environment is activated and Flask is installed
```bash
which python  # Verify using venv python
pip install flask
```

### Issue: Database file keeps resetting
**Solution**: Check file permissions and ensure `leads.db` isn't being deleted:
```bash
# Set write permissions (macOS/Linux)
chmod 644 leads.db

# Windows: Right-click > Properties > Security tab
```

### Issue: Form submissions not saving
**Solution**: Check database connection and table creation:
```bash
python
>>> import sqlite3
>>> conn = sqlite3.connect('leads.db')
>>> cursor = conn.cursor()
>>> cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
>>> print(cursor.fetchall())
```

### Issue: Static files not loading (CSS/JS)
**Solution**: Ensure folder structure is correct:
```
saas_landing/
├── static/
│   ├── style.css
│   └── script.js
└── templates/
    └── index.html
```

Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)

### Issue: External assets not loading (AOS, Font Awesome)
**Solution**: Check internet connection and CDN availability:
- AOS: https://unpkg.com/aos@2.3.1/dist/aos.css
- Font Awesome: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css

---

## Next Steps

1. ✅ Customize content and styling
2. ✅ Test contact form functionality
3. ✅ Set up analytics tracking
4. ✅ Configure email notifications
5. ✅ Deploy to production
6. ✅ Monitor leads and conversion

See [DATABASE.md](DATABASE.md) for database management and queries.

---

**Setup Complete! 🎉**
