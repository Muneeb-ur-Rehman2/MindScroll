# MindScroll - Technical Architecture

## Project Overview

**MindScroll** is a modern Next.js social media prototype demonstrating healthier social media design principles. This document covers the technical implementation.

---

## Stack Overview

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Icons** | React Icons (Feather set) |
| **Image Handling** | Next.js Image component |
| **Image Provider** | Unsplash (via URL) |
| **State Management** | React hooks (useState) |
| **Deployment Ready** | Vercel (optimized) |

---

## Architecture

### Application Structure

```
MindScroll/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx               # Root layout
│   │   ├── page.tsx                 # Home feed
│   │   ├── globals.css              # Global styles
│   │   │
│   │   ├── reels/
│   │   │   └── page.tsx             # Reels feed with search
│   │   │
│   │   ├── communities/
│   │   │   └── page.tsx             # Community browser
│   │   │
│   │   ├── profile/
│   │   │   └── [id]/
│   │   │       └── page.tsx         # Dynamic profile pages
│   │   │
│   │   ├── create/
│   │   │   └── page.tsx             # Post creation
│   │   │
│   │   ├── focus-mode/
│   │   │   └── page.tsx             # Distraction-free mode
│   │   │
│   │   └── collections/
│   │       └── page.tsx             # Saved collections
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.tsx           # Top navigation (11 lines)
│   │   │   └── BottomNav.tsx        # Mobile bottom navbar
│   │   │
│   │   ├── feed/
│   │   │   ├── PostCard.tsx         # Post rendering component
│   │   │   ├── CommentWarningPopup.tsx  # AI toxicity warning
│   │   │   ├── BreakReminderCard.tsx    # Break reminder UI
│   │   │   └── CommunityCard.tsx    # Community card grid
│   │   │
│   │   └── reels/
│   │       ├── ReelCard.tsx         # Reel grid item
│   │       ├── ReelDetailModal.tsx  # Expanded reel view
│   │       └── ReelSearch.tsx       # Advanced search interface
│   │
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   │
│   └── data/
│       └── sampleData.ts            # Dummy data (users, posts, reels, etc.)
│
├── public/                           # Next.js default assets
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS config
├── postcss.config.mjs                # PostCSS config
├── eslint.config.mjs                 # ESLint rules
├── README.md                         # Main documentation
├── QUICK_START.md                    # User guide
├── FEATURES.md                       # Feature breakdown
└── ARCHITECTURE.md                   # This file
```

---

## Type System

### Core Models (TypeScript)

```typescript
// User - Represents app users
interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  isVerified: boolean;
}

// Post - Feed content
interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  timestamp: Date;
  category: 'friends' | 'communities' | 'learning' | 'suggested';
  community?: string;
  reactions: {
    helpful: number;
    learned: number;
    inspired: number;
  };
  comments: Comment[];
  savedCount: number;
  educationalValue?: number;
  reasonForRecommendation?: string;
}

// Reel - Video content
interface Reel {
  id: string;
  author: User;
  videoUrl: string;
  thumbnail: string;
  title: string;
  description: string;
  duration: number;
  topic: string;
  mood: 'relax' | 'learn' | 'inspire' | 'connect';
  hashtags: string[];
  location?: string;
  audio?: string;
  views: number;
  timestamp: Date;
  isTrending: boolean;
  educationalValue?: number;
  communityTag?: string;
}

// Community - Interest groups
interface Community {
  id: string;
  name: string;
  icon: string;
  description: string;
  memberCount: number;
  postsCount: number;
  isJoined: boolean;
  color: string; // Gradient CSS
}
```

---

## Component Architecture

### Component Hierarchy

```
Layout
├── Header
├── Main Content
│   └── Page-specific components
│       ├── PostCard (reusable)
│       ├── ReelCard (reusable)
│       ├── CommunityCard (reusable)
│       └── Modals/Popups
├── BottomNav
└── Footer (optional)
```

### Component Categories

#### Layout Components
- `Header.tsx` - Sticky top navigation
- `BottomNav.tsx` - Mobile navigation bar

#### Feed Components
- `PostCard.tsx` - Post content display
- `CommentWarningPopup.tsx` - Modal for comment warnings
- `BreakReminderCard.tsx` - Inline break reminder
- `CommunityCard.tsx` - Community card in grid

#### Reel Components
- `ReelCard.tsx` - Reel thumbnail in grid
- `ReelDetailModal.tsx` - Expanded reel view
- `ReelSearch.tsx` - Search and filter interface

#### Page Components
- `page.tsx` files in each route folder
- Use client components by default
- Import and compose subcomponents

---

## Data Flow

### Sample Data Management

```typescript
// Data structure
export const sampleUsers: Record<string, User> = {...};
export const samplePosts: Post[] = [...];
export const sampleReels: Reel[] = [...];
export const sampleCommunities: Community[] = [...];

// In pages/components:
import { samplePosts, sampleUsers, sampleCommunities } from '@/data/sampleData';

// Using in components:
const posts = samplePosts.filter(p => p.category === 'learning');
posts.map(post => <PostCard key={post.id} post={post} />)
```

### State Management

**Current Approach**: React hooks
- `useState` for local state
- `usePathname` for routing state
- No external state library

**Components using state:**
- Posts: filtered feed mode
- Reels: selected filters, search query
- Communities: search query, filter
- Collections: selected collection

```typescript
const [feedMode, setFeedMode] = useState<'all' | 'friends' | 'communities'>('all');
const [searchQuery, setSearchQuery] = useState('');
const [isSaved, setIsSaved] = useState(false);
```

---

## Styling System

### Tailwind CSS Configuration

**Colors:**
- Blue: Primary (`from-blue-600 to-blue-700`)
- Purple: Secondary (`from-purple-500 to-purple-600`)
- Gray: Neutrals (100-900)
- Green, Red, Orange: Category colors

**Sizing:**
- Container: `max-w-2xl` (main feed), `max-w-4xl` (wider content)
- Spacing: Tailwind default scale (4px base)
- Typography: Tailwind scale (text-xs to text-3xl)

**Components:**
- Rounded corners: `rounded-lg`, `rounded-xl`, `rounded-full`
- Shadows: `shadow`, `shadow-lg` on modals
- Borders: `border` with `border-gray-200` (light dividers)
- Gradients: Linear gradients for headers and sections

**Responsive:**
- Mobile-first (no breakpoint prefix = mobile)
- `sm:` for 640px+
- `md:` for 768px+
- Grid: `grid-cols-1 md:grid-cols-2` etc.

---

## Routing Structure

### Next.js App Router Routes

```
/                          → Home feed
/reels                    → Reels with advanced search
/communities              → Community browser
/profile/[id]            → User profile (dynamic: [id])
/create                   → Create post page
/focus-mode              → Distraction-free mode
/collections             → Saved collections manager
```

### Navigation Implementation

```typescript
// Using Next.js Link component
import Link from 'next/link';

<Link href="/">Home</Link>
<Link href="/reels">Reels</Link>

// Dynamic routes
<Link href={`/profile/${user.id}`}>Profile</Link>

// usePathname for active state
const pathname = usePathname();
const isActive = pathname === '/reels';
```

---

## Image Handling

### Next.js Image Component

```typescript
import Image from 'next/image';

<Image
  src="https://images.unsplash.com/..."
  alt="Description"
  fill            // or width/height
  className="object-cover"
  priority        // For above-the-fold
/>
```

### External Images Configuration

**next.config.ts:**
```typescript
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};
```

### Image Usage
- User avatars: 400x400px
- Post images: 600x400px
- Reel thumbnails: 600x800px (mobile)
- Profile header: Full width

---

## Performance Optimizations

### Current Implementation
- Next.js automatic code splitting
- Image optimization with next/image
- CSS extraction with Tailwind
- Component lazy loading (dynamic imports possible)

### Potential Improvements
- Image caching strategy
- API route optimization (when backend added)
- Database query optimization
- Component memoization (React.memo)
- Virtualization for long lists
- Progressive image loading

---

## Accessibility Features

### Current Implementation
- Semantic HTML structure
- Proper heading hierarchy
- Image alt text
- Color contrast compliance
- Focus states on buttons
- ARIA labels on icons

### Keyboard Navigation
- Tab through navigation
- Enter to activate buttons
- Space for checkboxes
- Arrow keys (can be added to modals)

---

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires JavaScript enabled
- CSS Grid and Flexbox support required
- ES2020+ JavaScript support

---

## Development Workflow

### Local Development
```bash
npm run dev        # Start dev server on :3000
npm run build      # Production build
npm start          # Run production build
npm run lint       # ESLint check
```

### Hot Reload
- Automatic on file changes
- Fast Refresh (React component updates)
- Full page reload on server changes

### Build Output
- `.next/` folder with compiled code
- Optimized images in `.next/image-cache/`
- Standalone mode compatible

---

## File Size Analysis

### Estimated Bundle Sizes
- **React + Next.js**: ~150KB (gzipped)
- **Tailwind CSS**: ~20KB (optimized)
- **React Icons**: ~50KB (tree-shaked)
- **Application Code**: ~50KB
- **Total**: ~270KB (approximate, gzipped)

### Optimization Strategies
- Tree-shaking (removes unused code)
- CSS purging (Tailwind removes unused styles)
- Icon tree-shaking (React Icons)
- Code splitting at route level
- Image optimization

---

## Security Considerations

### Current (Frontend-Only)
- No authentication
- No sensitive data transmission
- Client-side state only
- XSS protection from React

### When Adding Backend
- Authenticate users
- Validate API requests
- CORS configuration
- Secure token storage
- Rate limiting

---

## Deployment

### Deployment Targets
1. **Vercel** (recommended - Next.js creators)
2. **Netlify** (with SSG)
3. **Docker container**
4. **Self-hosted (Node.js)**

### Environment Variables
```env
# None required for current prototype
# Add when integration backend:
# NEXT_PUBLIC_API_URL=
# API_SECRET_KEY=
```

### Build for Production
```bash
npm run build
npm start
```

---

## Future Architecture Enhancements

### Backend Integration
```
Frontend (Next.js) → API Routes → Database → External Services
         ↑                ↑          ↑
      React              Node      PostgreSQL
      Pages          (API routes)
```

### Microservices Possible
- User service
- Content service
- Community service
- Recommendation engine
- Moderation service
- Analytics service

### Third-party Integration
- Image CDN (Cloudinary)
- Video hosting (Mux, Cloudinary)
- Analytics (Google Analytics, Segment)
- AI/ML (OpenAI, Hugging Face)
- Payment (Stripe, PayPal)

---

## Testing Strategy (Future)

### Unit Tests
- Component snapshot tests
- Utility function tests
- Type checking with TypeScript

### Integration Tests
- Page navigation
- Form submissions
- Filter interactions

### E2E Tests
- User workflows
- Cross-browser testing
- Mobile responsiveness

### Tools
- Jest (unit tests)
- React Testing Library (component tests)
- Cypress or Playwright (E2E)

---

## Monitoring & Analytics (Future)

### Metrics to Track
- Page load time
- Component render time
- User interactions
- Feature usage
- Error rates

### Tools
- Sentry (error tracking)
- LogRocket (session replay)
- Mixpanel or Amplitude (analytics)
- New Relic (performance)

---

## Scalability Considerations

### Current Limitations
- Dummy data only (no database)
- Single user experience
- No real-time updates
- Client-side processing only

### Scaling Path
1. Add Node.js backend
2. Implement database (PostgreSQL)
3. Add API layer
4. Implement caching (Redis)
5. Add message queue (for async tasks)
6. Scale to microservices
7. Add CDN for images/videos
8. Implement real-time (WebSockets)

---

## Code Quality

### Implemented
- TypeScript for type safety
- ESLint for code style
- Tailwind for consistency
- Component-based architecture
- Separation of concerns

### Best Practices
- Single responsibility principle
- DRY (Don't Repeat Yourself)
- Reusable components
- Proper naming conventions
- Clear file organization

---

## Documentation

### Included Files
- `README.md` - Project overview and setup
- `QUICK_START.md` - User guide and features
- `FEATURES.md` - Deep dive into 11 features
- `ARCHITECTURE.md` - This technical document
- Inline code comments
- TypeScript JSDoc comments

---

## Summary

**MindScroll** demonstrates a production-ready frontend architecture using modern best practices:

✅ Modern stack (Next.js 14, TypeScript, Tailwind)
✅ Type-safe implementation
✅ Component-based and reusable
✅ Responsive mobile-first design
✅ Clean code organization
✅ Comprehensive documentation
✅ Ready for backend integration
✅ Scalable architecture

The prototype provides a solid foundation for further development and real-world implementation.

---

**Technical Stack Summary:**
- **Framework**: Next.js 14 (cutting-edge)
- **Language**: TypeScript (type-safe)
- **Styling**: Tailwind CSS (utility-first)
- **Architecture**: App Router (modern routing)
- **Performance**: Optimized and ready to scale

---

*Last Updated: 2026*
