# LAKSHMIPRASANTH G - Personal Portfolio

A modern, responsive personal portfolio website showcasing my skills, projects, and experience as a Software Engineer and Data Analyst Enthusiast.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark Mode**: Toggle between light and dark themes with smooth transitions
- **Typing Animation**: Dynamic typing effect in the hero section
- **Smooth Scrolling**: Seamless navigation between sections
- **Contact Form**: Working contact form with PHP backend
- **Project Showcase**: Detailed project gallery with filtering options
- **Skills Visualization**: Animated skill bars and professional skills display
- **Timeline**: Interactive education and experience timeline
- **Modern UI/UX**: Clean, modern design with smooth animations

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Poppins)
- **Backend**: PHP (for contact form)
- **Data**: JSON for project information

## 📁 Project Structure

```
portfolio/
├── index.html                 # Main homepage
├── projects.html             # Projects page
├── resume.pdf               # Resume download
├── css/
│   ├── style.css           # Main stylesheet
│   └── dark-mode.css       # Dark mode styles
├── js/
│   ├── main.js             # Main JavaScript functionality
│   ├── typing-animation.js # Typing effect implementation
│   └── dark-mode-toggle.js # Dark mode functionality
├── assets/
│   ├── images/             # Image assets
│   └── icons/              # Icon assets
├── data/
│   └── projects.json       # Project data
├── mailer/
│   └── send-mail.php       # Contact form backend
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A web server (Apache/Nginx) for PHP functionality
- Modern web browser
- Code editor (VS Code recommended)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Set up web server**
   - For local development, you can use XAMPP, WAMP, or MAMP
   - Place the project folder in your web server's document root

3. **Configure email (Optional)**
   - Update the email address in `mailer/send-mail.php`
   - Configure your server's mail settings

4. **Customize content**
   - Update personal information in `index.html`
   - Add your projects to `data/projects.json`
   - Replace placeholder images in `assets/images/`
   - Add your resume as `resume.pdf`

### Running the Project

1. **Local Development**
   - Start your web server
   - Navigate to `http://localhost/portfolio`

2. **Static Hosting**
   - Upload files to your web hosting service
   - Ensure PHP is enabled for contact form functionality

## 📄 Customization

### Personal Information
Update the following in `index.html`:
- Name and title in the hero section
- Contact information
- Social media links
- About me content
- Skills and experience

### Projects
Edit `data/projects.json` to add/modify projects:
```json
{
  "id": 1,
  "title": "Project Title",
  "description": "Project description",
  "technologies": ["Tech1", "Tech2"],
  "image": "path/to/image.jpg",
  "liveLink": "https://example.com",
  "githubLink": "https://github.com/username/repo"
}
```

### Styling
- Modify colors in CSS custom properties (`:root` section)
- Update fonts by changing Google Fonts imports
- Customize animations and transitions

### Contact Form
The contact form uses PHP for backend processing. To customize:
1. Update recipient email in `mailer/send-mail.php`
2. Modify email template in the same file
3. Add additional validation or spam protection

## 🎨 Color Scheme

### Light Mode
- Primary: #3498db (Blue)
- Secondary: #2c3e50 (Dark Blue)
- Accent: #e74c3c (Red)
- Background: #ffffff (White)
- Text: #333333 (Dark Gray)

### Dark Mode
- Primary: #3498db (Blue)
- Secondary: #ecf0f1 (Light Gray)
- Accent: #e74c3c (Red)
- Background: #1a1a1a (Dark)
- Text: #ecf0f1 (Light Gray)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## ✨ Features in Detail

### Typing Animation
- Dynamic typing effect in hero section
- Multiple rotating phrases
- Customizable speed and words

### Dark Mode
- System preference detection
- Manual toggle with localStorage persistence
- Smooth theme transitions
- Icon changes based on theme

### Smooth Scrolling
- Navigation link smooth scrolling
- Section-based active link highlighting
- Mobile-friendly navigation

### Contact Form
- Client-side validation
- Server-side PHP processing
- Email notifications
- Success/error feedback

## 🔧 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 📈 Performance Optimizations

- Optimized images and assets
- Minimal external dependencies
- Efficient CSS and JavaScript
- Lazy loading for animations

## 🤝 Contributing

If you'd like to contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Contact

**LAKSHMIPRASANTH G**
- Email: lp589304@gmail.com
- Phone: +91 6383118447
- Location: Pernambut, Vellore, Tamil Nadu

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Inspiration from modern portfolio designs
- Open source community for various techniques and best practices

---


