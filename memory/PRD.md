# Life Sanctuary Church Website - PRD

## Original Problem Statement
Rebuild Life Sanctuary Church website into a premium, high-impact digital experience similar to Bethel Sydney with modern minimalism, cinematic hero, dropdown navigation, sermon hub, multi-step Plan Your Visit, ministry pages, and mobile-first responsive design.

## User Personas
1. **First-time Visitors** - Seeking information about church location, service times, beliefs
2. **Regular Members** - Accessing sermons, events, ministry info
3. **Youth & Families** - Looking for youth programs, kids ministry, women's ministry
4. **Potential Donors** - Interested in giving/supporting the church

## Core Requirements (Static)
- Premium Bethel Sydney-style design
- Dropdown navigation: Jesus, I Am New, Events, Locations, Connect, Get In Touch
- Multi-step Plan Your Visit modal
- Sermon hub with YouTube integration
- Ministry showcase pages
- Mobile-responsive design
- Address: 7/79 Williamson Road, Ingleburn NSW 2565
- Service: Sunday 4:30 PM

## What's Been Implemented (Jan 2026)

### Homepage Sections
- Cinematic Hero with "Love Serve Connect" heading
- About section with Apostolic beliefs
- Ministries bento grid
- Sermon Hub with YouTube links
- Give section (mock)
- Footer with newsletter signup (mock)

### Inner Pages (13 total)
1. `/` - Homepage
2. `/jesus` - Jesus/Faith page
3. `/about` - About Us
4. `/vision` - Church vision "Love. Serve. Connect."
5. `/pastors-message` - Pastor's welcome (with actual pastor photo)
6. `/leadership` - Leadership team
7. `/events` - Events & services
8. `/sydney` - Sydney location with map
9. `/contact` - Contact form
10. `/connect-groups` - Small groups ministry
11. `/lsc-kids` - Children's ministry
12. `/lsc-women` - Women's ministry
13. `/sanctuary-youth` - Youth ministry

### Technical Stack
- React 19 frontend with React Router
- FastAPI backend (minimal - mostly frontend)
- Tailwind CSS + Framer Motion animations
- Playfair Display (headings) + DM Sans (body) fonts
- Gold (#D4AF37) + Slate color palette

## Prioritized Backlog

### P0 (Critical)
- [x] Multi-page navigation structure
- [x] All ministry pages
- [x] Correct address/timing throughout

### P1 (High Priority)
- [ ] Actual sermon video embeds from YouTube channel
- [ ] Events calendar integration
- [ ] Photo gallery section

### P2 (Nice to Have)
- [ ] Prayer request form
- [ ] Podcast integration
- [ ] Multi-language support

## Next Tasks
1. Add more leadership team members if provided
2. Integrate actual YouTube sermon videos
3. Add photo gallery showcasing church life
