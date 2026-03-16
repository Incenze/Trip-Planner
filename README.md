# 🌍 Collaborative Trip Planner

A real-time trip planning app where groups can vote on destinations, split costs, and build itineraries together.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Extract the zip file** to your desired location

2. **Open terminal** in the `trip-planner-setup` folder

3. **Install dependencies**:
```bash
npm install
```

4. **Run the development server**:
```bash
npm run dev
```

5. **Open your browser**:
   - Navigate to `http://localhost:5173`
   - You should see your trip planner!

### If You See Any Errors:

- **"Module not found"**: Run `npm install` again
- **"Port already in use"**: Vite will automatically use a different port (check terminal output)
- **Blank page**: Check browser console (F12) for errors

## ✅ What Works Now (MVP)

- ✅ Add destinations to your trip
- ✅ Vote on destinations (upvote/downvote)
- ✅ Destinations automatically ranked by votes
- ✅ Remove destinations
- ✅ Clean, responsive UI

## 🎯 Roadmap: Next Features to Add

### Phase 1: Persistence (This Week)
**Goal**: Save data so it doesn't disappear on refresh

- [ ] Add localStorage to save destinations
- [ ] Load saved trips on page load
- [ ] Allow editing trip name

**Learning**: Browser storage APIs

### Phase 2: Database & Authentication (Week 2-3)
**Goal**: Make it multi-user

- [ ] Set up Firebase or Supabase account
- [ ] Add user authentication (email/password)
- [ ] Store trips in cloud database
- [ ] Allow trip sharing via link

**Learning**: Firebase/Supabase basics, authentication

### Phase 3: Real-Time Collaboration (Week 4)
**Goal**: Live updates when others make changes

- [ ] Enable real-time listeners
- [ ] Show who's currently viewing the trip
- [ ] Display user names next to actions

**Learning**: Real-time database subscriptions

### Phase 4: Enhanced Features (Week 5-6)
**Goal**: Make it more useful

- [ ] Add Google Maps integration
- [ ] Cost tracking per destination
- [ ] Date/itinerary builder
- [ ] Comments on destinations
- [ ] Image uploads for destinations

**Learning**: External APIs, file uploads

### Phase 5: Polish & Deploy (Week 7-8)
**Goal**: Make it production-ready

- [ ] Responsive mobile design
- [ ] Loading states & error handling
- [ ] Deploy to Vercel/Netlify
- [ ] Custom domain (optional)
- [ ] Write project documentation

**Learning**: Deployment, DevOps basics

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **Database**: Firebase/Supabase (coming soon)
- **Maps**: Google Maps API (coming soon)
- **Deployment**: Vercel/Netlify (coming soon)

## 📚 Learning Resources

### React Basics
- [React Official Tutorial](https://react.dev/learn)
- [Vite Guide](https://vitejs.dev/guide/)

### Firebase Setup (for Phase 2)
- [Firebase Web Getting Started](https://firebase.google.com/docs/web/setup)
- [Firebase Auth Tutorial](https://firebase.google.com/docs/auth/web/start)

### Deployment (for Phase 5)
- [Deploying Vite to Vercel](https://vercel.com/docs/frameworks/vite)
- [Deploying Vite to Netlify](https://docs.netlify.com/frameworks/vite/)

## 💡 Tips for Success

1. **One feature at a time**: Don't try to add everything at once
2. **Commit often**: Use Git to save your progress
3. **Test as you go**: Make sure each feature works before moving on
4. **Ask for help**: Use ChatGPT, Claude, or developer communities when stuck
5. **Document your journey**: Write down problems you solved (great for interviews!)

## 🐛 Common Issues & Solutions

**Tailwind styles not working?**
- Make sure `index.css` imports are at the top of `main.jsx`
- Restart the dev server after changing Tailwind config

**React hooks errors?**
- Check that you're using hooks inside functional components
- Don't call hooks conditionally

**Port already in use?**
- Kill the process on port 5173, or Vite will automatically use another port

## 📝 Next Immediate Steps

1. **Run the app** and play with it
2. **Add localStorage** to persist data (start here!)
3. **Push to GitHub** for version control
4. **Create a Firebase account** (free tier is plenty)

## 🎨 Customization Ideas

- Change the color scheme in `tailwind.config.js`
- Add different destination categories (food, sightseeing, adventure)
- Create trip templates (beach vacation, city tour, road trip)
- Add budget calculator
- Implement packing list feature

## 📸 Screenshots

(Add screenshots once your app is running!)

---

**Built as a portfolio project to demonstrate:**
- React fundamentals
- State management
- Real-time collaboration (coming soon)
- External API integration (coming soon)
- Full-stack development skills

Good luck building! 🚀
