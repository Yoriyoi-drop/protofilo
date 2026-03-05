# AI Portfolio - Pixel Design Theme

A professional portfolio website showcasing AI/ML projects with an agricultural focus, built with Next.js and featuring a unique pixel art design aesthetic.

## Features

- **Pixel Design Theme**: Retro-inspired UI with modern animations
- **AI/ML Focus**: Specialized showcase for artificial intelligence and machine learning projects
- **Agricultural Technology**: Emphasis on crop analysis, disease detection, and farming solutions
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Smooth animations and hover effects using Framer Motion
- **Project Showcase**: Detailed project cards with accuracy metrics and dataset information
- **Skills Display**: Categorized technology skills with progress indicators
- **Research Documentation**: Dataset collection and methodology showcase
- **Contact Form**: Functional contact interface

## Sections

1. **About Me**: Introduction with AI/ML focus and current projects
2. **Skills**: Programming languages, AI frameworks, and tools
3. **Projects**: 6+ AI models with accuracy metrics and GitHub links
4. **Research**: Dataset information and research methodology
5. **Contact**: Professional contact information and collaboration form

## Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom pixel theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Press Start 2P (pixel font) and Space Mono

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Color Theme
The pixel theme uses CSS custom properties defined in `globals.css`:
- `--primary`: #00ff41 (green)
- `--secondary`: #ff00ff (magenta)  
- `--accent`: #00ffff (cyan)
- `--background`: #0f0f23 (dark blue)
- `--card-bg`: #1a1a2e (card background)

### Project Data
Update project information in `ProjectsSection.tsx`:
- Project titles and descriptions
- Technology stacks
- Accuracy metrics
- Dataset information
- GitHub and demo links

### Skills Configuration
Modify skills in `SkillsSection.tsx`:
- Add new skill categories
- Update proficiency levels
- Change technology icons

## Deployment

The portfolio is ready for deployment on:
- Vercel (recommended)
- Netlify
- Any static hosting platform

## Portfolio Structure

This portfolio follows the recommended structure for AI/ML professionals:

- **Strong Projects**: 6 completed AI models with real datasets
- **Technical Depth**: Detailed methodology and accuracy metrics
- **Research Focus**: Emphasis on agricultural technology applications
- **Professional Presentation**: Clean, organized layout with pixel aesthetic
- **GitHub Integration**: Direct links to repositories and documentation

## Design Philosophy

The pixel design theme represents:
- **Retro Innovation**: Combining nostalgic aesthetics with modern AI technology
- **Attention to Detail**: Pixel-perfect implementation reflecting coding precision
- **Standing Out**: Unique visual identity in a sea of generic portfolios
- **Technical Creativity**: Showcasing both technical skills and design sense

## Future Enhancements

- Add 18 more AI models (target: 24 total)
- Implement real-time model demos
- Add blog section for AI tutorials
- Integrate live GitHub stats
- Add dark/light theme toggle
- Implement 3D pixel animations
