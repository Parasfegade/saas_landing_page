# Nova SaaS Landing Page

A modern, high-performance SaaS landing page built with Flask, featuring glass-morphism design, AI-powered animations, and lead capture functionality.

## 🚀 Features

- **Modern Design**: Glass-morphism UI with gradient accents and smooth animations
- **Responsive Layout**: Mobile-optimized with smooth scrolling and adaptive grid layouts
- **Lead Capture**: Built-in contact form with SQLite database integration
- **Advanced Animations**: 
  - AOS (Animate On Scroll) library integration
  - CSS particle effects and floating elements
  - Smooth parallax scrolling
  - Interactive hover effects on cards
- **Performance Optimized**: Lightweight assets with CDN-hosted libraries
- **SEO Ready**: Meta tags, structured content, and page descriptions
- **Analytics Integration**: Google Analytics ready (update credentials)

## 📁 Project Structure

```
saas_landing/
├── app.py                 # Flask backend server
├── leads.db              # SQLite database (auto-generated)
├── requirements.txt      # Python dependencies
├── static/
│   ├── style.css         # Global styles with CSS variables
│   └── script.js         # Advanced animation system
└── templates/
    └── index.html        # Main landing page
```

## 🛠 Technology Stack

- **Backend**: Flask (Python web framework)
- **Database**: SQLite3 (leads storage)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Animations**: AOS, Custom CSS animations
- **Icons**: Font Awesome 6.0
- **Analytics**: Google Analytics
- **Responsive**: Mobile-first design approach

## 📦 Dependencies

- Flask 2.x
- Sqlite3 (included with Python)

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. **Clone or navigate to the project directory**:
```bash
cd saas_landing
```

2. **Create a virtual environment** (recommended):
```bash
python -m venv venv
venv\Scripts\activate  # Windows
# or
source venv/bin/activate  # macOS/Linux
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Run the application**:
```bash
python app.py
```

5. **Access the landing page**:
Open your browser and navigate to `http://localhost:5000`

## 📋 Configuration

### Update Google Analytics
Replace `UA-YOUR-ID-HERE` in `templates/index.html` (line 15 & 19) with your actual Google Analytics ID:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-ID-HERE"></script>
...
gtag('config', 'YOUR-ID-HERE');
```

### Customize Branding
- **Logo/Brand Name**: Edit `<div class="logo">` in `index.html` (line 27)
- **Contact Email**: Update `support@novasaas.com` in the contact section (line 159)
- **Location**: Modify `San Francisco, CA` to your location (line 161)
- **Color Scheme**: Adjust CSS variables in `static/style.css` (lines 1-12)

## 📊 Database

The application uses SQLite to store lead information. See [DATABASE.md](DATABASE.md) for detailed schema information.

### Key Tables
- **contacts**: Stores form submissions (name, email, message, timestamp)

## 🎨 Design System

### Color Palette
- **Primary**: `#0a0e27` (Dark background)
- **Accent**: `#00d9ff` (Cyan)
- **Accent-2**: `#f093fb` (Magenta)
- **Success**: `#00ff9f` (Green)
- **Error**: `#ff6b6b` (Red)

### Components
- **Glass Cards**: Frosted glass effect with border
- **Gradient Text**: Multi-color text effects
- **Feature Cards**: Animated icon boxes with descriptions
- **Pricing Cards**: Comparison section with badges
- **Testimonial Cards**: User feedback display

## 📱 Sections

1. **Navigation**: Sticky header with smooth scrolling
2. **Hero Section**: Main headline with CTA buttons
3. **Features**: 3-column grid with feature highlights
4. **Pricing**: Three pricing tiers with comparison
5. **Testimonials**: Client success stories with avatars
6. **Contact Form**: Email capture with validation

## 🔐 Security Considerations

- Input validation on email and name fields
- SQL injection prevention using parameterized queries
- Error handling with proper HTTP status codes
- No sensitive data exposed in frontend

## 📈 Performance Optimization

- **CSS**: Minified and vendor-prefixed
- **JavaScript**: Efficient DOM manipulation with event delegation
- **Images**: External CDN hosting (Unsplash)
- **Animations**: Hardware-accelerated CSS transitions
- **Libraries**: CDN-hosted for faster loading

## 🚀 Deployment

### Heroku
```bash
# Add requirements.txt and Procfile
echo "web: gunicorn app:app" > Procfile
pip install gunicorn
git add .
git commit -m "Ready for production"
git push heroku main
```

### Other Platforms
- **Vercel**: Configure for Flask backend
- **Render**: Use web service with Python buildpack
- **PythonAnywhere**: Simple Flask deployment

## 🐛 Troubleshooting

### "ModuleNotFoundError: No module named 'flask'"
```bash
pip install flask
```

### Port already in use
Change port in `app.py` line 52:
```python
app.run(debug=True, port=5001)  # Use different port
```

### Database issues
Remove `leads.db` and restart the app to recreate it:
```bash
rm leads.db
python app.py
```

## 📄 License

This project is open-source. Modify and use as needed for your purposes.

## 📞 Support

For issues or improvements:
1. Check the troubleshooting section
2. Review the code comments
3. Refer to [SETUP.md](SETUP.md) for detailed setup instructions
4. Consult [DATABASE.md](DATABASE.md) for database information

## 🎯 Future Enhancements

- Email notification system for new leads
- Admin dashboard for lead management
- Multi-language support
- A/B testing framework
- Advanced analytics integration
- CRM integration (Pipedrive, HubSpot)

---

**Happy Landing! 🚀**
