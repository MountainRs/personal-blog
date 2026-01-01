export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: "Tech" | "Design" | "Life";
  date: string;
  readTime: string;
  image: string;
}

export const articles: Article[] = [
  {
    id: 1,
    title: "The Future of Minimalist Web Design",
    excerpt: "Exploring how minimalism is evolving with new web technologies and user expectations in 2024.",
    content: `
      Minimalism in web design is not just about using less; it's about making room for what matters. As we move into 2024, we're seeing a shift from "flat" minimalism to a more nuanced, textured approach often called "Ethereal Minimalism."

      ## The Shift to Depth
      Gone are the days of purely flat interfaces. Modern minimalism incorporates subtle depth through:
      - Soft, diffused shadows
      - Glassmorphism and blur effects
      - Layered elements that create a sense of space

      ## Typography as Interface
      With fewer decorative elements, typography takes center stage. We're seeing:
      - Large, bold headings that act as visual anchors
      - Variable fonts allowing for fluid weight transitions
      - High contrast pairings for better readability

      ## Conclusion
      The future of minimalism is rich, interactive, and deeply human. It uses technology not to overwhelm, but to create calm, focused digital environments.
    `,
    category: "Design",
    date: "Oct 12, 2023",
    readTime: "5 min read",
    image: "/images/article-design.jpg"
  },
  {
    id: 2,
    title: "Building Scalable React Applications",
    excerpt: "Key principles and patterns for maintaining large-scale React codebases without losing your sanity.",
    content: `
      Scaling a React application requires more than just adding files. It demands a solid architectural foundation and a disciplined approach to state management.

      ## Component Composition
      The key to scalability is composability. Instead of building monolithic components, break them down into small, focused units that can be reused and tested independently.

      ## State Management
      Don't reach for Redux immediately. Start with local state, lift it up when necessary, and use Context for global themes or user sessions. For server state, tools like React Query are indispensable.

      ## Performance Optimization
      - Memoize expensive calculations
      - Virtualize long lists
      - Code-split routes to reduce bundle size

      By following these principles, you can build React apps that remain maintainable even as they grow to thousands of components.
    `,
    category: "Tech",
    date: "Nov 05, 2023",
    readTime: "8 min read",
    image: "/images/article-tech.jpg"
  },
  {
    id: 3,
    title: "Finding Balance in a Digital World",
    excerpt: "Reflections on maintaining mental clarity and focus amidst the constant noise of the internet.",
    content: `
      In an era of constant connectivity, finding silence is a radical act. It's easy to get lost in the endless scroll, but true creativity requires space.

      ## The Power of Disconnection
      Taking time away from screens isn't just about resting your eyes; it's about resetting your mind. When we disconnect, we allow our subconscious to process information and generate new ideas.

      ## Curating Your Input
      We are what we consume. Just as we watch our diet, we must watch our information intake. Curate your feeds, unsubscribe from noise, and seek out high-quality, thoughtful content.

      ## Morning Rituals
      Starting the day without a phone can set a tone of intention rather than reaction. A simple morning routine—coffee, reading, or just sitting in silence—can transform your entire day.
    `,
    category: "Life",
    date: "Dec 20, 2023",
    readTime: "4 min read",
    image: "/images/article-life.jpg"
  },
  {
    id: 4,
    title: "Understanding CSS Grid and Flexbox",
    excerpt: "A comprehensive guide to modern CSS layout techniques and when to use which.",
    content: `
      CSS layout has come a long way from floats and clearfixes. Today, we have two powerful tools at our disposal: Flexbox and Grid.

      ## Flexbox: One-Dimensional Layout
      Flexbox is perfect for laying out items in a single row or column. It excels at:
      - Aligning items vertically or horizontally
      - Distributing space between items
      - Reordering items visually without changing the DOM

      ## Grid: Two-Dimensional Layout
      CSS Grid is designed for complex, two-dimensional layouts. It allows you to:
      - Create explicit columns and rows
      - Place items in specific grid cells
      - Overlap elements easily

      ## When to Use Which?
      Use Flexbox for components and small-scale layouts. Use Grid for the overall page structure and complex galleries. Often, the best approach is to use them together.
    `,
    category: "Tech",
    date: "Jan 15, 2024",
    readTime: "6 min read",
    image: "/images/article-tech.jpg"
  },
  {
    id: 5,
    title: "The Art of Coffee Brewing",
    excerpt: "Why making coffee by hand is the perfect morning ritual for creative professionals.",
    content: `
      There is something meditative about the process of brewing coffee by hand. The grinding of the beans, the precise pouring of water, the bloom—it's a sensory experience that grounds you in the present moment.

      ## The V60 Method
      The V60 is a pour-over method that highlights the delicate floral and fruity notes of the coffee. It requires patience and precision, but the result is a clean, tea-like cup that is full of complexity.

      ## Beans Matter
      No amount of technique can save bad beans. Invest in high-quality, freshly roasted beans from a local roaster. Look for single-origin beans with clear tasting notes.

      ## The Ritual
      It's not just about the caffeine. It's about taking 10 minutes for yourself before the chaos of the day begins. It's a small act of care that pays dividends in mental clarity.
    `,
    category: "Life",
    date: "Feb 02, 2024",
    readTime: "3 min read",
    image: "/images/article-life.jpg"
  }
];
