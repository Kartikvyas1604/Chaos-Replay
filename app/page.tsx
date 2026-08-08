import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert h-5 w-[100px]"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the{" "}
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
              page.tsx
            </code>{" "}
            file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert h-[14px] w-4"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Features</h2>
          <ul className="list-inside list-disc space-y-2 text-zinc-700 dark:text-zinc-300">
            <li>Next.js 16.3 with TypeScript support</li>
            <li>Tailwind CSS for styling</li>
            <li>Automatic optimization with next/font</li>
            <li>Dark mode support</li>
            <li>Responsive design</li>
          </ul>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Build Time</div>
              <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Fast</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Performance</div>
              <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Optimized</div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Technologies Used</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Framework</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Next.js 16.3</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">React 19.2</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Styling</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Tailwind CSS</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">v4 with PostCSS</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Fonts</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Geist</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Google Fonts</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Build Tool</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">TypeScript</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">v5</div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Project Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">15</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-300">Commits</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">2</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-300">Features</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">4</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-300">Components</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">3</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-300">Cards</div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Additional Components</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Layout</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">RootLayout</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">App layout with fonts</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">CSS Variables</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Dark/Light</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Color theme support</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Images</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Next/Image</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Optimized image loading</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Testing</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Components</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Ready for future testing</div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Next Steps</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
              <div className="text-sm text-zinc-700 dark:text-zinc-300">Add error boundaries</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <div className="text-sm text-zinc-700 dark:text-zinc-300">Implement linting rules</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-blue-500"></div>
              <div className="text-sm text-zinc-700 dark:text-zinc-300">Add accessibility features</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-purple-500"></div>
              <div className="text-sm text-zinc-700 dark:text-zinc-300">Create documentation</div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Repository Info</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">Repository:</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">agent-fence</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">Branch:</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">main</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">Commit count:</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">Framework:</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Next.js 16.3</span>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Styling & Design</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Tailwind CSS</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">v4</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Utility-first CSS framework</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">CSS Variables</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Dark/Light</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Theme switching</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Transitions</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Smooth</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Cubic-bezier easing</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Fonts</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Geist</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Google Fonts</div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Development Setup</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Package Manager</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">npm</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Lock file: package-lock.json</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">TypeScript</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">v5</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Type checking</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Linter</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">ESLint</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Code quality</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Prettier</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">No Config</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Auto formatting</div>
            </div>
          </div>
          <div className="mt-4 rounded-md bg-blue-50 p-3 dark:bg-blue-900/30">
            <div className="text-sm font-medium text-blue-700 dark:text-blue-300">Status: 🚀 Building complete project</div>
            <div className="text-xs text-blue-600 dark:text-blue-400">15/15 commits created</div>
          </div>
        </div>
        <div className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Additional Components</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Layout</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">RootLayout</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">App layout with fonts</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">CSS Variables</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Dark/Light</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Color theme support</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Images</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Next/Image</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Optimized image loading</div>
            </div>
            <div className="rounded-md bg-zinc-50 p-4 dark:bg-zinc-800">
              <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Testing</div>
              <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Components</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-300">Ready for future testing</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
