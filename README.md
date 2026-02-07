# 🚗 AutoHub Kenya

**A responsive online car marketplace for Kenya**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Privacy & Compliance](#privacy--compliance)
- [Demo Presentation Guide](#demo-presentation-guide)
- [Screenshots](#screenshots)
- [License](#license)

---

## 📖 About the Project

**AutoHub Kenya** is a capstone project for the Web Development Fundamentals course. It's a frontend-only online marketplace where users can browse vehicles, search and filter listings, and register to buy or sell cars. The project demonstrates HTML, CSS, and JavaScript fundamentals while addressing privacy and ethical considerations specific to Kenya's digital landscape.

### Key Objectives:
✅ Build a responsive, mobile-first website
✅ Implement search and filter functionality with JavaScript
✅ Create a registration form with client-side validation
✅ Use cookies for user identification
✅ Ensure compliance with Kenya's Data Protection Act (2019)
✅ Address ethical considerations for the Kenyan market

---

## ✨ Features

### 🏠 Homepage
- Hero section with call-to-action buttons
- Quick search functionality
- Featured vehicle cards with gradient designs
- "Why Choose Us" section highlighting platform benefits
- Comprehensive footer with contact information

### 🚗 Listings Page
- Browse all available vehicles (15+ listings)
- **Search:** Real-time search by make or model
- **Filter:** By make, price range, and year
- **Sort:** By newest, price (low/high), year (new/old)
- Result count display
- Responsive grid layout (1-3 columns based on screen size)

### 📝 Registration Form
- Personal information (name, email, phone, location)
- Password with strength indicator
- Account type selection (buyer, seller, or both)
- Privacy consent with links to full policy
- Real-time validation for all fields
- Success confirmation screen

### 🔒 Privacy Notice
- Comprehensive privacy policy compliant with Kenya's laws
- References to Data Protection Act (2019)
- User rights explanation (access, rectification, erasure, etc.)
- Data controller and DPO contact information
- Cookie usage explanation

### 🍪 Cookie Management
- Cookie consent banner on first visit
- Session ID generation for user tracking
- Visit timestamp tracking
- User preference storage
- Privacy-compliant implementation

---

## 🛠️ Technologies Used

- **HTML5:** Semantic markup, forms, navigation
- **CSS3:** Flexbox, Grid, Custom Properties, Media Queries, Animations
- **JavaScript (ES6+):** Vanilla JS, DOM Manipulation, Event Handling, Local Storage/Cookies

### No frameworks or libraries used - pure HTML, CSS, and JavaScript!

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Optional: Live Server extension for development

### Installation

1. **Clone or Download the Repository**
   ```bash
   cd capstone
   ```

2. **Open the Project**
   - Open `index.html` in your web browser, or
   - Use a local development server:
     ```bash
     # If you have Python installed
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```

3. **Browse the Website**
   - Homepage: `index.html`
   - Listings: `listings.html`
   - Register: `register.html`
   - Privacy: `privacy-notice.html`

### Testing on Different Devices

**Desktop:**
- Open in browser at full screen (1024px+)

**Tablet:**
- Resize browser to 768px - 1023px, or use browser DevTools

**Mobile:**
- Resize browser to < 768px, or use browser DevTools device emulation

---

## 📁 Project Structure

```
capstone/
│
├── index.html              # Homepage
├── listings.html           # Browse cars page
├── register.html           # Registration form
├── privacy-notice.html     # Privacy policy
│
├── css/
│   └── styles.css          # All styling (responsive, mobile-first)
│
├── js/
│   ├── main.js             # Cookie management, navigation, utilities
│   ├── listings.js         # Search, filter, sort functionality
│   └── register.js         # Form validation and submission
│
├── images/                 # Placeholder for car images
│
├── DOCUMENTATION.md        # 1-page project documentation
└── README.md               # This file
```

---

## 🔒 Privacy & Compliance

### Legal Compliance

This project complies with:
- **Data Protection Act, 2019** (Kenya)
- **Computer Misuse and Cybercrimes Act, 2018** (Kenya)
- **National ICT Policy, 2019** (Kenya)
- **ODPC Guidelines** (Office of the Data Protection Commissioner)

### Privacy Features

✅ **Explicit Consent:** Users must consent to data processing
✅ **Transparency:** Clear privacy notice with user rights
✅ **Data Minimization:** Only essential data collected
✅ **Security:** Password validation, secure cookie settings
✅ **User Rights:** Access, rectification, erasure, portability
✅ **Cookie Consent:** Banner with accept button
✅ **DPO Contact:** Data Protection Officer details provided

### Cookies Used

| Cookie Name | Purpose | Expiry |
|------------|---------|--------|
| `autohub_user_id` | Session identification | 365 days |
| `autohub_last_visit` | Visit timestamp | 30 days |
| `autohub_cookie_consent` | Consent status | 365 days |
| `autohub_pref_*` | User preferences | 365 days |

---

## 🎤 Demo Presentation Guide

### 5-Minute Presentation Structure

#### **Minute 1: Introduction (0:00 - 1:00)**
- **Greeting:** "Good [morning/afternoon], everyone. My name is [Your Name]."
- **Project Overview:** "Today I'll be presenting AutoHub Kenya, an online car marketplace designed for the Kenyan market."
- **Objectives:** "This project demonstrates HTML, CSS, and JavaScript fundamentals while addressing privacy and ethical considerations mandated by Kenya's Data Protection Act."

#### **Minute 2: Homepage Demo (1:00 - 2:00)**
- **Navigate to Homepage**
- **Show Key Features:**
  - "Here's our hero section with clear call-to-action buttons"
  - "Quick search allows users to immediately start looking for cars"
  - "Featured vehicles section displays 6 handpicked cars with gradient backgrounds"
  - "The 'Why Choose Us' section highlights platform benefits including data security"
- **Responsive Design:**
  - Resize browser: "Notice how the layout adapts seamlessly from desktop to tablet to mobile"
  - Show hamburger menu on mobile

#### **Minute 3: Listings & Search Demo (2:00 - 3:00)**
- **Navigate to Browse Cars Page**
- **Demonstrate Search & Filter:**
  - "Users can search by make or model in real-time"
  - Type "Toyota" in search: "See how results update instantly"
  - Apply price filter: "Filter by price range - let's select KSh 1M to 2M"
  - Show year filter: "And filter by year - 2017 to 2019"
  - Demonstrate sort: "Results can be sorted by price or year"
  - Click reset: "The reset button clears all filters"
- **Show Result Count:** "The result count updates dynamically"

#### **Minute 4: Registration & Privacy (3:00 - 4:00)**
- **Navigate to Registration Page**
- **Form Validation Demo:**
  - "The registration form includes comprehensive validation"
  - Try submitting empty form: "Required fields show clear error messages"
  - Type weak password: "Password strength indicator provides real-time feedback"
  - Type valid password: "Strong passwords turn green"
  - Type mismatched passwords: "Confirm password validation ensures accuracy"
  - Enter Kenyan phone number: "Phone validation accepts Kenyan formats like +254 or 07XX"
- **Privacy Compliance:**
  - "Notice the data consent checkbox with link to full privacy policy"
  - "Marketing consent is optional and unchecked by default - no dark patterns"
  - Click Privacy link: "Our privacy notice is comprehensive and references Kenya's Data Protection Act, the Computer Misuse and Cybercrimes Act, and ODPC guidelines"

#### **Minute 5: Privacy & Cookie Management (4:00 - 5:00)**
- **Cookie Consent Banner:**
  - Open browser console (F12)
  - Clear cookies and refresh page
  - "On first visit, users see our cookie consent banner"
  - Click Accept: "User consent is recorded before any cookies are set"
  - Show cookies in console: "Cookies include session ID, visit timestamp, and consent status"
- **Key Privacy Features:**
  - "User rights: access, rectification, erasure, portability"
  - "Data Protection Officer contact provided"
  - "Compliance with Kenya's Data Protection Act (2019)"
  - "No excessive data collection - only essentials"
- **Wrap Up:**
  - "This project demonstrates HTML, CSS, JavaScript fundamentals with privacy and ethics at the forefront"
  - "Thank you! I'm happy to answer any questions."

---

### 🎯 Presentation Tips

✅ **Before Presenting:**
- Clear browser cookies and cache
- Test all functionality beforehand
- Have browser console open (F12) to show cookie management
- Practice the 5-minute timing
- Prepare for potential questions

✅ **During Presentation:**
- Speak clearly and confidently
- Point out specific code examples if asked
- Emphasize privacy and ethical considerations
- Show responsiveness by resizing browser
- Demonstrate failed validation to show error handling

✅ **Potential Questions & Answers:**

**Q: Why didn't you use a framework like React?**
A: The project requirements specified HTML, CSS, and JavaScript fundamentals. Using vanilla JavaScript demonstrates core understanding without framework abstraction.

**Q: How would you implement backend functionality?**
A: I would use Node.js with Express for the API, MongoDB or PostgreSQL for the database, JWT for authentication, and ensure all data is encrypted in transit and at rest.

**Q: Is this GDPR compliant as well?**
A: Yes, Kenya's Data Protection Act (2019) is based on GDPR principles, so most of the same requirements apply (consent, transparency, user rights, etc.).

**Q: How do you handle password security?**
A: Currently, passwords are validated on the frontend for strength. In production, I would hash passwords using bcrypt on the backend before storage, never store plain text passwords, and implement HTTPS.

**Q: What about accessibility?**
A: The site uses semantic HTML, proper form labels, keyboard navigation, and sufficient color contrast. For full accessibility, I would add ARIA labels, screen reader testing, and WCAG 2.1 AA compliance.

---

## 📸 Screenshots

### Desktop View
- **Homepage:** Modern hero section, featured cars, features section
- **Listings:** Grid layout with filters, search, and sort options
- **Registration:** Clean form with validation and privacy notices

### Mobile View
- **Responsive Design:** Single column layout, hamburger menu
- **Touch-Friendly:** Large buttons and inputs optimized for mobile

### Privacy Features
- **Cookie Banner:** Prominent notification on first visit
- **Privacy Notice:** Comprehensive policy with legal references
- **Form Consent:** Clear checkboxes with linked policies

---

## 🎓 Learning Outcomes

This project demonstrates proficiency in:
- ✅ Semantic HTML5 structure
- ✅ Responsive CSS with Flexbox and Grid
- ✅ JavaScript DOM manipulation and event handling
- ✅ Form validation and user feedback
- ✅ Cookie management and local storage
- ✅ Privacy-by-design principles
- ✅ Legal compliance (Kenya's Data Protection Act)
- ✅ Mobile-first design methodology
- ✅ User experience best practices
- ✅ Code organization and maintainability

---

## 📄 License

This is a student project created for educational purposes as part of the Web Development Fundamentals course.

---

## 👨‍💻 Author

**[Your Name]**
- Email: [Your Email]
- Course: Web Development Fundamentals
- Project: Capstone - Simple Online Marketplace

---

## 🙏 Acknowledgments

- **Kenya Data Protection Act (2019)** - For privacy guidelines
- **Office of the Data Protection Commissioner (ODPC)** - For compliance resources
- **MDN Web Docs** - For technical documentation
- **Course Instructors** - For guidance and support

---

## 📞 Contact & Support

For questions about this project:
- **Project Issues:** Review the code and documentation
- **Privacy Concerns:** See [privacy-notice.html](privacy-notice.html)
- **Demo Inquiries:** Contact [Your Email]

---

**⭐ If you find this project helpful, please consider giving it a star!**

---

*Built with ❤️ for the Kenyan market | Compliant with Kenya's Data Protection Act (2019)*
