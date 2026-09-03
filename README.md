# WebCommon

Common utilities and components for game development projects.

## Purpose

WebCommon serves as a **base template repository** that other projects can reference and reuse. Instead of duplicating code, your projects can link directly to the stylesheets, HTML templates, and JavaScript utilities hosted in this repository.

## Repository Structure

```
webcommon/
├── docs/
│   ├── index.html          # Base HTML template
│   └── style.css           # Base stylesheet
├── js/
│   └── scripts.js          # Common JavaScript utilities
└── README.md
```

## How to Use

### Referencing Files from Other Projects

You can reference files from this repository using raw GitHub URLs in your other projects:

#### HTML Template
```html
<link rel="stylesheet" href="https://raw.githubusercontent.com/dmitst/webcommon/main/docs/style.css">
<script src="https://raw.githubusercontent.com/dmitst/webcommon/main/js/scripts.js"></script>
```

#### Direct File URLs

- **HTML**: `https://raw.githubusercontent.com/dmitst/webcommon/main/docs/index.html`
- **CSS**: `https://raw.githubusercontent.com/dmitst/webcommon/main/docs/style.css`
- **JavaScript**: `https://raw.githubusercontent.com/dmitst/webcommon/main/js/scripts.js`

### Using as a Template

1. Clone or reference this repository
2. Copy the files you need into your project
3. Customize the CSS and HTML for your specific use case
4. Link to shared utilities from this repo to keep them synchronized

### Example Usage in Another Project

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Game Project</title>
    <!-- Reference WebCommon styles -->
    <link rel="stylesheet" href="https://raw.githubusercontent.com/dmitst/webcommon/main/docs/style.css">
</head>
<body>
    <h1>Welcome to My Game</h1>
    
    <!-- Reference WebCommon scripts -->
    <script src="https://raw.githubusercontent.com/dmitst/webcommon/main/js/scripts.js"></script>
</body>
</html>
```

## File Contents

### docs/style.css
Base stylesheet with common utility classes and component styles for web games.

### docs/index.html
Base HTML template structure for game projects.

### js/scripts.js
Common JavaScript utilities and helper functions.

## Tips for Maintenance

- Keep this repository updated with improvements and bug fixes
- Document any breaking changes in commit messages
- Other projects referencing these files will always get the latest version from the `main` branch
- If you need stable versions, consider using Git releases/tags

## License

MIT (or your chosen license)
