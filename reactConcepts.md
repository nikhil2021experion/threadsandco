8. Next.js Concepts Used in the Project
   Project: THREADS. & Co — Next.js 16.4.6 (App Router)

8.1 App Router & File-Based Routing
What is the App Router?
The App Router is Next.js's modern routing system. It allows us to create application pages and navigation by organizing files and folders inside the app/ directory.

Instead of manually configuring routes, Next.js automatically creates routes based on the folder structure.
How does it work?
File/Folder Purpose
app/ Root directory for application routes
app/about/page.tsx Creates the /about route
app/contact/page.tsx Creates the /contact route
app/layout.tsx Shared layout wrapping routes
app/products/page.tsx Creates the /products route

Example folder structure
App Router Structure

app/
├── layout.tsx
├── page.tsx
├── about/
│ └── page.tsx
├── contact/
│ └── page.tsx
└── products/
└── page.tsx

- app/page.tsx → /
- app/about/page.tsx → /about
- app/contact/page.tsx → /contact
- app/products/page.tsx → /products
  What is layout.tsx?
  A layout is a shared UI wrapper for a route and its nested routes.

For example, our root layout.tsx wraps the entire application. It contains the common structure that should remain consistent when navigating between pages.

- It can contain shared UI elements.
- It prevents us from duplicating the same layout across multiple pages.
- Layouts are preserved during navigation, instead of being recreated for every route transition.
  What did we use in our project?
  Our root app/layout.tsx acts as the main application layout. It wraps all the routes in our application, allowing the common application structure to be maintained.

Interview answer:
Next.js uses file-based routing through the App Router. We create folders inside the app directory, and a page.tsx file inside a folder represents the corresponding route. We can also use layout.tsx to define shared layouts that wrap nested routes. This helps us organize the application and reuse common UI without manually configuring routes.

8.2 Dynamic Routes — [id]
What is a dynamic route?
A dynamic route allows us to create a single page that handles multiple URLs based on a changing value.

Instead of creating a separate page for every product, we can create one page that dynamically loads the product based on its ID.
How does it work?
In Next.js, we create a folder using square brackets around the parameter name.
Dynamic Route Structure

app/
└── products/
└── [id]/
└── page.tsx

This folder structure allows the page to handle URLs such as:

- /products/1
- /products/15
- /products/42
  The value from the URL is passed through params.
  Example
  // app/products/[id]/page.tsx

type ProductDetailsPageProps = {
params: Promise<{ id: string }>;
};

async function ProductDetails({ params }: ProductDetailsPageProps) {
const { id } = await params;

return <div>Product ID: {id}</div>;
}

If the user visits /products/42, the id will be 42.
What did we use in our project?
We created a single dynamic product details page that handles all our product URLs instead of creating individual pages for each product.

The page receives the product ID from the URL and uses it to identify the corresponding product.

Interview answer:
Dynamic routing allows us to create a single page that handles multiple URLs based on dynamic parameters. In our project, we used the [id] folder for the product details page. When a user navigates to a product URL, Next.js provides the ID through params, and we use that ID to retrieve and display the corresponding product details.

8.3 Server Components vs Client Components
This is one of the most important Next.js concepts.
What are Server Components?
Server Components are components that execute on the server by default in the App Router.

They allow us to render UI on the server without sending the component's JavaScript code to the browser as part of the client bundle.

Server Components are useful for:

- Fetching data on the server.
- Rendering content without requiring browser-side interaction.
- Reducing client-side JavaScript.
- Accessing server-side resources where appropriate.
  Server Components cannot use client-side React hooks such as useState and useEffect, or browser event handlers such as onClick.
  What are Client Components?
  Client Components are components that are enabled for client-side interactivity.

We mark a component with the "use client" directive at the top of the file.
"use client";

import { useState } from "react";

export default function Counter() {
const [count, setCount] = useState(0);

return (
<button onClick={() => setCount(count + 1)}>
Count: {count}
</button>
);
}

This component requires client-side functionality because it uses useState and an event handler.

Client Components are useful for:

- React hooks such as useState and useEffect.
- Event handlers such as onClick and onChange.
- Browser APIs such as window and localStorage.
- Interactive UI such as modals, dropdowns and forms.
  Server vs Client Components
  Feature Server Component Client Component
  Execution Server-side rendering/execution Supports client-side interactivity
  Default in App Router Yes No
  useState No Yes
  useEffect No Yes
  Event handlers No Yes
  window / localStorage No Yes
  Async component Supported Not supported as a regular client component
  JavaScript sent to browser Component code not included in client bundle Component code included in client bundle

Important: Server Components still render HTML that the browser displays. The difference is that their component code isn't shipped as client-side JavaScript for interactive execution.
What did we use in our project?
Server Components:

We used Server Components for pages that don't need client-side React hooks or browser interaction.

Examples:

- app/layout.tsx
- app/products/[id]/page.tsx
- app/cart/page.tsx
- app/wishlist/page.tsx
- app/profile/page.tsx
  Client Components:

We used Client Components for UI that requires user interaction, browser APIs or React state.

Examples:

- components/layout/site-shell.tsx
- components/layout/header.tsx
- components/auth/login-modal.tsx
- app/page.tsx
- Cart, wishlist and profile interactive components.
- Context providers.
  How does "use client" affect imported components?
  When a component is marked with "use client", it establishes a client boundary.

The modules it imports as part of that client-side dependency graph are also included in the client bundle, unless handled through another supported boundary.

For example, our SiteShell is a Client Component and imports the Footer.

Even though the Footer doesn't have "use client" written inside its own file, it is imported through the client component graph and can use browser APIs such as window.
How do we pass data from Server Components to Client Components?
Server Components can pass data to Client Components through props.

However, those props must be serializable according to React's serialization requirements.

For example, we can pass a plain product object containing strings, numbers, booleans and arrays.
<ProductDetailsClient product={product} />

But we cannot ordinarily pass a regular function from a Server Component to a Client Component as a prop.
Interview answer
In Next.js App Router, components are Server Components by default. I use Server Components when the UI doesn't require client-side interactivity, and Client Components when I need React hooks, event handlers or browser APIs.

In our project, we separated the interactive parts of the application into Client Components, while keeping several page components as Server Components. This helps us avoid making the entire application client-side unnecessarily.

8.4 Async params — Next.js 16
What is params?
params is a property provided by Next.js to access dynamic route parameters.

For example, if the user visits:

/products/42

Next.js provides the dynamic parameter id with the value 42.
What changed in newer Next.js versions?
In newer Next.js versions, including the version used in our project, params is asynchronous and must be awaited before accessing its values.
Example
type ProductDetailsPageProps = {
params: Promise<{ id: string }>;
};

async function ProductDetails({ params }: ProductDetailsPageProps) {
const { id } = await params;

return <div>Product ID: {id}</div>;
}

Why do we use await params?
Because params is a Promise, we need to resolve it before accessing the dynamic values.
const { id } = await params;

Without resolving the Promise, we cannot directly access the id in the expected way.
What did we use in our project?
In our product details page, we defined params as a Promise and awaited it inside the async component to retrieve the product ID.

We also placed the async product-details component inside Suspense, allowing the surrounding page structure to render while the async component resolves.
Interview answer
In newer versions of Next.js, dynamic route params are asynchronous. In our product details page, we defined params as a Promise and awaited it to retrieve the product ID. This is different from older versions of Next.js where params could be accessed synchronously.

8.5 Streaming & Suspense
What is Streaming?
Streaming allows Next.js to send parts of the page to the browser as they become ready, instead of waiting for the entire page to finish rendering before sending anything.

This can improve the perceived loading experience because users can see the available parts of the UI earlier.
What is Suspense?
Suspense is a React feature that allows us to display a fallback UI while a component or subtree is waiting for something, such as an asynchronous operation during rendering, to resolve.
Example
import { Suspense } from "react";

export default function ProductPage() {
return (
<Suspense fallback={<p>Loading product...</p>}>
<ProductDetails />
</Suspense>
);
}

Here:

- ProductPage renders the surrounding structure.
- ProductDetails is the component inside the Suspense boundary.
- While the subtree is suspended, the fallback UI can be displayed.
- Once the subtree is ready, React renders the actual content.
  Rendering flow
  Product Page
  Surrounding page structure

Suspense Boundary
Waiting for async subtree
Loading UI
Fallback shown while waiting

Product Details
Actual content when ready

What did we use in our project?
We used Suspense in the product details page to wrap the asynchronous product details component.

While the component resolves the dynamic params and prepares the product content, the fallback UI provides a loading message.

This allows the surrounding page structure to render without waiting for the entire product details subtree.
Interview answer
Streaming allows the application to progressively render parts of the page as they become ready. We used React Suspense in our product details page to wrap the async component and provide a fallback loading UI. This allows the surrounding page to render while the async subtree is resolving, improving the loading experience.

8.6 notFound() — Handling Invalid Routes
What is notFound()?
notFound() is a Next.js function used to stop rendering the current route segment and display the not-found UI.

It is commonly used when the requested resource doesn't exist.
Example
import { notFound } from "next/navigation";

const product = products.find((p) => p.id === id);

if (!product) {
notFound();
}

If the product isn't found, Next.js stops rendering the current page and displays the not-found UI for that route segment.
What happens when notFound() is called?

- The current rendering flow is interrupted.
- Next.js renders the applicable not-found UI.
- The response is handled as a 404 where applicable.
  What did we use in our project?
  In our dynamic product details page, we used notFound() when the requested product ID doesn't match an existing product.

This prevents displaying an empty or invalid product page.

We haven't implemented a custom not-found.tsx yet, so the default Next.js not-found UI is used.
Interview answer
We used the notFound() function in our dynamic product details page to handle invalid product IDs. If the product doesn't exist, it stops the current rendering flow and displays Next.js's not-found UI instead of rendering invalid product information.

8.7 Fonts — next/font/google
What is next/font?
next/font is a Next.js feature used to load and optimize fonts.

It allows us to use fonts from Google Fonts or local font files while allowing Next.js to optimize and self-host them.
Example
import { Inter, Roboto } from "next/font/google";

const inter = Inter({
subsets: ["latin"],
variable: "--font-inter",
});

const roboto = Roboto({
subsets: ["latin"],
variable: "--font-roboto",
});

We can then apply the font variables to our HTML.

<html className={`${inter.variable} ${roboto.variable}`}>

Why do we use next/font?

- Fonts can be self-hosted rather than requiring a runtime request to Google Fonts.
- Helps reduce external font-loading dependency.
- Supports font optimization.
- Can help reduce layout shifts associated with font loading.
  What did we use in our project?
  We used next/font/google in the root layout to load two font families with specific subsets and configurations.

We exposed the fonts through CSS variables so that the styles throughout the application can use them.
Interview answer
We used Next.js's next/font feature to load and optimize our fonts. We configured the font families in the root layout and exposed them through CSS variables. Next.js self-hosts the fonts, reducing runtime dependency on external font requests and helping improve font-loading performance.

8.8 Metadata API
What is the Metadata API?
The Metadata API allows us to define information about a page, such as its title and description, which Next.js uses to generate metadata HTML tags.

This information can help browsers, search engines and link-sharing platforms understand the page.
Example
import type { Metadata } from "next";

export const metadata: Metadata = {
title: "THREADS. & Co",
description: "Premium everyday T-shirts",
};

Next.js generates corresponding metadata tags in the HTML.
Example output conceptually

<head>
  <title>THREADS. & Co</title>
  <meta name="description" content="Premium everyday T-shirts" />
</head>

What did we use in our project?
We defined the metadata object in the root app/layout.tsx file to provide the application's default title and description.

Because it is defined in the root layout, it acts as the default metadata for the application unless overridden by nested metadata definitions.
Interview answer
Next.js provides the Metadata API to manage page metadata such as titles and descriptions. In our project, we defined the default metadata in the root layout, which helps provide the application's title and description for browsers and search engines.

8.9 Link & useRouter
Both Link and useRouter are used for navigation in Next.js, but they serve different purposes.
Link — Declarative navigation
Link is a Next.js component used to navigate between routes.
import Link from "next/link";

<Link href="/products">Products</Link>

Why use Link?

- Enables client-side navigation for internal routes.
- Avoids a full-page reload in typical internal navigation.
- Supports route prefetching when applicable.
  What did we use in our project?
  We used Link in the header and other navigation elements where the user needs to navigate directly to a route.
  useRouter — Programmatic navigation
  useRouter is a hook from next/navigation that allows us to navigate programmatically from event handlers or logic in a Client Component.
  "use client";

import { useRouter } from "next/navigation";

export default function Example() {
const router = useRouter();

function handleClick() {
router.push("/products");
}

return (
<button onClick={handleClick}>
View Products
</button>
);
}

Why use useRouter?
It is useful when navigation should happen as a consequence of an action or logic.

Examples:

- Navigate after successful login.
- Navigate after adding or completing an action.
- Redirect the user after form submission.
  What did we use in our project?
  We used useRouter in our SiteShell to programmatically navigate between routes based on user actions and application logic.
  Link vs useRouter
  Link useRouter
  Used directly in JSX Used through a React hook
  Declarative navigation Programmatic navigation
  Suitable for navigation links Suitable for navigation triggered by logic
  Example: Header menu Example: Navigate after login

Interview answer
In Next.js, I use Link for navigation where the user directly clicks a link, such as the header navigation. I use useRouter when navigation needs to happen programmatically, such as after login or after completing an action. Both support client-side navigation.

8.10 next.config.ts — Configuration
What is next.config.ts?
next.config.ts is the configuration file used to configure Next.js application-level settings, features and build behavior.

In our project, we have configured a few options related to development tooling, caching behavior and the bundler.
Configurations used in our project
Configuration Purpose
experimental.agentFeedback Enables the development-time agent feedback tooling configured in the project
cacheComponents: true Enables the Cache Components model
partialPrefetching: true Enables partial route prefetching in the configured routing model
turbopack.rules Configures Turbopack-specific rules, including the Tailwind CSS loader rule

cacheComponents
Cache Components is a newer Next.js caching and rendering model that allows us to explicitly control caching and how components are rendered and reused.

Our project enables this feature, but we haven't implemented caching directives in our application yet.
partialPrefetching
Partial prefetching allows Next.js to prefetch parts of a route rather than necessarily prefetching the entire dynamic route payload.

In our project, this is configured alongside the Cache Components model.
What did we use in our project?
We configured these options in next.config.ts based on the Next.js version and its configuration requirements.

Although we enabled Cache Components, we haven't yet implemented explicit caching strategies because our current application mainly uses local/static data.
Interview answer
We use next.config.ts to configure Next.js-specific settings. In our project, we enabled Cache Components and partial prefetching, and configured the Turbopack rule required for our Tailwind CSS setup. Although the caching model is enabled, we haven't yet implemented explicit caching strategies because the current application mainly uses local data.

8.11 Turbopack
What is Turbopack?
Turbopack is a bundler developed by Vercel for the Next.js ecosystem.

A bundler processes application files and dependencies to prepare them for development and production builds.

Turbopack is designed to provide fast development builds and updates.
What does a bundler do?
A bundler helps process:

- JavaScript and TypeScript files.
- CSS files.
- Imported dependencies.
- Application modules.
  How is it used in Next.js?
  In our Next.js version, Turbopack is the default bundler for development.

We don't need to explicitly enable it for the standard development command.
What did we use in our project?
We use Turbopack as the default development bundler. The only explicit configuration we have is the Tailwind CSS loader rule in next.config.ts.
Interview answer
Turbopack is a bundler used by Next.js for processing application modules during development. In our version, it is the default bundler, so we don't need to enable it separately. We have also configured a specific Turbopack rule for our Tailwind CSS setup.

8.12 Static Files & Images
How does Next.js serve static files?
Next.js allows us to store static files such as images, icons and other assets inside the public/ directory.

Files placed inside public/ can be accessed directly using paths relative to the site's root.
Example
Public directory

public/
└── images/
└── products/
└── tshirt.png

Accessible URL

/images/products/tshirt.png

We don't include public in the URL.
Example usage
<img
  src="/images/products/tshirt.png"
  alt="Oversized T-shirt"
/>

What is next/image?
Next.js also provides the Image component, which offers image optimization features such as resizing, responsive image delivery and lazy loading in applicable situations.
import Image from "next/image";

<Image
  src="/images/products/tshirt.png"
  alt="Oversized T-shirt"
  width={500}
  height={600}
/>

What did we use in our project?
We currently use regular HTML <img> tags with images stored in the public/ directory.

This works correctly for our current implementation, but we could improve image delivery in the future by using Next.js's Image component.
Interview answer
We store our static product images inside the public directory and access them through root-relative paths. Currently, we use regular img tags. Next.js also provides the Image component, which supports image optimization, resizing and lazy loading, and that is something we can introduce as a future improvement.

8.13 Next.js Features We Haven't Implemented Yet
These are additional Next.js features that are useful to learn and could be introduced into our application in the future.
Feature What it is Potential use in our project
Route Handlers API endpoints using route.ts files API endpoints for product, order or customer operations
Server Actions Server-side functions that can be invoked from the client through supported mechanisms Form submissions or server-side mutations
loading.tsx Route-level loading UI Loading state for product listing or account pages
error.tsx Route-level error boundary UI Handle unexpected errors within a route segment
not-found.tsx Custom 404 UI Custom product-not-found page
Proxy (proxy.ts) Request interception at the network boundary for supported routing/auth use cases Route checks or request handling
Per-page metadata Metadata specific to individual pages Product titles and descriptions
dynamic() Dynamically load components Load heavier components when needed
next/image Image optimization component Optimized product images
use cache Explicit caching mechanism within the Cache Components model Cache reusable data or rendered output where appropriate

Interview answer:
We haven't implemented all the Next.js features yet. Our current application mainly focuses on the storefront UI, navigation, component architecture and interactive client-side features. Features such as Route Handlers, Server Actions, route-level error handling, custom not-found pages, image optimization and caching are areas we can implement as the application evolves.

Quick Revision — All 12 Concepts
No. Concept Remember this
1 App Router Routing based on folders and reserved files inside app/
2 Dynamic Routes [id] allows a page to handle dynamic URLs
3 Server Components Default components; server-rendered without shipping their component code as client JS
4 Client Components "use client" enables hooks, events and browser functionality
5 Async params Await dynamic parameters in newer Next.js versions
6 Streaming & Suspense Display fallback UI while a subtree is resolving
7 notFound() Stop rendering and show not-found UI
8 next/font Font optimization and self-hosting
9 Metadata API Set page titles and descriptions
10 Link & useRouter Declarative and programmatic navigation
11 next.config.ts & Turbopack Configure application behavior and development/build tooling
12 Static files & images Public assets and the Next.js Image optimization component
