# Inkly Frontend

A modern, responsive React application for converting photos into cartoon-style images using AI.

## 🚀 Features

- **Modern UI Design**: Clean interface with gradient accents and smooth animations
- **Responsive Layout**: Works seamlessly on mobile, tablet, and desktop
- **React Router**: Navigation between Home, Upload, History, and About pages
- **Drag & Drop Upload**: Easy image upload with drag-and-drop support
- **Image Preview**: Side-by-side comparison of original and cartoonified images
- **History Page**: View previously processed images
- **Tailwind CSS**: Utility-first styling with custom components

## 📁 Project Structure

```
cartoon-ai-frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Footer.jsx
│   │   └── common/
│   │       └── StepCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Upload.jsx
│   │   ├── History.jsx
│   │   └── About.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

## 🛠️ Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd cartoon-ai-frontend
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The build files will be in the `dist` folder.

## 🔌 Backend Integration

To connect your ML model backend:

### Upload Page (src/pages/Upload.jsx)

Replace the `handleCartoonize` function with your API call:

```javascript
const handleCartoonize = async () => {
  setIsProcessing(true);

  try {
    const formData = new FormData();
    formData.append("image", uploadedImageFile);

    const response = await fetch("YOUR_API_ENDPOINT", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setCartoonImage(data.cartoonImageUrl);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    setIsProcessing(false);
  }
};
```

### History Page (src/pages/History.jsx)

Replace the mock data with actual API call:

```javascript
useEffect(() => {
  fetch("YOUR_API_ENDPOINT/history")
    .then((res) => res.json())
    .then((data) => setHistory(data));
}, []);
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

### Styling

All components use Tailwind CSS classes. Modify classes directly in component files.

## 📚 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **React Router DOM v6** - Routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 📧 Contact

For questions or support, reach out to hello@Inkly.com

---

Built with ❤️ using React and Tailwind CSS
