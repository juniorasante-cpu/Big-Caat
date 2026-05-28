# Task Manager 📋

A feature-rich, fully functional task management application built with HTML, CSS, and JavaScript with local storage persistence.

## Features

### Core Functionality
- ✅ **Add Tasks** - Create new tasks with title, priority, category, and due date
- ✅ **Mark Complete** - Check off tasks as you complete them
- ✅ **Delete Tasks** - Remove individual tasks
- ✅ **Edit Tasks** - Modify task details
- ✅ **Clear Completed** - Remove all completed tasks at once
- ✅ **Delete All** - Clear entire task list (with confirmation)

### Organization & Filtering
- 🔍 **Search** - Find tasks by text search
- 🏷️ **Categories** - Organize tasks by Work, Personal, Shopping, Health, Other
- 📊 **Priority Levels** - Set High, Medium, or Low priority for each task
- 📅 **Due Dates** - Assign and view due dates for tasks
- 🎯 **Smart Filters**:
  - All Tasks
  - Active Tasks
  - Completed Tasks
  - High Priority Only

### Sorting Options
- 📆 **Date Added** - Most recent first
- 📅 **Due Date** - By deadline
- ⭐ **Priority** - High to Low
- 🔤 **Alphabetical** - A to Z

### User Interface
- 📊 **Statistics Dashboard** - Display total, completed, active, and high priority tasks
- 🎨 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🎯 **Visual Priority Indicators** - Color-coded left borders for task priorities
- ⏰ **Smart Date Display** - Shows "Today", "Tomorrow", or specific dates
- ⚠️ **Overdue Indicator** - Highlights tasks past their due date

### Data Management
- 💾 **Local Storage** - All tasks are automatically saved to browser storage
- 📤 **Export Tasks** - Download tasks as JSON file
- 🔄 **Persistent Data** - Tasks remain even after closing the browser
- 📢 **Toast Notifications** - Visual feedback for all actions

## Project Structure

```
big-caat/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling and responsive design
├── script.js       # Application logic and functionality
└── README.md       # This file
```

## Getting Started

### Quick Start
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start managing your tasks!

### No Installation Needed
This is a pure HTML/CSS/JavaScript application. Simply open the HTML file in any modern web browser.

## How to Use

### Adding a Task
1. Enter your task description in the input field
2. Select priority level (Low, Medium, High)
3. Choose a category (Work, Personal, Shopping, Health, Other)
4. Optionally set a due date
5. Click "Add Task" button

### Managing Tasks
- **Complete a Task**: Check the checkbox next to the task
- **Delete a Task**: Click the trash icon (🗑️)
- **View Task Details**: Hover over a task to see all information
- **Search**: Use the search box to filter tasks by text

### Filtering & Sorting
1. Use filter buttons to show: All, Active, Completed, or High Priority
2. Select a category to view only tasks in that category
3. Choose sorting option: Date Added, Due Date, Priority, or Alphabetical

### Bulk Actions
- **Clear Completed**: Remove all completed tasks
- **Export Tasks**: Download all tasks as JSON file
- **Delete All**: Remove all tasks (confirmation required)

### Dark Mode
- Click the moon/sun icon (🌙/☀️) in the header to toggle dark mode
- Your preference is saved to local storage

## Technical Details

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

### Local Storage
- Tasks are stored in browser's localStorage
- Data persists even after closing the browser
- Each browser/device has its own task storage

### Features Breakdown

#### Task Object Structure
```javascript
{
  id: timestamp,
  text: "Task description",
  priority: "high|medium|low",
  category: "work|personal|shopping|health|other",
  dueDate: "YYYY-MM-DD",
  completed: true|false,
  dateAdded: "ISO date string"
}
```

#### CSS Variables
- Easy to customize colors by modifying CSS variables in `:root`
- Separate dark mode color scheme
- Smooth transitions throughout the app

#### JavaScript Class
- `TaskManager` class handles all application logic
- Event delegation for efficient DOM handling
- Modular methods for each functionality
- Clean separation of concerns

## Customization

### Change Color Scheme
Edit the CSS variables in the `:root` section of `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #ec4899;
    /* ... more variables ... */
}
```

### Add New Categories
Update the category select in `index.html` and adjust styles as needed

### Modify Priority Levels
Edit the priority dropdown and adjust related CSS

## Future Enhancements

- 📝 **Task Reminders** - Desktop or email notifications
- 🔄 **Recurring Tasks** - Set tasks to repeat daily/weekly/monthly
- 🏆 **Gamification** - Points, badges, and streaks
- 👥 **Collaboration** - Share task lists with others
- ☁️ **Cloud Sync** - Sync tasks across devices
- 📊 **Analytics** - Task completion statistics and charts
- 🎨 **Custom Themes** - More color scheme options
- 🔊 **Audio Notifications** - Sound alerts for due tasks

## Tips & Tricks

1. **Keyboard Shortcuts**: Consider adding keyboard shortcuts in future versions
2. **Bulk Edit**: Add ability to select multiple tasks for batch operations
3. **Recurring Tasks**: Implement daily/weekly/monthly recurring tasks
4. **Tags**: Add custom tags for more flexible organization
5. **Time Blocking**: Add time slots for better scheduling

## Troubleshooting

### Tasks Not Saving
- Check if local storage is enabled in your browser
- Ensure you have enough storage space available
- Clear browser cache if having persistent issues

### Dark Mode Not Persisting
- Check if cookies/storage are being cleared on browser close
- Try enabling "Remember settings" in browser preferences

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests with improvements!

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Start managing your tasks efficiently today! 📋✨**