export default function Hero() {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-sm font-mono text-accent mb-4 inline-block">
          &lt; FullStack /&gt;
        </span>
      </div>
      <h1 className="text-5xl lg:text-7xl font-bold text-balance">
        Arya Dubey
      </h1>
      <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl leading-relaxed">
        Full-Stack Developer focused on Distributed Systems and scalable backend architecture. Experienced in Spring Boot microservices, real-time collaboration platforms with Node.js & Socket.IO, and Android app development using Java and Firebase.
      </p>
      <div className="flex flex-wrap gap-3 pt-4">
        <a
          href="https://github.com/aryaprzz1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-100 border border-slate-700 hover:border-slate-600 rounded-lg transition-all text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/aryaprz1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900/30 hover:bg-blue-900/50 text-blue-400 border border-blue-700/50 hover:border-blue-600 rounded-lg transition-all text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.249-.129.597-.129.946v5.421h-3.554s.05-8.746 0-9.637h3.554v1.364c.429-.647 1.191-1.575 2.9-1.575 2.117 0 3.704 1.385 3.704 4.362v5.486zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.956.77-1.71 1.954-1.71 1.183 0 1.915.754 1.94 1.71 0 .951-.757 1.71-1.979 1.71zm1.581 11.597H3.715V9.815h3.203v10.637zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
          </svg>
          LinkedIn
        </a>
        <a
          href="https://leetcode.com/u/aryaprzz1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-900/30 hover:bg-amber-900/50 text-amber-400 border border-amber-700/50 hover:border-amber-600 rounded-lg transition-all text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M13.483 0a1.374 1.374 0 0 0-.461.1l-.955.3a1.374 1.374 0 0 0-.803.986l-.83 4.95h-.5H6.8l.7-4.55a1.374 1.374 0 0 0-.803-.986l-.956-.3c-.15-.037-.294-.085-.461-.1a1.374 1.374 0 0 0-1.284 1.194l-.83 4.95-.5 0-.5 0 .5 2.993h.5a1.374 1.374 0 0 0 1.38-1.496l-.016-.09h.5a1.374 1.374 0 0 0 1.38 1.496h3.226a1.374 1.374 0 0 0 1.38-1.496h.5l-.016.09a1.374 1.374 0 0 0 1.38 1.496h.5l.5-2.993-.5 0-.5 0-.83-4.95a1.374 1.374 0 0 0-.803-.986l-.956-.3c-.167-.015-.311-.063-.461-.1a1.374 1.374 0 0 0-1.284 1.194zm-13.6-.6a.375.375 0 0 1 .375.375v.375h23.25v-.375a.375.375 0 0 1 .375-.375Z" />
          </svg>
          LeetCode
        </a>
      </div>
    </div>
  )
}
