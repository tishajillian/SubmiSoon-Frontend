# SubmiSoon Frontend

Modern student assessment management system built with React 19, TypeScript, and Tailwind CSS.

**API Version:** v1.3

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+
- Backend API running on `http://localhost:5002`


## ⚙️ Configuration

### Environment Variables

```env
VITE_API_BASE_URL=http://localhost:5002
VITE_MAX_FILE_SIZE=2097152  # 2MB
VITE_ALLOWED_FILE_EXTENSIONS=.doc,.docx,.pdf,.jpg,.jpeg,.png
```

### File Upload Limits
- **Max Size:** 2MB per file
- **Allowed Types:** doc, docx, pdf, jpg, jpeg, png

---

### Installation

```bash
# 1. Install dependencies
npm install

# 2. setup environment file (section above)

# 3. Start development server
npm run dev
```

App runs at: **http://localhost:5173**

### Test Credentials
```
Email: tisha.jillian@binus.ac.id
Password: password2k25
```

---

## 🎯 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19 + TypeScript |
| **Build** | Vite 7 |
| **Styling** | Tailwind CSS + Shadcn/ui |
| **State** | Redux Toolkit + TanStack Query |
| **Forms** | React Hook Form + Zod |
| **Routing** | React Router v7 |

### Manual Testing

Run the app and test:
- ✅ Login/logout flow
- ✅ Dashboard leaderboard
- ✅ Assessment list (incomplete/completed)
- ✅ Assessment dialog (essay, MCQ, file upload)
- ✅ Draft saving
- ✅ Assessment submission
- ✅ File preview/download

---

## 📝 Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npx tsc --noEmit     # Type check
```
---

## 🔧 Common Issues

**"Cannot connect to backend"**
```bash
# Verify backend is running
curl http://localhost:5002

# Check .env has correct URL
cat .env
```

**"Module not found"**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors**
```bash
# Force rebuild
npx tsc -b --force
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [API Contract v1.3](./docs/APICONTRACT_v1.3.md) | Complete API specification |

---

## 🔗 Resources

- [React 19 Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn/ui](https://ui.shadcn.com/)
- [TanStack Query](https://tanstack.com/query/latest)

---

## 📧 Support

**Issues?** Contact:
- tishajillian16@gmail.com
- tisha.jillian@binus.ac.id

---

**Built by Tisha Jillian for BINUS IT Division**
