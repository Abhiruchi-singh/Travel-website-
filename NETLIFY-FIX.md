# Netlify pe deploy fail ho to yeh check karo

## Pehle GitHub pe dekho — kaun sa structure hai?

### Structure A (recommended)
```
repo/
├── netlify.toml
├── client/
│   ├── package.json
│   └── src/
```
**Netlify settings:**
- Base directory: `client`
- Build command: `npm install && npm run build`
- Publish directory: `dist`

### Structure B (sirf client folder upload kiya)
```
repo/
├── package.json
├── src/
├── public/
```
**Netlify settings:**
- Base directory: *(khali)*
- Build command: `npm install && npm run build`
- Publish directory: `dist`

---

## 100% kaam karne wala tareeka (Drag & Drop)

1. Apne computer pe PowerShell kholo:
```powershell
cd "C:\Users\RADHA KRISHNA SINGH\OneDrive\Desktop\Travel website\client"
npm install
npm run build
```

2. Browser mein jao: https://app.netlify.com/drop

3. Is folder ko drag karo:
   `Travel website\client\dist`

4. Site turant live ho jayegi!

---

## Deploy log mein common errors

| Error | Fix |
|-------|-----|
| `package.json not found` | Base directory galat hai — Structure A/B dekho |
| `dist does not exist` | Publish = `dist` likho, `client/dist` mat likho |
| `tsc: not found` | Build command = `npm install && npm run build` |
| `Node version` | Environment → NODE_VERSION = `20` |
