# Urban Bloom Developer Guide

## Project Structure
```
Urban Bloom/
├── Assets/                 # Images, icons, favicons
├── css/                    # Stylesheets
│   ├── shared.css          # Global styles, variables, components
│   ├── index.css           # Homepage specific styles
│   ├── about.css           # About page styles
│   ├── services.css        # Services page styles
│   └── ...                 # Other page-specific styles
├── js/                     # JavaScript files
│   ├── shared.js           # Shared functionality across all pages
│   ├── index.js            # Homepage specific scripts
│   ├── about.js            # About page scripts
│   ├── services.js         # Services page scripts
│   └── ...                 # Other page-specific scripts
├── Guidance/               # Documentation (this folder)
├── *.html                  # HTML pages
└── ...                     # Other assets
```

## Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS with CSS variables, Flexbox, Grid
- **JavaScript**: jQuery 3.7.1 for DOM manipulation and AJAX
- **Icons**: Font Awesome 6.5.1
- **Fonts**: Google Fonts (Poppins, Inter, DM Sans)
- **Storage**: localStorage for client-side data persistence
- **AI Features**: Placeholder for AI integration (currently simulated)

## Key Components

### Shared Components (in shared.js)
1. **Loading Screen**: Preloader with logo and spinner
2. **Navigation Bar**: Fixed navbar with scroll effects, hamburger menu
3. **Mega Menu**: Shop dropdown menu with categories
4. **Mobile Navigation**: Slide-in mobile menu
5. **Fade-in Animation**: Scroll-triggered animations
6. **Cart & Wishlist**: Badges and localStorage management
7. **Chatbot**: AI-powered gardening assistant
8. **Notifications**: Bell icon with dropdown notifications
9. **Search Overlay**: Global search functionality
10. **Toast Messages**: Temporary feedback messages
11. **Confetti**: Celebration animations
12. **Modal Overlay**: Reusable modal component

### Page-Specific Components
Each page has its own CSS and JS files for unique functionality:
- index.js: Hero slider, featured products loading
- about.js: Counter animations, team carousel
- services.js: Plant/seed analysis simulation, weather tabs

## Development Guidelines

### Adding New Pages
1. Create HTML file in root directory
2. Create corresponding CSS file in css/ folder
3. Create corresponding JS file in js/ folder
4. Include shared.css and shared.js in the head
5. Include page-specific CSS and JS files
6. Follow existing navbar and footer structure
7. Use the section and glass-card classes for consistency

### Styling Conventions
- Use CSS variables defined in shared.css:root
- Follow BEM-like naming for custom components
- Use glass-card class for card components
- Utilize fade-in class for scroll animations
- Follow responsive breakpoints in shared.css
- Use btn-primary, btn-secondary, btn-outline for buttons

### JavaScript Patterns
- Use jQuery document.ready for initialization
- Follow the pattern in shared.js for feature implementation
- Use event delegation for dynamically added elements
- Store client-side data in localStorage with 'plantora-' prefix
- Use window. prefix for globally accessible functions
- Follow the naming convention: camelCase for variables/functions

### Asset Management
- Images: Store in Assets/ folder
- Optimize images for web use
- Use .webp format when possible for better compression
- Reference images with relative paths
- Icons: Use Font Awesome classes

## Extending Functionality

### Adding New Services
1. Create new section in services.html
2. Follow the checker-grid pattern for upload zones
3. Add corresponding CSS in services.css
4. Add JavaScript logic in services.js
5. Update services.js with new analysis functions
6. Add to the all-services-grid overview section

### Adding New Shop Categories
1. Update the mega menu injection in shared.js
2. Add new category objects to the searchData array
3. Update mobile shop submenu in shared.js
4. Add corresponding CSS if needed for new icons

### Implementing Real AI Features
Currently, AI features are simulated with predefined responses. To integrate real AI:
1. Replace the simulated analysis functions in services.js
2. Connect to actual AI/ML APIs for plant/seed diagnosis
3. Update the response handling to show real results
4. Consider adding loading states for actual processing time

## Database & Storage
Urban Bloom uses client-side storage only:
- localStorage keys:
  - plantora-cart: Shopping cart items
  - plantora-wishlist: Saved products
  - plantora-wallet: Coin balance
  - plantora-session: Login status
  - plantora-current-user: User data
  - plantora-notifs: Notifications
  - plantora-notifs-ts: Notification timestamp

## Performance Considerations
- All CSS and JS files are loaded per page
- Consider bundling/minifying for production
- Images should be optimized and served in appropriate sizes
- Lazy load images where possible
- Minimize DOM manipulations in loops
- Use requestAnimationFrame for animations when needed

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design
- IE11 not supported due to modern JS features

## Contributing
1. Follow existing code patterns and conventions
2. Ensure responsive design works on all breakpoints
3. Test new features across different browsers
4. Keep file sizes optimized
5. Update documentation in Guidance/ folder
6. Maintain consistent naming conventions

## Debugging Tips
- Use browser developer tools
- Check console for JavaScript errors
- Verify network requests in DevTools
- Test localStorage functionality
- Validate responsive design with device toolbar
- Check CSS specificity when styles don't apply

## Future Enhancements
- Backend integration for user accounts
- Real AI/ML model integration
- Payment processing implementation
- Order management system
- Community features (forums, sharing)
- Progressive Web App (PWA) capabilities
- Offline functionality

---

*Last updated: May 2026*