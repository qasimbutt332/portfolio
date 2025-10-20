# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, interactive components, and a clean design.

## Features

- 🎨 Modern and responsive design
- ⚡ Built with Next.js 14 and TypeScript
- 🎭 Smooth animations with Framer Motion
- 📱 Mobile-first responsive design
- 🌙 Dark mode support
- 🚀 Optimized performance
- 📧 Contact form functionality
- 🎯 SEO optimized

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio.

## Customization

### Personal Information
Update the following files to customize with your information:

- `components/Hero.tsx` - Your name, title, and introduction
- `components/About.tsx` - Your about section and skills
- `components/Skills.tsx` - Your technical skills and proficiency levels
- `components/Projects.tsx` - Your project portfolio
- `components/Contact.tsx` - Your contact information and social links

### Styling
- Modify `tailwind.config.js` to customize colors, fonts, and other design tokens
- Update `app/globals.css` for global styles and custom CSS

### Content Sections
Each component is modular and can be easily modified or removed:
- Navigation menu items
- Hero section content
- About section text and skills
- Project showcase
- Contact form and information

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with zero configuration

Your portfolio will be available at `https://your-username.vercel.app`

## File Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Navigation.tsx       # Navigation bar
│   ├── Hero.tsx            # Hero/landing section
│   ├── About.tsx           # About section
│   ├── Skills.tsx          # Skills showcase
│   ├── Projects.tsx        # Projects portfolio
│   ├── Contact.tsx         # Contact form and info
│   └── Footer.tsx          # Footer component
├── public/                  # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## Contributing

Feel free to fork this project and customize it for your own portfolio. If you have suggestions for improvements, please open an issue or submit a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).
