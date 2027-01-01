# 🔑 HTML Login Form

A clean, dark **login form template** built with plain **HTML, CSS and a little JavaScript**. 🎨 A translucent glass-style card sits between two glowing gradient circles, with smooth hover effects and a layout that adapts from wide desktops down to small phones. 📱

No build step, no frameworks, no dependencies: open `index.html` and it works. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Responsive-Yes-success.svg?style=for-the-badge" alt="Responsive">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🪟 **Glass-style card:** a semi-transparent form panel with a soft border and a deep shadow.
- 🔵🟠 **Two gradient circles** (blue and orange) behind the card for a modern look.
- 👤 **Username and password fields** with placeholders, a masked password input and browser autofill hints.
- ✅ **Inline validation:** empty or too-short fields (username 3+, password 6+ characters) get a red outline and a clear message; valid input shows a green demo welcome.
- 🖱 **Hover effects:** the Login button flips from white to black, and the social buttons light up.
- 🔗 **Google and Facebook buttons** (real, keyboard-focusable buttons) ready to be wired to your own sign-in flow.
- 📱 **Responsive layout** with breakpoints at 520 px, 380 px and 330 px.
- 🔤 **Poppins font** from Google Fonts.
- 🪶 **Tiny footprint:** one HTML file, one CSS file and one small script.

## 📸 Screenshots

### 💻 Desktop

| Default | Filled in, Login button hovered |
| :---: | :---: |
| ![Desktop](./screenshots/desktop.webp) | ![Desktop, filled in with the button hovered](./screenshots/desktop-filled-hover.webp) |

| Empty submit | Password too short |
| :---: | :---: |
| ![Desktop, empty submit error](./screenshots/desktop-error-empty.webp) | ![Desktop, short password error](./screenshots/desktop-error-short.webp) |

| Valid submit | Google button clicked |
| :---: | :---: |
| ![Desktop, success message](./screenshots/desktop-success.webp) | ![Desktop, Google button message](./screenshots/desktop-google.webp) |

| Facebook button hovered | Tablet (768 px) |
| :---: | :---: |
| ![Desktop, Facebook button hovered](./screenshots/desktop-social-hover.webp) | ![Tablet](./screenshots/tablet.webp) |

### 📱 Mobile

| 390 px | 390 px, filled in | 390 px, valid submit |
| :---: | :---: | :---: |
| ![Mobile](./screenshots/mobile.webp) | ![Mobile, filled in](./screenshots/mobile-filled.webp) | ![Mobile, success message](./screenshots/mobile-success.webp) |

| 390 px, empty submit | 360 px |
| :---: | :---: |
| ![Mobile, error message](./screenshots/mobile-error.webp) | ![Small mobile](./screenshots/mobile-small.webp) |

## 🧭 How to Use

1. Open the page and type a username and a password, then press **Login**.
2. The demo only validates in the browser and sends nothing. To use it for real, replace the success branch in `src/js/main.js` with a request to your login endpoint (or drop the script and set the form's `action`).
3. Hook the Google and Facebook buttons up to your OAuth provider, or remove them.
4. Tweak colours, sizes and breakpoints in `src/css/style.css`.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/html-login-form.git
cd html-login-form
```

Open `index.html` in your browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 🗂 Structure

```
html-login-form/
├── index.html          # the login form markup
├── favicon.ico
├── src/
│   ├── css/
│   │   └── style.css   # layout, glass card, gradients, breakpoints
│   └── js/
│       └── main.js     # client-side validation and demo messages
├── screenshots/        # images used in this README
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 **HTML5:** semantic form with labelled inputs.
- 🎨 **CSS3:** flexbox, gradients, transitions and media queries. No framework.
- ⚙️ **Vanilla JavaScript:** validation and status messages, no libraries.

## 🤝 Contributing

Contributions are welcome! 💡 A few ideas:

- 👁 a show/hide password toggle;
- 📝 a matching sign-up form;
- 🌗 a light theme variant.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit, push and open a pull request.

## 📄 License

[MIT](LICENSE) © 2026 Iqbolshoh Ilhomjonov.

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
