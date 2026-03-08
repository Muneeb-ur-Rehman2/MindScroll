# MindScroll - A Healthier Social Media Platform

## 🌟 Overview

**MindScroll** is a next-generation social media prototype built with **Next.js** designed for a university strategic planning project. It reimagines social media with a focus on meaningful engagement, reduced addictive scrolling, and improved user well-being.

Unlike traditional social media platforms, MindScroll eliminates engagement metrics that create addictive behaviors and replaces them with features that encourage thoughtful interaction and healthy usage patterns.

---

## 🎯 Core Concept

MindScroll is **not a copy of Instagram**. It's a completely reimagined social experience that prioritizes:

- ✅ Reduced addictive scrolling
- ✅ Meaningful community engagement  
- ✅ Smart content discovery
- ✅ Healthy usage encouragement
- ✅ Toxicity prevention
- ✅ User well-being first

---

## 🚀 Key Unique Features

### 1. **Distraction-Free Mode**
- Hidden like counts and follower metrics
- Reduced visual clutter
- Simplified, calming feed view
- Focus on content, not vanity metrics

### 2. **AI-Powered Toxicity Filter**
- Real-time comment analysis
- Warning popups before posting harmful content
- Suggested "calmer rewrites" of aggressive comments
- Promotes respectful community discussions

### 3. **Interest-Based Micro-Communities**
- Join focused spaces: Coding, Fitness, Books, Study Help, Travel, Gaming, Food, Entrepreneurship
- Community-specific content feeds
- More relevant posts than generic feed
- Discover like-minded people

### 4. **Educational Content Layer**
- Mixed useful/educational posts in feed
- "Learn Something" reaction button
- Save for Later functionality
- Educational value metrics

### 5. **Smart Content Pacing**
- No endless aggressive scrolling
- "Take a Break" reminder cards appear after 8-10 posts
- Encourages healthier usage habits
- Session time tracking in Focus Mode

### 6. **Mood-Based Feed Customization**
- **Learn Mode**: Educational and instructional content
- **Relax Mode**: Calming, informative content
- **Inspire Mode**: Motivational and aspirational posts
- **Connect Mode**: Social and relationship content

### 7. **Advanced Reel Search**
- Search by: topic, keywords, hashtags, audio, location, mood, trending, educational value
- Duration filters (short/medium/long)
- Community-specific reel discovery
- Smart sorting (newest, trending, popular, educational)

### 8. **Transparent Recommendations**
- **"Why am I seeing this?"** button on every post
- Shows reason: "You liked coding content" or "Trending in fitness community"
- Builds user trust through transparency

### 9. **Focus Mode**
- Completely distraction-free experience
- No notifications, no autoplay
- Clean, minimal UI
- Curated high-quality content only
- Session timer tracks focus time

### 10. **Save by Purpose**
Organized collection folders:
- 📚 Learn Later
- ✨ Inspiration
- 📖 Recipes
- 💪 Fitness
- ✈️ Travel
- Custom collections with emojis

### 11. **Community-First Discovery**
- Discover posts through communities and interests
- Less emphasis on influencers
- More emphasis on relevant expertise

---

## 📱 Pages & Screens

### 1. **Home Feed** (`/`)
- Multi-mode feed selector (All, Friends, Communities, Learning, Suggested)
- Post cards with reactions (Helpful, Learned, Inspired)
- Break reminder cards every 8 posts
- Recommendation transparency
- No engagement metrics
- Clean, minimal design

### 2. **Reels Explore** (`/reels`)
- Advanced search bar
- Filter chips (Learn, Relax, Inspire, Connect)
- Advanced filters: Topics, Duration, Sort options
- Mobile-first grid layout
- Trending badges
- Educational value ratings

### 3. **Communities** (`/communities`)
- Search communities by name/description
- Browse joined and recommended communities
- Join/leave functionality
- Member count and post statistics
- Color-coded with emojis

### 4. **User Profile** (`/profile/[id]`)
- Profile header with avatar and stats
- Edit Profile button
- Posts and Saved tabs
- Connection actions
- Follow/Unfollow

### 5. **Create Post** (`/create`)
- Post content editor
- Category selector (Friends, Communities, Learning)
- Preview before posting
- Tips for meaningful engagement
- Category-based visibility

### 6. **Focus Mode** (`/focus-mode`)
- Session timer
- Focus settings (hide metrics, disable comments, etc.)
- Pause/Resume session
- Curated high-quality feed only
- No notifications

### 7. **Collections** (`/collections`)
- Create custom collections
- Pre-made collections with emojis
- Organize saves by purpose
- View saved posts in each collection
- Folder-based organization

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons (Feather Icons)
- **Components**: Reusable React components
- **Images**: Next.js Image component with Unsplash integration

---

## 📂 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home feed
│   ├── reels/page.tsx          # Reels explore
│   ├── communities/page.tsx    # Communities discovery
│   ├── profile/[id]/page.tsx   # User profile
│   ├── create/page.tsx         # Create post
│   ├── focus-mode/page.tsx     # Focus mode
│   └── collections/page.tsx    # Saved collections
│
├── components/
│   ├── common/
│   │   ├── Header.tsx
│   │   └── BottomNav.tsx
│   ├── feed/
│   │   ├── PostCard.tsx
│   │   ├── CommentWarningPopup.tsx
│   │   ├── BreakReminderCard.tsx
│   │   └── CommunityCard.tsx
│   └── reels/
│       ├── ReelCard.tsx
│       ├── ReelDetailModal.tsx
│       └── ReelSearch.tsx
│
├── types/
│   └── index.ts                # TypeScript interfaces
│
└── data/
    └── sampleData.ts           # Dummy data
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Navigate to project
cd socialmedia

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

---

## 🎨 Key Components

### PostCard
- Author info with verification badge
- Category badge
- Reactions: Helpful, Learned, Inspired (NOT likes)
- Recommendation transparency
- No engagement metrics

### ReelCard
- Grid-based layout
- Educational value rating
- Trending badges
- Advanced search integration

### CommunityCard
- Join/Leave functionality
- Member statistics
- Color-coded communities

### BottomNav
- Mobile-optimized navigation
- 5 main sections: Home, Reels, Communities, Collections, Profile

### CommentWarningPopup
- AI toxicity detection
- Suggests calmer rewrites
- Educational approach

---

## 📊 Features Implementation

✅ **11 Unique Features**
✅ **9 Complete Pages/Screens**
✅ **8 Reusable Components**
✅ **Realistic Dummy Data**
✅ **Mobile-First Design**
✅ **TypeScript Type Safety**
✅ **Tailwind CSS Styling**
✅ **Next.js App Router**

---

## 🎓 Use Case: University Project

Perfect for:
- HCI Research on reducing social media addiction
- Product Strategy analysis
- UX/UI Design portfolio
- Business Model Innovation
- Tech Innovation showcase

---

## 📝 Notes

- **Frontend Prototype**: React/Next.js only
- **Dummy Data**: All content is sample data
- **No Backend**: Ready for API integration
- **Responsive Design**: Works on all screen sizes
- **Production Ready**: Can be deployed immediately

---

**MindScroll: Where Social Media Respects Your Time** ⏰✨
