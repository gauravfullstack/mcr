import Link from "next/link";
import styles from "./page.module.css";

const features = [
  {
    name: "Tabs",
    description:
      "Build a reusable tabs component with different configurations.",
    href: "/b1.tabs",
  },
  {
    name: "Autocomplete",
    description:
      "Create an accessible autocomplete component with different configurations.",
    href: "/b3.autocomplete",
  },
  {
    name: "User Table",
    description:
      "Create a searchable user table with API integration.",
    href: "/b8.usertable",
  },
  {
    name: "User List",
    description:
      "Fetch users and display loading, error, empty, and success states.",
    href: "/b3.user-list",
  },
  {
    name: "Product Listing",
    description:
      "Search products, filter by category, and sort by price.",
    href: "/b3.product-listing",
  },
  {
    name: "Infinite Scroll",
    description:
      "Load the next batch of users as you scroll to the bottom.",
    href: "/b3.infinite-scroll",
  },
  {
    name: "Paginated Table",
    description:
      "Browse users with page size selection and previous/next controls.",
    href: "/b3.paginated-table",
  },
  {
    name: "Modal",
    description:
      "Open a modal with focus trapping, Escape, and outside-click closing.",
    href: "/b4.modal",
  },
  {
    name: "Searchable Dropdown",
    description:
      "Search and select an option from a dropdown that closes on outside click.",
    href: "/b4.searchable-dropdown",
  },
  {
    name: "Toast Notifications",
    description:
      "Stack notifications that dismiss automatically after a short time.",
    href: "/b4.toast-notifications",
  },
  {
    name: "Tooltip",
    description:
      "Position a tooltip above or below its target based on available space.",
    href: "/b4.tooltip",
  },
  {
    name: "Sidebar Menu",
    description:
      "Expand and collapse nested items in a sidebar menu.",
    href: "/b4.sidebar-menu",
  },
  {
    name: "Countdown Timer",
    description:
      "Start, pause, resume, and reset a countdown.",
    href: "/b5.countdown-timer",
  },
  {
    name: "Calendar",
    description:
      "View a month and select a date.",
    href: "/b5.calendar",
  },
  {
    name: "Theme Switcher",
    description:
      "Toggle light and dark themes and save the choice in localStorage.",
    href: "/b5.theme-switcher",
  },
  {
    name: "useFetch Hook",
    description:
      "Fetch typed data with loading/error state and abort requests when unmounted.",
    href: "/b6.use-fetch",
  },
  {
    name: "useDebounce Hook",
    description:
      "Return a value after it has remained unchanged for the specified delay.",
    href: "/b6.use-debounce",
  },
  {
    name: "useLocalStorage Hook",
    description:
      "Persist a value in localStorage and sync changes across tabs.",
    href: "/b6.use-local-storage",
  },
  {
    name: "usePrevious Hook",
    description:
      "Keep the previous value from the last render.",
    href: "/b6.use-previous",
  },
  {
    name: "useOnClickOutside Hook",
    description:
      "Run a handler when a click occurs outside a referenced element.",
    href: "/b6.use-on-click-outside",
  },
  {
    name: "useInterval Hook",
    description:
      "Run the latest callback on an interval and pause it with a null delay.",
    href: "/b6.use-interval",
  },
  {
    name: "OTP Input",
    description:
      "Enter a one-time code with automatic focus movement and submission.",
    href: "/b9.otp-input",
  },
  {
    name: "Tic-Tac-Toe",
    description:
      "Play with turn management, winner detection, and reset.",
    href: "/b9.tic-tac-toe",
  },
  {
    name: "Traffic Light",
    description:
      "Automatically cycle through red, yellow, and green lights.",
    href: "/b9.traffic-light",
  },
  {
    name: "Progress Bar",
    description:
      "Adjust progress and see the bar animate to the selected value.",
    href: "/b9.progress-bar",
  },
  {
    name: "Tag Input",
    description:
      "Add and remove tags with Enter, Backspace, or a remove button.",
    href: "/b9.tag-input",
  },
  {
    name: "Multi-step Form",
    description:
      "Create a multi-step form with next/back navigation, validation, conditional fields and submission.",
    href: "/b2.checkoutform",
  },
  {
    name: "Dynamic Phone Fields",
    description:
      "Add and remove phone number fields in a form.",
    href: "/b2.dynamic-phone-fields",
  },
  {
    name: "Login Form",
    description:
      "Validate login fields and disable submit while the request is in progress.",
    href: "/b2.login",
  },
  {
    name: "File Upload",
    description:
      "Preview an image and display upload progress.",
    href: "/b2.file-upload",
  },
  {
    name: "Shopping Cart",
    description:
      "Create a responsive shopping cart with add, edit, and remove functionality.",
    href: "/b5.shoppingcart",
  },
  {
    name: "File Explorer",
    description:
      "Create an accessible file explorer component.",
    href: "/b7.fileexplorer",
  },
  {
    name: "Nested Comments",
    description:
      "Create an accessible nested comments component.",
    href: "/b7.nestedcomments",
  },
  {
    name: "Carousel Component",
    description:
      "Create an accessible carousel component.",
    href: "/b1.carousel",
  },
  {
    name: "Kanban Board",
    description:
      "Create a draggable and sortable kanban board with columns and cards.",
    href: "/b5.kanban",
  },
  {
    name: "WorkSpace",
    description:
      "Create a workspace component for managing multiple panels.",
    href: "/workspace",
  },
  {
    name: "Accordion",
    description:
      "Build single-open and multiple-open accordion panels.",
    href: "/b1.accordion",
  },
  {
    name: "Counter",
    description:
      "Create a simple counter component with increment, decrement, and reset functionality.",
    href: "/b1.counter",
  },
  {
    name: "Todo App",
    description:
      "Build a todo application with add, edit, delete, completion, and toast notifications.",
    href: "/b1.todos",
  },
  {
    name: "Star Rating",
    description:
      "Create an accessible star rating component.",
    href: "/b1.starrating",
  }

];

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1>Machine Coding Round</h1>
          <p>Practice common frontend machine coding problems.</p>
        </header>

        <section className={styles.grid}>
          {features.map((feature) => (
            <Link
              key={feature.name}
              href={feature.href}
              className={styles.card}
            >
              <h2>{feature.name}</h2>

              <p>{feature.description}</p>

              <span>Open feature →</span>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}