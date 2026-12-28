# Creative Design Portfolio

A responsive portfolio website for a freelance graphic designer, video designer, and web designer. The project uses plain HTML, CSS, and JavaScript, with no build tools or package dependencies.

## Features

- Responsive navigation with a mobile menu
- Portfolio project category filters
- Three video portfolio examples
- One-at-a-time video playback
- Interactive home-page heading
- Contact form with loading and status states
- Sample post loaded from an external API
- Keyboard focus styles and reduced-motion support
- Accessible navigation, form feedback, and status messages

## Project Structure

```text
Second_attempt/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
|-- img/
|   |-- graphic-design.svg
|   |-- video-design.svg
|   `-- web-design.svg
`-- video/
    |-- Audio_visuel_1.webm
    |-- Audio_visuel_2.webm
    `-- Audio_visuel_3.webm
```

## Getting Started

No installation is required.

1. Open `index.html` directly in a modern browser.
2. For more reliable testing of browser APIs and external requests, serve the folder with a local development server.

For example, with Python installed:

```powershell
cd "D:\Coursera kursevi\0 Full-stack Developer\3 Introducing in WEB Development\5 Using MC ti write HTML, CSS and JS code\Second_attempt"
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

Visual Studio Code users can also use the Live Server extension.

## Page Sections

- **Home:** Welcome content and an interactive button.
- **About Me:** Graphic design, video design, and web design portfolio categories with filter controls.
- **Server Data:** A sample post fetched from JSONPlaceholder.
- **Contact:** A contact form submitted through FormSubmit.

## Technologies

- HTML5
- CSS3 with Flexbox and custom properties
- Vanilla JavaScript
- Google Fonts
- FormSubmit
- JSONPlaceholder

## External Services

The contact form sends requests to FormSubmit and the Server Data section requests a post from JSONPlaceholder. These services require an internet connection.

FormSubmit may require initial email verification before forwarded contact messages are delivered. The submission endpoint in `script.js` and the form action in `index.html` must contain the same destination email address.

## Customization

- Update page content and section links in `index.html`.
- Change colors and layout styles in `style.css`.
- Update interactions and API requests in `script.js`.
- Replace poster images in `img/` and portfolio clips in `video/`.
- Update the copyright text and destination email before publishing.

## Browser Support

Use a current browser with JavaScript enabled. The site uses modern features such as `FormData`, `fetch`, `Object.fromEntries`, CSS custom properties, and Flexbox.
