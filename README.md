# Personal Web Development & Design Portfolio

A responsive personal portfolio built as a static website. It presents web design, development, programming, and interface-design coursework through project summaries, screenshots, galleries, and external project links.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Project work represented in the portfolio also includes WordPress, PHP, MySQL, Python, Streamlit, and Figma

The portfolio site itself has no package manager, build step, or runtime framework dependency.

## Website sections

- Home
- About Me
- Projects
- Skills & Tools
- AI Tools & Development Workflow
- Resume
- Contact

## Featured projects

The project section contains ten entries:

1. **Forever Paws Animal Rescue** — a fictional team-created WordPress capstone, with screenshots of the site.
2. **Virtual Design Lab** — a multi-screen Figma prototype.
3. **Local Marketplace Finder** — desktop and mobile Figma prototype screens.
4. **Cosmic Archive** — a visual design system and linked HTML microinteraction lab.
5. **Monster Ultra Razz Rush** — a marketing and product-development concept with a presentation PDF.
6. **JavaScript Calculator** — an interactive calculator and code screenshots.
7. **Python Text File Analyzer** — a file-analysis project with code and text examples.
8. **Streamlit Study Planner** — an application interface and supporting code screenshot.
9. **Animation Testing Site** — SVG, CSS, and Canvas animation examples.
10. **Game Design Hub** — a responsive game-design site with page and code screenshots.

Project screenshots and documents are kept in the existing asset folders. The project cards and galleries load these with relative paths.

## Assignment 7 draft specification

Place the draft specification file in the `files/` folder. The folder currently contains only a placeholder so Git tracks it; after adding your file, stage, commit, and push the new file to include it in the GitHub repository.

## AI Tools & Development Workflow

The portfolio describes the use of ChatGPT, GitHub Copilot, and Figma Make for brainstorming, learning, coding support, and design exploration. It also explains review and testing practices for responsible AI use.

## View locally

From the project directory, start Python's built-in static file server:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. This local address is only for previewing on your computer; it is not the published website URL.

## Publish with GitHub Pages

1. Push the complete project to a GitHub repository.
2. In the repository, open **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. After deployment completes, GitHub Pages will show the live site URL. A project site usually follows `https://<github-username>.github.io/<repository-name>/`.

The site uses relative asset paths and can be served from a repository subdirectory.

## Known asset limitation

`project-images/cosmic-archive/microinteraction-lab.html` references `microinteraction-lab.css`, but that stylesheet is not present in the supplied project files. The linked demo may therefore appear unstyled until its stylesheet is added.
