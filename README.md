# Vai about tech

A small blog: Next.js (static export), one Markdown file per post.

## Write a post

Add a file to `posts/`, for example `posts/my-first-idea.md`:

    ---
    title: My title
    date: 2026-12-10
    summary: One sentence that shows on the home page.
    tags: ai, retrieval
    ---

    Your text in Markdown.

The file name becomes the address (`/posts/my-first-idea`). A post with a future date stays hidden until that day (rebuild the site on or after the date). A file whose name starts with `_` is a private draft.

Change the site name, address and links in `lib/site.ts`.

    npm install
    npm run dev
