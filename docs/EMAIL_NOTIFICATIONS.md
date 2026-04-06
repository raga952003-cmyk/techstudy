# Email Notification System

The TechStudy Tracker includes an automated email notification system to help users stay on track with their learning goals.

## Features

### 1. Task Completion Emails
- **Trigger**: Sent immediately when a user marks a day as complete
- **Content**: Congratulations message with task details
- **Purpose**: Positive reinforcement and motivation

### 2. Daily Reminder Emails
- **Trigger**: Sent daily at configured time (default: 9:00 AM)
- **Content**: 
  - Current incomplete task details
  - Day number and topic
  - Estimated time duration
  - List of tasks to complete
- **Purpose**: Keep users engaged and on schedule

### 3. Missed Task Reminders
- **Trigger**: Sent when user is 3+ days behind schedule
- **Content**: Encouraging message to get back on track
- **Purpose**: Re-engage users who have fallen behind

## Email Schedule

| Email Type | When Sent | Frequency |
|------------|-----------|-----------|
| Task Completion | Immediately after marking complete | Per completion |
| Daily Reminder | 9:00 AM (configurable) | Once per day |
| Missed Task | 9:00 AM (configurable) | Once per day (if 3+ days behind) |

## Configuration

### 1. Environment Variables

Add these to your `.env` file:

```env
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password-here
SMTP_FROM_EMAIL=your-email@gmail.com

# Email Notification Settings
ENABLE_EMAIL_NOTIFICATIONS=true
DAILY_REMINDER_TIME=09:00
```

### 2. Gmail Setup (Recommended)

For Gmail, you need to use an "App Password":

1. Go to your Google Account settings
2. Navigate to Security → 2-Step Verification
3. Scroll down to "App passwords"
4. Generate a new app password for "Mail"
5. Use this password in `SMTP_PASSWORD`

### 3. Other Email Providers

#### Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

#### Yahoo Mail
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
```

#### Custom SMTP Server
```env
SMTP_HOST=your-smtp-server.com
SMTP_PORT=587
SMTP_USERNAME=your-username
SMTP_PASSWORD=your-password
```

## Enabling/Disabling Notifications

### Enable Notifications
Set in `.env`:
```env
ENABLE_EMAIL_NOTIFICATIONS=true
```

### Disable Notifications
Set in `.env`:
```env
ENABLE_EMAIL_NOTIFICATIONS=false
```

## Customizing Reminder Time

Change the time when daily reminders are sent (24-hour format):

```env
DAILY_REMINDER_TIME=09:00  # 9:00 AM
DAILY_REMINDER_TIME=18:00  # 6:00 PM
DAILY_REMINDER_TIME=07:30  # 7:30 AM
```

## Email Templates

### Task Completion Email
- **Subject**: 🎉 Great Job! Day X Completed - [Technology]
- **Includes**: 
  - Congratulations message
  - Day number and topic
  - Completion badge
  - Link to continue learning

### Daily Reminder Email
- **Subject**: 📅 Daily Reminder: Day X - [Topic]
- **Includes**:
  - Greeting with user's name
  - Current day details
  - Estimated time duration
  - Full task list
  - Link to start learning

### Missed Task Email
- **Subject**: ⚠️ You're X days behind - Let's get back on track!
- **Includes**:
  - Encouraging message
  - Days behind count
  - Motivational tips
  - Link to resume learning

## Testing Email Configuration

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment
Update your `.env` file with email credentials

### 3. Test Email Sending
Create a test script `test_email.py`:

```python
from app.services.email_service import send_task_completion_email
from app.config import settings

# Test completion email
send_task_completion_email(
    user_email="your-test-email@example.com",
    user_name="Test User",
    day_number=1,
    topic="Python Basics",
    technology="Python"
)
print("Test email sent!")
```

Run:
```bash
python test_email.py
```

## Troubleshooting

### Emails Not Sending

1. **Check Configuration**
   - Verify SMTP credentials are correct
   - Ensure `ENABLE_EMAIL_NOTIFICATIONS=true`

2. **Gmail Issues**
   - Use App Password, not regular password
   - Enable 2-Step Verification first
   - Check "Less secure app access" is not blocking

3. **Check Logs**
   ```bash
   # Backend logs will show email sending status
   tail -f backend/logs/app.log
   ```

4. **Test SMTP Connection**
   ```python
   import smtplib
   server = smtplib.SMTP('smtp.gmail.com', 587)
   server.starttls()
   server.login('your-email@gmail.com', 'your-app-password')
   print("Connection successful!")
   server.quit()
   ```

### Emails Going to Spam

1. Add sender email to contacts
2. Mark first email as "Not Spam"
3. Consider using a custom domain with SPF/DKIM records

### Scheduler Not Running

1. Check backend logs for scheduler startup message
2. Verify `ENABLE_EMAIL_NOTIFICATIONS=true`
3. Restart the backend server

## Production Considerations

### 1. Use a Dedicated Email Service
For production, consider using:
- **SendGrid** - 100 emails/day free
- **Mailgun** - 5,000 emails/month free
- **Amazon SES** - Very low cost
- **Postmark** - Reliable transactional emails

### 2. Email Queue
For high volume, implement an email queue:
- Use Celery with Redis
- Use RabbitMQ
- Use AWS SQS

### 3. Rate Limiting
Implement rate limiting to avoid:
- SMTP server blocks
- Spam complaints
- Service quota exhaustion

### 4. Monitoring
Track email metrics:
- Delivery rate
- Open rate
- Bounce rate
- Unsubscribe rate

## Privacy & Compliance

### GDPR Compliance
- Users must opt-in to email notifications
- Provide unsubscribe option in every email
- Store email preferences in database

### CAN-SPAM Compliance
- Include physical address in emails
- Honor unsubscribe requests within 10 days
- Don't use deceptive subject lines

## Future Enhancements

- [ ] User email preferences (opt-in/opt-out)
- [ ] Email frequency settings (daily, weekly, never)
- [ ] Digest emails (weekly summary)
- [ ] Achievement milestone emails
- [ ] Course completion certificates
- [ ] Streak reminder emails
- [ ] Personalized learning tips
- [ ] Community highlights

## Support

For issues or questions about email notifications:
1. Check this documentation
2. Review backend logs
3. Test SMTP connection
4. Create an issue in the repository
