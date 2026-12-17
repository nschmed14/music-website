# Noah Schmedding - Saxophonist & Developer Portfolio

> **Portfolio Statement:** This repository contains the source code for my personal artist website. I built this project to showcase my skills as a developer and my work as a musician. If you are a potential employer, you should hire me, I do great work!

**© 2025 Noah Schmedding. All rights reserved. Unauthorized use, reproduction, or distribution is strictly prohibited.**

## 🚀 Live Website

The production version is exclusively deployed at: [https://noahsax.com](https://noahsax.com)

## 🛠️ Technical Stack

*   **Frontend:** React 19 with React Router DOM v7
*   **Styling:** Tailwind CSS v3 with a custom dark-and-gold theme (Ringbearer + EB Garamond)
*   **Animations:** Framer Motion, SVG mask stroke animation (gold signature), canvas ember particles, cursor-following light
*   **Integrations:** EmailJS (via Cloudflare Worker), reCAPTCHA v3, YouTube embeds
*   **Build Tool:** Vite
*   **Deployment:** Cloudflare Workers (static assets + contact API in `worker/`, config in `wrangler.jsonc`)

## 💻 Development

To run this project locally:

1.  Clone the repository:
    ```bash
    git clone https://github.com/nschmed14/music-website.git
    cd music-website
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables:
    *   Copy the example file: `cp .env.example .env.local`
    *   Obtain your own API keys for [EmailJS](https://www.emailjs.com/) and [Google reCAPTCHA](https://www.google.com/recaptcha/admin/) and add them to the `.env.local` file.
4.  Start the development server:
    ```bash
    npm start
    ```
5.  To add or replace gallery photos, put the originals in `images-src/photos/` and run `npm run optimize-images -- photos`.

## ⚖️ Intellectual Property & Usage Restrictions

This repository exists for portfolio demonstration purposes only.

### **Permitted Use:**
*   Viewing this code for educational purposes or to evaluate my technical skills for potential employment.

### **Prohibited Use (Without Explicit Written Permission):**
*   Copying, modifying, or redistributing any code or assets.
*   Using this codebase as a template for other projects.
*   Deploying this site or derivatives for any purpose.
*   Commercial use of any kind.
*   Claiming authorship or ownership of any component.

By accessing this code, you acknowledge and agree to these restrictions.

## 📞 Licensing & Contact

This work is protected under copyright law. All rights are reserved by Noah Schmedding.

For licensing inquiries, collaboration requests, or to discuss opportunities:

*   **Email:** naschmedding@gmail.com
*   **Website:** [noahsax.com/contact](https://noahsax.com/contact)