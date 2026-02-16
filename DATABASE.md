# Database Documentation

Comprehensive guide to the Nova SaaS Landing Page database schema, structure, and management.

---

## 📊 Database Overview

- **Type**: SQLite3
- **File**: `leads.db`
- **Location**: Root project directory
- **Auto-initialization**: Yes (created on first run)
- **Tables**: 1 (contacts)

---

## 📋 Database Schema

### Table: `contacts`

Stores all form submissions and lead information.

#### Schema Definition

```sql
CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

#### Column Details

| Column | Type | Constraint | Description |
|--------|------|-----------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique identifier for each contact |
| `name` | TEXT | NOT NULL | Full name of the contact |
| `email` | TEXT | NOT NULL | Email address of the contact |
| `message` | TEXT | NULLABLE | Optional message from the contact |
| `timestamp` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Automatic timestamp of submission |

---

## 🔍 Query Examples

### View All Contacts

```sql
SELECT * FROM contacts;
```

**Output Example**:
```
id | name           | email              | message              | timestamp
---+----------------+--------------------+----------------------+-------------------
1  | John Doe       | john@example.com   | Interested in plan   | 2026-02-15 10:30:45
2  | Jane Smith     | jane@company.com   | Demo request         | 2026-02-15 11:15:30
```

### Get Contact Count

```sql
SELECT COUNT(*) as total_contacts FROM contacts;
```

### Find Contacts by Date

```sql
-- Contacts from today
SELECT * FROM contacts 
WHERE DATE(timestamp) = DATE('now');

-- Contacts from last 7 days
SELECT * FROM contacts 
WHERE timestamp >= datetime('now', '-7 days')
ORDER BY timestamp DESC;

-- Contacts from specific month
SELECT * FROM contacts 
WHERE strftime('%Y-%m', timestamp) = '2026-02';
```

### Find Duplicate Emails

```sql
SELECT email, COUNT(*) as count 
FROM contacts 
GROUP BY email 
HAVING count > 1;
```

### Search Contacts

```sql
-- By name
SELECT * FROM contacts 
WHERE name LIKE '%John%';

-- By email domain
SELECT * FROM contacts 
WHERE email LIKE '%@company.com';

-- By message content
SELECT * FROM contacts 
WHERE message LIKE '%demo%';
```

### Delete Contacts

```sql
-- Delete specific contact
DELETE FROM contacts WHERE id = 1;

-- Delete by email
DELETE FROM contacts WHERE email = 'old@example.com';

-- Delete all contacts
DELETE FROM contacts;
```

### Export Data

```sql
-- Get CSV format
SELECT name, email, timestamp FROM contacts;
```

---

## 🐍 Python Database Operations

### Connect to Database

```python
import sqlite3

conn = sqlite3.connect('leads.db')
cursor = conn.cursor()
```

### Insert Contact (from app.py)

```python
@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    message = data.get('message', '')
    
    try:
        conn = sqlite3.connect('leads.db')
        cursor = conn.cursor()
        
        cursor.execute(
            "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
            (name, email, message)
        )
        conn.commit()
        conn.close()
        
        return jsonify({"success": "Thank you! We will be in touch."}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
```

### Retrieve Contacts

```python
def get_all_contacts():
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM contacts ORDER BY timestamp DESC")
    contacts = cursor.fetchall()
    conn.close()
    return contacts

def get_recent_contacts(days=7):
    conn = sqlite3.connect('leads.db')
    conn.row_factory = sqlite3.Row  # Access columns by name
    cursor = conn.cursor()
    cursor.execute("""
        SELECT * FROM contacts 
        WHERE timestamp >= datetime('now', '-' || ? || ' days')
        ORDER BY timestamp DESC
    """, (days,))
    contacts = cursor.fetchall()
    conn.close()
    return contacts
```

### Export to CSV

```python
import csv

def export_to_csv(filename='contacts.csv'):
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM contacts ORDER BY timestamp DESC")
    
    with open(filename, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['ID', 'Name', 'Email', 'Message', 'Timestamp'])
        writer.writerows(cursor.fetchall())
    
    conn.close()
    print(f"Exported {cursor.rowcount} contacts to {filename}")
```

### Get Statistics

```python
def get_database_stats():
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    
    stats = {}
    
    # Total contacts
    cursor.execute("SELECT COUNT(*) FROM contacts")
    stats['total'] = cursor.fetchone()[0]
    
    # Contacts today
    cursor.execute("""
        SELECT COUNT(*) FROM contacts 
        WHERE DATE(timestamp) = DATE('now')
    """)
    stats['today'] = cursor.fetchone()[0]
    
    # Contacts this week
    cursor.execute("""
        SELECT COUNT(*) FROM contacts 
        WHERE timestamp >= datetime('now', '-7 days')
    """)
    stats['this_week'] = cursor.fetchone()[0]
    
    # Most common domain
    cursor.execute("""
        SELECT substr(email, instr(email, '@') + 1) as domain, COUNT(*) as count
        FROM contacts
        GROUP BY domain
        ORDER BY count DESC
        LIMIT 1
    """)
    result = cursor.fetchone()
    stats['top_domain'] = result[0] if result else None
    
    conn.close()
    return stats
```

---

## 📈 Performance Optimization

### Add Indexes for Faster Queries

```sql
-- Index on email (for uniqueness checks)
CREATE UNIQUE INDEX idx_email ON contacts(email);

-- Index on timestamp (for date range queries)
CREATE INDEX idx_timestamp ON contacts(timestamp);

-- Composite index for common queries
CREATE INDEX idx_name_date ON contacts(name, timestamp);
```

### Add in Python

```python
def add_indexes():
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    
    cursor.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_email ON contacts(email)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_timestamp ON contacts(timestamp)")
    
    conn.commit()
    conn.close()
```

---

## 🔒 Database Backup

### Manual Backup

```bash
# Windows PowerShell
Copy-Item leads.db "leads_backup_$(Get-Date -Format 'yyyy-MM-dd_HHmmss').db"

# macOS/Linux
cp leads.db "leads_backup_$(date +%Y-%m-%d_%H%M%S).db"
```

### Automated Backup (Python)

```python
import shutil
from datetime import datetime

def backup_database():
    timestamp = datetime.now().strftime('%Y-%m-%d_%H%M%S')
    backup_name = f'leads_backup_{timestamp}.db'
    shutil.copy('leads.db', backup_name)
    print(f"Database backed up to {backup_name}")

# Run on app startup
if __name__ == '__main__':
    init_db()
    backup_database()
    app.run(debug=True, port=5000)
```

---

## 🛡️ Data Validation

### Client-Side (JavaScript in script.js)

```javascript
// Email validation
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Name validation
function validateName(name) {
    return name.trim().length >= 2;
}
```

### Server-Side (Python in app.py)

```python
import re
from flask import abort

def validate_signup_data(data):
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    message = data.get('message', '').strip()
    
    # Name validation
    if not name or len(name) < 2:
        return False, "Name must be at least 2 characters"
    
    # Email validation
    email_regex = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    if not re.match(email_regex, email):
        return False, "Invalid email format"
    
    # Message length
    if len(message) > 1000:
        return False, "Message must be less than 1000 characters"
    
    return True, "Valid"

@app.route('/api/signup', methods=['POST'])
def signup():
    valid, message = validate_signup_data(request.json)
    if not valid:
        return jsonify({"error": message}), 400
    
    # ... rest of signup logic
```

---

## 🔄 Migration Guide

### Add New Column

```python
def add_phone_column():
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    
    try:
        cursor.execute("""
            ALTER TABLE contacts 
            ADD COLUMN phone TEXT DEFAULT ''
        """)
        conn.commit()
        print("Column 'phone' added successfully")
    except sqlite3.OperationalError:
        print("Column already exists")
    finally:
        conn.close()
```

### Rename Column

```python
def rename_message_to_notes():
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    
    cursor.execute("ALTER TABLE contacts RENAME COLUMN message TO notes")
    conn.commit()
    conn.close()
```

### Create New Table

```python
def create_subscriptions_table():
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS subscriptions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            contact_id INTEGER NOT NULL,
            plan TEXT NOT NULL,
            status TEXT DEFAULT 'active',
            start_date DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (contact_id) REFERENCES contacts(id)
        )
    ''')
    
    conn.commit()
    conn.close()
```

---

## 🧹 Maintenance

### Vacuum Database (Optimize)

```sql
VACUUM;
```

### Check Database Integrity

```sql
PRAGMA integrity_check;
```

### View Database Info

```sql
PRAGMA database_list;
PRAGMA table_info(contacts);
```

### Python Maintenance

```python
def maintain_database():
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    
    # Check integrity
    cursor.execute("PRAGMA integrity_check")
    integrity = cursor.fetchone()
    print(f"Integrity: {integrity}")
    
    # Optimize database
    cursor.execute("VACUUM")
    
    # Get size info
    cursor.execute("SELECT page_count * page_size as size FROM pragma_page_count(), pragma_page_size()")
    size = cursor.fetchone()[0]
    print(f"Database size: {size / 1024:.2f} KB")
    
    conn.commit()
    conn.close()
```

---

## 📊 Advanced Features

### Automate Cleanup

```python
def cleanup_old_contacts(days=90):
    """Delete contacts older than specified days"""
    conn = sqlite3.connect('leads.db')
    cursor = conn.cursor()
    
    cursor.execute("""
        DELETE FROM contacts 
        WHERE timestamp < datetime('now', '-' || ? || ' days')
    """, (days,))
    
    deleted = cursor.rowcount
    conn.commit()
    conn.close()
    
    return deleted
```

### Send Email Notifications

```python
from flask_mail import Mail, Message
import os

mail = Mail(app)

def send_lead_notification(name, email):
    msg = Message(
        subject='New Lead Submission',
        recipients=['admin@novasaas.com'],
        body=f'New lead from {name} ({email})'
    )
    mail.send(msg)
```

---

## 📚 Related Documentation

- See [README.md](README.md) for project overview
- See [SETUP.md](SETUP.md) for setup instructions
- Check `app.py` for backend implementation

---

**Database Documentation Complete! 📊**
