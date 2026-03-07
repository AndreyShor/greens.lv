# Greens.lv E-commerce Platform

A custom-built, multilingual e-commerce website for the innovative dietary supplement brand, **Greens**. This platform provides automated localization, interactive features, and a fully integrated checkout system using the Paysera payment gateway.

## Features

- **Multilingual Support**: Available in Latvian (LV), Russian (RU), and English (EN) with automatic language detection via cookies.
- **Dynamic Content**: Uses Pug templating combined with local JSON files for seamless internationalization.
- **Payment Processing**: Integrated Paysera API handling successful transactions and cancellations.
- **Mailing Integration**: Automated email confirmations using Nodemailer.
- **Responsive Styling**: Crafted with Sass (SCSS) and compiled on the fly in development mode.
- **Secure Connections**: Uses Greenlock-Express for automatic SSL certificates in production.

## Technology Stack

- **Backend Context:** Node.js, Express.js
- **Templating Engine:** Pug
- **Styleships:** node-sass-middleware
- **Key Modules:** paysera-nodejs, nodemailer, greenlock-express, morgan, body-parser

## File Structure

```
greens.lv/
├── bin/
│   └── www             # Express executable startup script
├── public/             # Static assets (images, fonts, Sass, JS, Favicon)
├── server/
│   ├── localization/   # Translation JSON files (lv, ru, en)
│   ├── routes/         # Express routing controllers
│   └── views/          # Pug templates and UI layouts
├── utils.js            # General utilities and helpers
├── package.json        # Project metadata and dependencies
└── app.js              # Express app configuration and main middleware setup
```

## Getting Started

### Prerequisites

Ensure you have **Node.js** (v12 or higher recommended based on dependencies) installed, as well as `npm`.

### Installation

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/AndreyShor/greens.lv.git
   ```

2. Navigate into the project directory:
   ```bash
   cd greens.lv
   ```

3. Install project dependencies:
   ```bash
   npm install
   ```

### Running the Application

* **Development Mode** 
  Starts the application with `nodemon` for auto-reloading and enables SCSS source maps.
  ```bash
  npm run dev
  ```

* **Production Mode**
  Runs the application in production mode using Node.
  ```bash
  npm run prod
  ```

* **Production with Forever**
  Runs the server using the `forever` daemon.
  ```bash
  npm run start
  ```

## License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).
