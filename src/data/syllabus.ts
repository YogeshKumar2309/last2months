// data/syllabus.ts

export interface Subtopic {
  id: string;
  text: string;
}

export interface Task {
  id: string;
  text: string;
  depth: "master" | "deep" | "touch";
  subtopics: Subtopic[];
}

export interface Day {
  id: string;
  label: string;
  subtitle: string;
  startDay: number;
  endDay: number;
  tasks: Task[];
}

export interface Week {
  id: number;
  title: string;
  month: number;
  days: Day[];
}

export const syllabus: Week[] = [

// ============================================================
// MONTH 1
// ============================================================

{
  id: 1,
  title: "MERN Rapid Revision",
  month: 1,
  days: [
    {
      id: "w1d1",
      label: "Day 1–2",
      subtitle: "React Revision",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "r-hooks-1",
          text: "useState",
          depth: "master",
          subtopics: [
            { id: "r-hooks-1-1", text: "Lazy initialization with function" },
            { id: "r-hooks-1-2", text: "Object state — spread pattern vs useReducer" },
            { id: "r-hooks-1-3", text: "Batched updates in React 18" },
          ]
        },
        {
          id: "r-hooks-2",
          text: "useEffect",
          depth: "master",
          subtopics: [
            { id: "r-hooks-2-1", text: "Dependency array rules — exhaustive-deps" },
            { id: "r-hooks-2-2", text: "Cleanup function — timers, subscriptions, abort controllers" },
            { id: "r-hooks-2-3", text: "Avoiding infinite loops" },
            { id: "r-hooks-2-4", text: "useEffect vs useLayoutEffect — when to use which" },
          ]
        },
        {
          id: "r-hooks-3",
          text: "useCallback",
          depth: "master",
          subtopics: [
            { id: "r-hooks-3-1", text: "Referential equality problem" },
            { id: "r-hooks-3-2", text: "When NOT to use useCallback" },
            { id: "r-hooks-3-3", text: "Pairing with React.memo" },
          ]
        },
        {
          id: "r-hooks-4",
          text: "useMemo",
          depth: "master",
          subtopics: [
            { id: "r-hooks-4-1", text: "Expensive computation memoization" },
            { id: "r-hooks-4-2", text: "Derived state pattern" },
            { id: "r-hooks-4-3", text: "useMemo vs useCallback — difference" },
          ]
        },
        {
          id: "r-hooks-5",
          text: "useRef",
          depth: "master",
          subtopics: [
            { id: "r-hooks-5-1", text: "DOM reference — focus, scroll, measure" },
            { id: "r-hooks-5-2", text: "Mutable value that does not trigger re-render" },
            { id: "r-hooks-5-3", text: "Storing previous value pattern" },
          ]
        },
        {
          id: "r-hooks-6",
          text: "useReducer",
          depth: "master",
          subtopics: [
            { id: "r-hooks-6-1", text: "Reducer function — action, state, return new state" },
            { id: "r-hooks-6-2", text: "Complex state shape management" },
            { id: "r-hooks-6-3", text: "Dispatch with payload patterns" },
            { id: "r-hooks-6-4", text: "Combining useReducer + useContext for global state" },
          ]
        },
        {
          id: "r-hooks-7",
          text: "Context API",
          depth: "master",
          subtopics: [
            { id: "r-hooks-7-1", text: "createContext, Provider, useContext" },
            { id: "r-hooks-7-2", text: "Avoid re-render hell — split contexts" },
            { id: "r-hooks-7-3", text: "Context + useReducer — mini Redux pattern" },
            { id: "r-hooks-7-4", text: "When to use Context vs prop drilling vs Zustand" },
          ]
        },
        {
          id: "r-hooks-8",
          text: "Custom Hooks",
          depth: "master",
          subtopics: [
            { id: "r-hooks-8-1", text: "Extracting logic into reusable hooks" },
            { id: "r-hooks-8-2", text: "useFetch — abort controller pattern" },
            { id: "r-hooks-8-3", text: "useLocalStorage hook" },
            { id: "r-hooks-8-4", text: "useDebounce hook" },
          ]
        },
        {
          id: "r-router-1",
          text: "React Router v6",
          depth: "master",
          subtopics: [
            { id: "r-router-1-1", text: "BrowserRouter, Routes, Route setup" },
            { id: "r-router-1-2", text: "useParams — dynamic route params" },
            { id: "r-router-1-3", text: "useNavigate — programmatic navigation" },
            { id: "r-router-1-4", text: "Nested routes + Outlet" },
            { id: "r-router-1-5", text: "Protected routes — auth guard pattern" },
            { id: "r-router-1-6", text: "useSearchParams — query string management" },
            { id: "r-router-1-7", text: "Lazy loading routes with React.lazy + Suspense" },
          ]
        },
        {
          id: "r-perf-1",
          text: "React Performance",
          depth: "master",
          subtopics: [
            { id: "r-perf-1-1", text: "React.memo — prevent unnecessary re-renders" },
            { id: "r-perf-1-2", text: "Key prop — reconciliation optimization" },
            { id: "r-perf-1-3", text: "Code splitting — dynamic import()" },
            { id: "r-perf-1-4", text: "React DevTools Profiler — identify bottlenecks" },
          ]
        },
      ]
    },
    {
      id: "w1d2",
      label: "Day 3–4",
      subtitle: "MongoDB Revision",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "mg-1",
          text: "CRUD Operations",
          depth: "master",
          subtopics: [
            { id: "mg-1-1", text: "insertOne, insertMany" },
            { id: "mg-1-2", text: "find, findOne — query operators $eq $gt $lt $in $nin" },
            { id: "mg-1-3", text: "updateOne, updateMany — $set $unset $push $pull $inc" },
            { id: "mg-1-4", text: "deleteOne, deleteMany" },
            { id: "mg-1-5", text: "findOneAndUpdate — upsert option" },
          ]
        },
        {
          id: "mg-2",
          text: "Aggregation Pipeline",
          depth: "master",
          subtopics: [
            { id: "mg-2-1", text: "$match — filter documents" },
            { id: "mg-2-2", text: "$group — grouping + accumulators $sum $avg $max $min" },
            { id: "mg-2-3", text: "$project — shape output documents" },
            { id: "mg-2-4", text: "$lookup — join with another collection" },
            { id: "mg-2-5", text: "$unwind — flatten arrays" },
            { id: "mg-2-6", text: "$sort, $limit, $skip — pagination" },
            { id: "mg-2-7", text: "$addFields, $replaceRoot" },
            { id: "mg-2-8", text: "Pipeline order matters — $match early for performance" },
          ]
        },
        {
          id: "mg-3",
          text: "Indexes in MongoDB",
          depth: "deep",
          subtopics: [
            { id: "mg-3-1", text: "Single field index" },
            { id: "mg-3-2", text: "Compound index — field order matters" },
            { id: "mg-3-3", text: "Text index — full text search" },
            { id: "mg-3-4", text: "TTL index — auto-expire documents" },
            { id: "mg-3-5", text: "Unique index" },
            { id: "mg-3-6", text: "explain() — index usage analysis" },
            { id: "mg-3-7", text: "Covered queries — index contains all fields needed" },
          ]
        },
        {
          id: "mg-4",
          text: "Mongoose",
          depth: "master",
          subtopics: [
            { id: "mg-4-1", text: "Schema definition — types, required, default, enum" },
            { id: "mg-4-2", text: "Virtuals — computed fields not stored in DB" },
            { id: "mg-4-3", text: "Pre/Post middleware (hooks) — save, find, remove" },
            { id: "mg-4-4", text: "Schema methods vs statics" },
            { id: "mg-4-5", text: "populate() — reference between collections" },
            { id: "mg-4-6", text: "Lean queries — performance optimization" },
            { id: "mg-4-7", text: "Discriminators — inheritance in Mongoose" },
          ]
        },
        {
          id: "mg-5",
          text: "MongoDB Data Modeling",
          depth: "deep",
          subtopics: [
            { id: "mg-5-1", text: "Embedded vs referenced documents — tradeoffs" },
            { id: "mg-5-2", text: "One-to-many — embed or reference?" },
            { id: "mg-5-3", text: "Many-to-many — junction collection pattern" },
            { id: "mg-5-4", text: "Document size limit — 16MB BSON" },
          ]
        },
      ]
    },
    {
      id: "w1d3",
      label: "Day 5–6",
      subtitle: "Express.js Revision",
      startDay: 4,
      endDay: 5,
      tasks: [
        {
          id: "ex-1",
          text: "Middleware System",
          depth: "master",
          subtopics: [
            { id: "ex-1-1", text: "Application-level middleware — app.use()" },
            { id: "ex-1-2", text: "Router-level middleware" },
            { id: "ex-1-3", text: "Error handling middleware — 4 params (err, req, res, next)" },
            { id: "ex-1-4", text: "Built-in middleware — express.json(), express.urlencoded()" },
            { id: "ex-1-5", text: "Third-party — morgan, cors, helmet" },
            { id: "ex-1-6", text: "Middleware execution order — why order matters" },
          ]
        },
        {
          id: "ex-2",
          text: "REST API Best Practices",
          depth: "master",
          subtopics: [
            { id: "ex-2-1", text: "HTTP methods semantics — GET POST PUT PATCH DELETE" },
            { id: "ex-2-2", text: "Status codes — 200 201 204 400 401 403 404 409 422 500" },
            { id: "ex-2-3", text: "API versioning — /v1/ prefix strategy" },
            { id: "ex-2-4", text: "Resource naming — nouns not verbs, plural" },
            { id: "ex-2-5", text: "Consistent error response shape" },
            { id: "ex-2-6", text: "Request validation — express-validator or Zod" },
          ]
        },
        {
          id: "ex-3",
          text: "Router Organization",
          depth: "master",
          subtopics: [
            { id: "ex-3-1", text: "express.Router() — modular routing" },
            { id: "ex-3-2", text: "Route parameters vs query params vs body" },
            { id: "ex-3-3", text: "Nested routers" },
            { id: "ex-3-4", text: "Controller pattern — separate route from logic" },
          ]
        },
        {
          id: "ex-4",
          text: "File Uploads",
          depth: "touch",
          subtopics: [
            { id: "ex-4-1", text: "Multer — diskStorage vs memoryStorage" },
            { id: "ex-4-2", text: "File size limits, file type validation" },
            { id: "ex-4-3", text: "Uploading to S3 via multer-s3" },
          ]
        },
        {
          id: "ex-5",
          text: "Environment Config",
          depth: "master",
          subtopics: [
            { id: "ex-5-1", text: "dotenv setup and best practices" },
            { id: "ex-5-2", text: "Config module pattern — centralized config object" },
            { id: "ex-5-3", text: "Different .env per environment — dev, test, prod" },
          ]
        },
      ]
    },
    {
      id: "w1d4",
      label: "Day 7",
      subtitle: "Mini Project — JWT Auth API",
      startDay: 6,
      endDay: 6,
      tasks: [
        {
          id: "proj-w1",
          text: "Build: Auth API with JWT",
          depth: "master",
          subtopics: [
            { id: "proj-w1-1", text: "POST /auth/register — hash password with bcrypt" },
            { id: "proj-w1-2", text: "POST /auth/login — verify password, return JWT" },
            { id: "proj-w1-3", text: "Auth middleware — verify JWT on protected routes" },
            { id: "proj-w1-4", text: "GET /me — return logged in user" },
            { id: "proj-w1-5", text: "Refresh token endpoint + httpOnly cookie" },
            { id: "proj-w1-6", text: "Logout — clear cookie / blacklist token" },
          ]
        },
      ]
    },
  ]
},

// ============================================================
{
  id: 2,
  title: "Node.js Deep + Advanced",
  month: 1,
  days: [
    {
      id: "w2d1",
      label: "Day 1–2",
      subtitle: "Node Core Internals",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "nc-1",
          text: "Event Loop Internals",
          depth: "master",
          subtopics: [
            { id: "nc-1-1", text: "Call stack — LIFO execution" },
            { id: "nc-1-2", text: "Web APIs / C++ APIs — setTimeout, fs, http" },
            { id: "nc-1-3", text: "Callback queue (macrotask queue)" },
            { id: "nc-1-4", text: "Microtask queue — Promises, queueMicrotask" },
            { id: "nc-1-5", text: "Event loop phases — timers, poll, check, close" },
            { id: "nc-1-6", text: "process.nextTick — highest priority microtask" },
            { id: "nc-1-7", text: "setImmediate vs setTimeout(fn, 0) — difference" },
            { id: "nc-1-8", text: "Blocking the event loop — what to avoid" },
          ]
        },
        {
          id: "nc-2",
          text: "Streams",
          depth: "deep",
          subtopics: [
            { id: "nc-2-1", text: "Readable stream — flowing vs paused mode" },
            { id: "nc-2-2", text: "Writable stream — write(), end(), drain event" },
            { id: "nc-2-3", text: "Transform stream — compress, encrypt on the fly" },
            { id: "nc-2-4", text: "Duplex stream" },
            { id: "nc-2-5", text: "pipe() and pipeline() — backpressure handling" },
            { id: "nc-2-6", text: "Stream large files without memory overload" },
            { id: "nc-2-7", text: "Async iterators with streams" },
          ]
        },
        {
          id: "nc-3",
          text: "Buffers",
          depth: "deep",
          subtopics: [
            { id: "nc-3-1", text: "Buffer.alloc vs Buffer.from" },
            { id: "nc-3-2", text: "Encoding — utf8, hex, base64" },
            { id: "nc-3-3", text: "Buffer vs TypedArray — difference" },
          ]
        },
        {
          id: "nc-4",
          text: "Worker Threads",
          depth: "deep",
          subtopics: [
            { id: "nc-4-1", text: "CPU-bound vs I/O-bound tasks" },
            { id: "nc-4-2", text: "worker_threads module — new Worker()" },
            { id: "nc-4-3", text: "SharedArrayBuffer + Atomics" },
            { id: "nc-4-4", text: "MessageChannel — communication between threads" },
            { id: "nc-4-5", text: "Worker pool pattern" },
          ]
        },
        {
          id: "nc-5",
          text: "Cluster Module",
          depth: "deep",
          subtopics: [
            { id: "nc-5-1", text: "cluster.fork() — spawn workers equal to CPU cores" },
            { id: "nc-5-2", text: "Master-worker communication" },
            { id: "nc-5-3", text: "Cluster vs Worker threads — when to use which" },
            { id: "nc-5-4", text: "PM2 as cluster manager in production" },
          ]
        },
        {
          id: "nc-6",
          text: "Child Processes",
          depth: "deep",
          subtopics: [
            { id: "nc-6-1", text: "exec() vs spawn() vs fork() — differences" },
            { id: "nc-6-2", text: "Communicate via stdio streams" },
            { id: "nc-6-3", text: "When to use child_process" },
          ]
        },
      ]
    },
    {
      id: "w2d2",
      label: "Day 3–4",
      subtitle: "Async Patterns",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "ap-1",
          text: "Promise Patterns",
          depth: "master",
          subtopics: [
            { id: "ap-1-1", text: "Promise.all — parallel, fail fast" },
            { id: "ap-1-2", text: "Promise.allSettled — wait for all regardless" },
            { id: "ap-1-3", text: "Promise.race — first to resolve/reject" },
            { id: "ap-1-4", text: "Promise.any — first to resolve" },
            { id: "ap-1-5", text: "Promise chaining anti-patterns" },
            { id: "ap-1-6", text: "Promisify — util.promisify()" },
          ]
        },
        {
          id: "ap-2",
          text: "Async/Await Error Handling",
          depth: "master",
          subtopics: [
            { id: "ap-2-1", text: "try/catch in async functions" },
            { id: "ap-2-2", text: "Unhandled promise rejections — process.on()" },
            { id: "ap-2-3", text: "Async error wrapper — asyncHandler utility" },
            { id: "ap-2-4", text: "Parallel execution with await — avoid sequential when not needed" },
          ]
        },
        {
          id: "ap-3",
          text: "Rate Limiting in Node",
          depth: "deep",
          subtopics: [
            { id: "ap-3-1", text: "express-rate-limit — basic IP rate limiter" },
            { id: "ap-3-2", text: "Redis-backed rate limiter — rate-limiter-flexible" },
            { id: "ap-3-3", text: "Token bucket algorithm implementation" },
            { id: "ap-3-4", text: "Per-user vs per-IP vs per-route limiting" },
          ]
        },
        {
          id: "ap-4",
          text: "Node.js Memory Management",
          depth: "touch",
          subtopics: [
            { id: "ap-4-1", text: "V8 heap — young generation + old generation" },
            { id: "ap-4-2", text: "Garbage collection basics — mark and sweep" },
            { id: "ap-4-3", text: "Common memory leaks — global vars, closures, event listeners" },
            { id: "ap-4-4", text: "process.memoryUsage() — monitor heap" },
          ]
        },
      ]
    },
    {
      id: "w2d3",
      label: "Day 5–6",
      subtitle: "Node Production Patterns",
      startDay: 4,
      endDay: 5,
      tasks: [
        {
          id: "np-1",
          text: "Middleware Pattern",
          depth: "master",
          subtopics: [
            { id: "np-1-1", text: "Composing middleware — compose() pattern" },
            { id: "np-1-2", text: "Koa-style middleware — async/await next()" },
            { id: "np-1-3", text: "Plugin architecture — register/use pattern" },
          ]
        },
        {
          id: "np-2",
          text: "BullMQ — Background Jobs",
          depth: "deep",
          subtopics: [
            { id: "np-2-1", text: "Queue, Worker, Job concepts" },
            { id: "np-2-2", text: "Job options — delay, priority, attempts, backoff" },
            { id: "np-2-3", text: "Repeatable jobs — cron pattern" },
            { id: "np-2-4", text: "Job events — completed, failed, progress" },
            { id: "np-2-5", text: "Concurrency — parallel workers" },
            { id: "np-2-6", text: "Dead letter queue — failed job handling" },
            { id: "np-2-7", text: "BullMQ dashboard — Bull Board" },
          ]
        },
        {
          id: "np-3",
          text: "Logging",
          depth: "master",
          subtopics: [
            { id: "np-3-1", text: "Winston — log levels, transports, formats" },
            { id: "np-3-2", text: "Morgan — HTTP request logging" },
            { id: "np-3-3", text: "Correlation ID — trace requests across services" },
            { id: "np-3-4", text: "Log to file + console in dev, JSON in prod" },
            { id: "np-3-5", text: "Sensitive data redaction in logs" },
          ]
        },
        {
          id: "np-4",
          text: "Config + Startup",
          depth: "master",
          subtopics: [
            { id: "np-4-1", text: "Graceful shutdown — SIGTERM handler" },
            { id: "np-4-2", text: "Health check endpoint — /health" },
            { id: "np-4-3", text: "Startup validation — check DB connection, env vars" },
          ]
        },
      ]
    },
    {
      id: "w2d4",
      label: "Day 7",
      subtitle: "Practice — Job Queue",
      startDay: 6,
      endDay: 6,
      tasks: [
        {
          id: "proj-w2",
          text: "Build: Email Sender with BullMQ",
          depth: "master",
          subtopics: [
            { id: "proj-w2-1", text: "Queue producer — POST /send-email adds job" },
            { id: "proj-w2-2", text: "Worker — processes email job with Nodemailer" },
            { id: "proj-w2-3", text: "Retry logic — 3 attempts with exponential backoff" },
            { id: "proj-w2-4", text: "Job status endpoint — GET /job/:id" },
            { id: "proj-w2-5", text: "Bull Board UI for monitoring" },
          ]
        },
      ]
    },
  ]
},

// ============================================================
{
  id: 3,
  title: "SQL — Absolute Master",
  month: 1,
  days: [
    {
      id: "w3d1",
      label: "Day 1–2",
      subtitle: "SQL Foundations Revision",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "sq-1",
          text: "JOINs",
          depth: "master",
          subtopics: [
            { id: "sq-1-1", text: "INNER JOIN — matching rows only" },
            { id: "sq-1-2", text: "LEFT JOIN — all left + matching right" },
            { id: "sq-1-3", text: "RIGHT JOIN" },
            { id: "sq-1-4", text: "FULL OUTER JOIN" },
            { id: "sq-1-5", text: "CROSS JOIN — cartesian product" },
            { id: "sq-1-6", text: "SELF JOIN — table joins itself" },
            { id: "sq-1-7", text: "Multiple JOINs — joining 3+ tables" },
          ]
        },
        {
          id: "sq-2",
          text: "Subqueries",
          depth: "master",
          subtopics: [
            { id: "sq-2-1", text: "Scalar subquery — returns single value" },
            { id: "sq-2-2", text: "Row subquery" },
            { id: "sq-2-3", text: "Table subquery — in FROM clause" },
            { id: "sq-2-4", text: "Correlated subquery — references outer query" },
            { id: "sq-2-5", text: "EXISTS vs IN — performance difference" },
          ]
        },
        {
          id: "sq-3",
          text: "CTEs (Common Table Expressions)",
          depth: "master",
          subtopics: [
            { id: "sq-3-1", text: "WITH clause syntax" },
            { id: "sq-3-2", text: "Multiple CTEs in one query" },
            { id: "sq-3-3", text: "Recursive CTE — tree/hierarchy traversal" },
            { id: "sq-3-4", text: "CTE vs subquery vs temp table — when to use" },
          ]
        },
        {
          id: "sq-4",
          text: "Window Functions",
          depth: "master",
          subtopics: [
            { id: "sq-4-1", text: "ROW_NUMBER() — unique sequential number" },
            { id: "sq-4-2", text: "RANK() vs DENSE_RANK() — tie handling" },
            { id: "sq-4-3", text: "LEAD() and LAG() — next/prev row value" },
            { id: "sq-4-4", text: "FIRST_VALUE() and LAST_VALUE()" },
            { id: "sq-4-5", text: "SUM() OVER(), AVG() OVER() — running totals" },
            { id: "sq-4-6", text: "PARTITION BY — reset window per group" },
            { id: "sq-4-7", text: "ORDER BY inside OVER()" },
            { id: "sq-4-8", text: "Frame clause — ROWS BETWEEN" },
          ]
        },
        {
          id: "sq-5",
          text: "Aggregations",
          depth: "master",
          subtopics: [
            { id: "sq-5-1", text: "GROUP BY — group rows" },
            { id: "sq-5-2", text: "HAVING — filter after aggregation" },
            { id: "sq-5-3", text: "ROLLUP — subtotals + grand total" },
            { id: "sq-5-4", text: "DISTINCT — unique rows" },
            { id: "sq-5-5", text: "UNION vs UNION ALL — with/without dedup" },
            { id: "sq-5-6", text: "INTERSECT and EXCEPT" },
          ]
        },
        {
          id: "sq-6",
          text: "NULL Handling",
          depth: "master",
          subtopics: [
            { id: "sq-6-1", text: "IS NULL vs = NULL — why = NULL fails" },
            { id: "sq-6-2", text: "COALESCE — first non-null value" },
            { id: "sq-6-3", text: "NULLIF — return null if equal" },
            { id: "sq-6-4", text: "CASE WHEN — conditional logic" },
            { id: "sq-6-5", text: "NULL in aggregations — COUNT(*) vs COUNT(col)" },
          ]
        },
      ]
    },
    {
      id: "w3d2",
      label: "Day 3–4",
      subtitle: "Indexes + Query Optimization",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "idx-1",
          text: "Index Types",
          depth: "master",
          subtopics: [
            { id: "idx-1-1", text: "B-tree index — default, range queries, ORDER BY" },
            { id: "idx-1-2", text: "Hash index — exact match only" },
            { id: "idx-1-3", text: "GIN index — full text search, arrays, JSONB" },
            { id: "idx-1-4", text: "BRIN index — large tables with sequential data" },
            { id: "idx-1-5", text: "Partial index — index only a subset of rows" },
            { id: "idx-1-6", text: "Expression index — index on function result" },
          ]
        },
        {
          id: "idx-2",
          text: "Composite Indexes",
          depth: "master",
          subtopics: [
            { id: "idx-2-1", text: "Column order matters — leftmost prefix rule" },
            { id: "idx-2-2", text: "When composite index is used vs not" },
            { id: "idx-2-3", text: "Covering index — all needed columns in index" },
          ]
        },
        {
          id: "idx-3",
          text: "EXPLAIN ANALYZE",
          depth: "master",
          subtopics: [
            { id: "idx-3-1", text: "Seq Scan vs Index Scan vs Index Only Scan" },
            { id: "idx-3-2", text: "Bitmap Heap Scan" },
            { id: "idx-3-3", text: "Nested Loop vs Hash Join vs Merge Join" },
            { id: "idx-3-4", text: "Cost estimates — startup cost vs total cost" },
            { id: "idx-3-5", text: "Actual rows vs estimated rows — statistics" },
            { id: "idx-3-6", text: "ANALYZE — update table statistics" },
          ]
        },
        {
          id: "idx-4",
          text: "Query Optimization Techniques",
          depth: "master",
          subtopics: [
            { id: "idx-4-1", text: "Avoid SELECT * — select only needed columns" },
            { id: "idx-4-2", text: "Index on WHERE clause columns" },
            { id: "idx-4-3", text: "Avoid functions on indexed columns in WHERE" },
            { id: "idx-4-4", text: "N+1 problem — batch fetch with IN() or JOIN" },
            { id: "idx-4-5", text: "Pagination — OFFSET vs cursor-based" },
            { id: "idx-4-6", text: "Avoid OR on different columns — use UNION" },
            { id: "idx-4-7", text: "LIMIT early in subqueries" },
          ]
        },
      ]
    },
    {
      id: "w3d3",
      label: "Day 5",
      subtitle: "Transactions + ACID",
      startDay: 4,
      endDay: 4,
      tasks: [
        {
          id: "tx-1",
          text: "ACID Properties",
          depth: "master",
          subtopics: [
            { id: "tx-1-1", text: "Atomicity — all or nothing" },
            { id: "tx-1-2", text: "Consistency — DB stays valid before and after" },
            { id: "tx-1-3", text: "Isolation — concurrent transactions don't interfere" },
            { id: "tx-1-4", text: "Durability — committed data survives crash" },
          ]
        },
        {
          id: "tx-2",
          text: "Transaction Syntax",
          depth: "master",
          subtopics: [
            { id: "tx-2-1", text: "BEGIN, COMMIT, ROLLBACK" },
            { id: "tx-2-2", text: "SAVEPOINT — partial rollback" },
            { id: "tx-2-3", text: "Autocommit mode" },
          ]
        },
        {
          id: "tx-3",
          text: "Isolation Levels",
          depth: "master",
          subtopics: [
            { id: "tx-3-1", text: "Read Uncommitted — dirty reads possible" },
            { id: "tx-3-2", text: "Read Committed — PostgreSQL default" },
            { id: "tx-3-3", text: "Repeatable Read — phantom reads possible" },
            { id: "tx-3-4", text: "Serializable — strongest, slowest" },
            { id: "tx-3-5", text: "Dirty read, Non-repeatable read, Phantom read — definitions" },
            { id: "tx-3-6", text: "SET TRANSACTION ISOLATION LEVEL syntax" },
          ]
        },
        {
          id: "tx-4",
          text: "Locking + Deadlocks",
          depth: "master",
          subtopics: [
            { id: "tx-4-1", text: "Row-level locks vs table-level locks" },
            { id: "tx-4-2", text: "SELECT FOR UPDATE — explicit row lock" },
            { id: "tx-4-3", text: "Deadlock — two transactions waiting on each other" },
            { id: "tx-4-4", text: "Deadlock detection — PostgreSQL auto-detects and rolls back" },
            { id: "tx-4-5", text: "Deadlock prevention — consistent lock ordering" },
            { id: "tx-4-6", text: "Advisory locks — application-level locking" },
          ]
        },
      ]
    },
    {
      id: "w3d4",
      label: "Day 6–7",
      subtitle: "PostgreSQL Production",
      startDay: 5,
      endDay: 6,
      tasks: [
        {
          id: "pg-1",
          text: "Schema Design + Normalization",
          depth: "master",
          subtopics: [
            { id: "pg-1-1", text: "1NF — atomic values, no repeating groups" },
            { id: "pg-1-2", text: "2NF — no partial dependency on composite key" },
            { id: "pg-1-3", text: "3NF — no transitive dependency" },
            { id: "pg-1-4", text: "BCNF — stronger 3NF" },
            { id: "pg-1-5", text: "Denormalization — when performance > purity" },
            { id: "pg-1-6", text: "Surrogate vs natural keys" },
            { id: "pg-1-7", text: "UUID vs serial/bigserial — tradeoffs" },
          ]
        },
        {
          id: "pg-2",
          text: "Advanced PostgreSQL Features",
          depth: "deep",
          subtopics: [
            { id: "pg-2-1", text: "Table partitioning — range, list, hash" },
            { id: "pg-2-2", text: "Partition pruning — query only relevant partition" },
            { id: "pg-2-3", text: "Views — virtual table from SELECT" },
            { id: "pg-2-4", text: "Materialized views — cached query result" },
            { id: "pg-2-5", text: "REFRESH MATERIALIZED VIEW — manual vs auto" },
            { id: "pg-2-6", text: "JSONB columns — store + query JSON" },
            { id: "pg-2-7", text: "Array columns — array operators" },
            { id: "pg-2-8", text: "Generated columns — computed always" },
          ]
        },
        {
          id: "pg-3",
          text: "Stored Procedures + Triggers",
          depth: "touch",
          subtopics: [
            { id: "pg-3-1", text: "CREATE FUNCTION — PL/pgSQL basics" },
            { id: "pg-3-2", text: "CREATE PROCEDURE — vs function" },
            { id: "pg-3-3", text: "Triggers — BEFORE/AFTER INSERT UPDATE DELETE" },
            { id: "pg-3-4", text: "Audit log trigger — auto updated_at" },
          ]
        },
      ]
    },
  ]
},

// ============================================================
{
  id: 4,
  title: "Node + SQL Integration + ORM",
  month: 1,
  days: [
    {
      id: "w4d1",
      label: "Day 1–2",
      subtitle: "Prisma ORM",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "pr-1",
          text: "Prisma Schema",
          depth: "master",
          subtopics: [
            { id: "pr-1-1", text: "schema.prisma — datasource, generator, models" },
            { id: "pr-1-2", text: "Field types — String, Int, Boolean, DateTime, Json" },
            { id: "pr-1-3", text: "Relations — one-to-one, one-to-many, many-to-many" },
            { id: "pr-1-4", text: "@id @default @unique @relation annotations" },
            { id: "pr-1-5", text: "Enum types in Prisma" },
          ]
        },
        {
          id: "pr-2",
          text: "Prisma Migrations",
          depth: "master",
          subtopics: [
            { id: "pr-2-1", text: "prisma migrate dev — create + apply migration" },
            { id: "pr-2-2", text: "prisma migrate deploy — production" },
            { id: "pr-2-3", text: "prisma db push — prototype without migration file" },
            { id: "pr-2-4", text: "prisma studio — GUI browser" },
            { id: "pr-2-5", text: "Seeding — prisma/seed.ts" },
          ]
        },
        {
          id: "pr-3",
          text: "Prisma Client Queries",
          depth: "master",
          subtopics: [
            { id: "pr-3-1", text: "findMany — where, select, include, orderBy, skip, take" },
            { id: "pr-3-2", text: "findUnique vs findFirst" },
            { id: "pr-3-3", text: "create, createMany" },
            { id: "pr-3-4", text: "update, updateMany, upsert" },
            { id: "pr-3-5", text: "delete, deleteMany" },
            { id: "pr-3-6", text: "Nested writes — create related records in one query" },
            { id: "pr-3-7", text: "Raw queries — $queryRaw, $executeRaw" },
            { id: "pr-3-8", text: "Transactions — prisma.$transaction([])" },
          ]
        },
      ]
    },
    {
      id: "w4d2",
      label: "Day 3–4",
      subtitle: "Connection Pooling + Caching",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "cp-1",
          text: "PostgreSQL Connection Pooling",
          depth: "master",
          subtopics: [
            { id: "cp-1-1", text: "Why pooling — DB connection is expensive" },
            { id: "cp-1-2", text: "pg Pool — min, max, idleTimeoutMillis" },
            { id: "cp-1-3", text: "Pool sizing formula — connections per CPU" },
            { id: "cp-1-4", text: "PgBouncer — external pooler, session vs transaction mode" },
            { id: "cp-1-5", text: "Connection string params — pool_mode, max_client_conn" },
          ]
        },
        {
          id: "cp-2",
          text: "N+1 Problem",
          depth: "master",
          subtopics: [
            { id: "cp-2-1", text: "What is N+1 — 1 query + N queries for relations" },
            { id: "cp-2-2", text: "Detecting N+1 in Prisma — logging queries" },
            { id: "cp-2-3", text: "Fix with include — eager loading" },
            { id: "cp-2-4", text: "Fix with select — only needed fields" },
            { id: "cp-2-5", text: "DataLoader pattern — batching" },
          ]
        },
        {
          id: "cp-3",
          text: "Redis Caching",
          depth: "deep",
          subtopics: [
            { id: "cp-3-1", text: "Cache-aside pattern — check cache first, then DB" },
            { id: "cp-3-2", text: "Write-through — write to cache + DB together" },
            { id: "cp-3-3", text: "Cache invalidation — TTL vs event-based" },
            { id: "cp-3-4", text: "ioredis setup in Node" },
            { id: "cp-3-5", text: "Cache key design — prefix:id pattern" },
            { id: "cp-3-6", text: "Serialize/deserialize — JSON.stringify in Redis" },
            { id: "cp-3-7", text: "Redis data types — String, Hash, List, Set, Sorted Set" },
          ]
        },
      ]
    },
    {
      id: "w4d3",
      label: "Day 5–6",
      subtitle: "API Design Patterns",
      startDay: 4,
      endDay: 5,
      tasks: [
        {
          id: "ad-1",
          text: "Pagination",
          depth: "master",
          subtopics: [
            { id: "ad-1-1", text: "Offset pagination — skip + take, simple but slow at scale" },
            { id: "ad-1-2", text: "Cursor-based pagination — after cursor ID" },
            { id: "ad-1-3", text: "Keyset pagination — WHERE id > last_id ORDER BY id" },
            { id: "ad-1-4", text: "Response meta — total, hasNext, cursor" },
          ]
        },
        {
          id: "ad-2",
          text: "Filtering + Sorting",
          depth: "master",
          subtopics: [
            { id: "ad-2-1", text: "Query param design — ?filter[status]=active" },
            { id: "ad-2-2", text: "Dynamic WHERE builder in Prisma" },
            { id: "ad-2-3", text: "Sort param — ?sort=-createdAt (minus = desc)" },
            { id: "ad-2-4", text: "Multi-field sort" },
            { id: "ad-2-5", text: "Search — full text search in PostgreSQL" },
          ]
        },
        {
          id: "ad-3",
          text: "Response Standards",
          depth: "master",
          subtopics: [
            { id: "ad-3-1", text: "Success response shape — { data, meta, message }" },
            { id: "ad-3-2", text: "Error response shape — { error, code, details }" },
            { id: "ad-3-3", text: "Validation error format — field-level errors" },
            { id: "ad-3-4", text: "HTTP status codes — correct usage" },
            { id: "ad-3-5", text: "Envelope vs no-envelope debate" },
          ]
        },
      ]
    },
    {
      id: "w4d4",
      label: "Day 7",
      subtitle: "Full Project — Blog API",
      startDay: 6,
      endDay: 6,
      tasks: [
        {
          id: "proj-w4",
          text: "Build: Blog API",
          depth: "master",
          subtopics: [
            { id: "proj-w4-1", text: "Auth — JWT + refresh tokens" },
            { id: "proj-w4-2", text: "Posts CRUD — with cursor pagination" },
            { id: "proj-w4-3", text: "Comments — nested threaded" },
            { id: "proj-w4-4", text: "Tags — many-to-many with posts" },
            { id: "proj-w4-5", text: "Redis cache — GET /posts cached with TTL" },
            { id: "proj-w4-6", text: "Cache invalidation on POST/PUT/DELETE" },
            { id: "proj-w4-7", text: "Zod input validation on all routes" },
            { id: "proj-w4-8", text: "Prisma + PostgreSQL full schema" },
          ]
        },
      ]
    },
  ]
},

// ============================================================
// MONTH 2
// ============================================================

{
  id: 5,
  title: "System Design Fundamentals",
  month: 2,
  days: [
    {
      id: "w5d1",
      label: "Day 1–2",
      subtitle: "Core Concepts",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "sd-1",
          text: "Scaling",
          depth: "deep",
          subtopics: [
            { id: "sd-1-1", text: "Vertical scaling — bigger machine, single point of failure" },
            { id: "sd-1-2", text: "Horizontal scaling — more machines, stateless requirement" },
            { id: "sd-1-3", text: "Stateless vs stateful services" },
            { id: "sd-1-4", text: "Load balancer — distributes traffic across instances" },
            { id: "sd-1-5", text: "Auto-scaling — scale based on CPU/memory/requests" },
          ]
        },
        {
          id: "sd-2",
          text: "CAP Theorem",
          depth: "deep",
          subtopics: [
            { id: "sd-2-1", text: "Consistency — every read gets latest write" },
            { id: "sd-2-2", text: "Availability — every request gets a response" },
            { id: "sd-2-3", text: "Partition tolerance — system works despite network splits" },
            { id: "sd-2-4", text: "You can only have 2 of 3 — why" },
            { id: "sd-2-5", text: "CP systems — PostgreSQL, HBase, Zookeeper" },
            { id: "sd-2-6", text: "AP systems — DynamoDB, Cassandra, CouchDB" },
            { id: "sd-2-7", text: "Eventual consistency — definition + examples" },
          ]
        },
        {
          id: "sd-3",
          text: "RDBMS vs NoSQL",
          depth: "deep",
          subtopics: [
            { id: "sd-3-1", text: "When RDBMS — ACID, relations, complex queries" },
            { id: "sd-3-2", text: "When MongoDB — flexible schema, document model" },
            { id: "sd-3-3", text: "When Redis — caching, sessions, rate limiting" },
            { id: "sd-3-4", text: "When Cassandra — time series, write-heavy, wide column" },
            { id: "sd-3-5", text: "When Elasticsearch — full text search, log analytics" },
            { id: "sd-3-6", text: "Polyglot persistence — multiple DBs in one system" },
          ]
        },
      ]
    },
    {
      id: "w5d2",
      label: "Day 3–4",
      subtitle: "RDBMS in System Design",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "rdb-1",
          text: "Database Sharding",
          depth: "deep",
          subtopics: [
            { id: "rdb-1-1", text: "What is sharding — horizontal partitioning across servers" },
            { id: "rdb-1-2", text: "Range-based sharding — e.g. user IDs 1–1M on shard 1" },
            { id: "rdb-1-3", text: "Hash-based sharding — consistent hash ring" },
            { id: "rdb-1-4", text: "Directory-based sharding — lookup table" },
            { id: "rdb-1-5", text: "Shard key selection — hotspot problem" },
            { id: "rdb-1-6", text: "Cross-shard queries — why they're painful" },
            { id: "rdb-1-7", text: "Resharding — adding more shards" },
          ]
        },
        {
          id: "rdb-2",
          text: "Read Replicas",
          depth: "deep",
          subtopics: [
            { id: "rdb-2-1", text: "Primary-replica replication — WAL streaming" },
            { id: "rdb-2-2", text: "Replication lag — why it happens" },
            { id: "rdb-2-3", text: "Read-your-writes consistency problem" },
            { id: "rdb-2-4", text: "Routing reads to replica, writes to primary" },
            { id: "rdb-2-5", text: "Synchronous vs asynchronous replication" },
          ]
        },
        {
          id: "rdb-3",
          text: "Connection Pooling at Scale",
          depth: "deep",
          subtopics: [
            { id: "rdb-3-1", text: "PostgreSQL max_connections limit" },
            { id: "rdb-3-2", text: "PgBouncer — transaction pooling mode" },
            { id: "rdb-3-3", text: "Pgpool-II — load balancing + connection pooling" },
            { id: "rdb-3-4", text: "Connection pool sizing in microservices" },
          ]
        },
      ]
    },
    {
      id: "w5d3",
      label: "Day 5–6",
      subtitle: "Caching + Message Queues",
      startDay: 4,
      endDay: 5,
      tasks: [
        {
          id: "cq-1",
          text: "Cache Strategies",
          depth: "deep",
          subtopics: [
            { id: "cq-1-1", text: "Cache-aside (lazy loading) — app manages cache" },
            { id: "cq-1-2", text: "Write-through — write to cache + DB atomically" },
            { id: "cq-1-3", text: "Write-behind (write-back) — write to cache, async to DB" },
            { id: "cq-1-4", text: "Read-through — cache fetches from DB on miss" },
            { id: "cq-1-5", text: "LRU eviction — least recently used" },
            { id: "cq-1-6", text: "LFU eviction — least frequently used" },
            { id: "cq-1-7", text: "Cache stampede — thundering herd problem + solutions" },
            { id: "cq-1-8", text: "Cache warming — pre-populate on startup" },
          ]
        },
        {
          id: "cq-2",
          text: "Redis Advanced",
          depth: "deep",
          subtopics: [
            { id: "cq-2-1", text: "Pub/Sub — publish to channel, subscribe" },
            { id: "cq-2-2", text: "Redis Streams — persistent ordered log" },
            { id: "cq-2-3", text: "Sorted sets — leaderboards, rate limiting with scores" },
            { id: "cq-2-4", text: "Lua scripting — atomic multi-command" },
            { id: "cq-2-5", text: "Redis cluster vs sentinel — HA setup" },
          ]
        },
        {
          id: "cq-3",
          text: "Kafka Basics",
          depth: "touch",
          subtopics: [
            { id: "cq-3-1", text: "Topics, partitions, consumer groups" },
            { id: "cq-3-2", text: "Producer — publish message to topic" },
            { id: "cq-3-3", text: "Consumer — poll messages, offset commit" },
            { id: "cq-3-4", text: "Kafka vs BullMQ — when to use which" },
          ]
        },
      ]
    },
    {
      id: "w5d4",
      label: "Day 7",
      subtitle: "Practice — URL Shortener Design",
      startDay: 6,
      endDay: 6,
      tasks: [
        {
          id: "proj-w5",
          text: "Design: URL Shortener",
          depth: "deep",
          subtopics: [
            { id: "proj-w5-1", text: "Requirements — functional + non-functional" },
            { id: "proj-w5-2", text: "Scale estimation — QPS, storage" },
            { id: "proj-w5-3", text: "Short code generation — base62 encoding" },
            { id: "proj-w5-4", text: "DB schema — PostgreSQL or Cassandra?" },
            { id: "proj-w5-5", text: "Cache layer — Redis for hot URLs" },
            { id: "proj-w5-6", text: "Redirect service — 301 vs 302" },
            { id: "proj-w5-7", text: "Analytics — click tracking async via queue" },
          ]
        },
      ]
    },
  ]
},

// ============================================================
{
  id: 6,
  title: "System Design — High Level",
  month: 2,
  days: [
    {
      id: "w6d1",
      label: "Day 1–2",
      subtitle: "Common System Designs",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "hld-1",
          text: "Design Twitter Feed",
          depth: "deep",
          subtopics: [
            { id: "hld-1-1", text: "Fanout on write — push to all followers on post" },
            { id: "hld-1-2", text: "Fanout on read — pull and merge on request" },
            { id: "hld-1-3", text: "Hybrid — fanout on write for regular, on read for celebrities" },
            { id: "hld-1-4", text: "Feed cache — sorted set in Redis per user" },
            { id: "hld-1-5", text: "Follow graph storage — adjacency list in DB" },
            { id: "hld-1-6", text: "Timeline generation service" },
          ]
        },
        {
          id: "hld-2",
          text: "Design File Upload (S3 Clone)",
          depth: "deep",
          subtopics: [
            { id: "hld-2-1", text: "Pre-signed URLs — client uploads directly to S3" },
            { id: "hld-2-2", text: "Chunked upload — large file in parts" },
            { id: "hld-2-3", text: "Metadata storage — PostgreSQL for file info" },
            { id: "hld-2-4", text: "CDN — serve files from edge" },
            { id: "hld-2-5", text: "Deduplication — content hash check" },
          ]
        },
      ]
    },
    {
      id: "w6d2",
      label: "Day 3–4",
      subtitle: "RDBMS Deep Design Patterns",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "rdp-1",
          text: "Multi-Tenant Database Design",
          depth: "deep",
          subtopics: [
            { id: "rdp-1-1", text: "Database per tenant — isolation, expensive" },
            { id: "rdp-1-2", text: "Schema per tenant — PostgreSQL schemas" },
            { id: "rdp-1-3", text: "Shared schema — tenant_id column on every table" },
            { id: "rdp-1-4", text: "Row-level security in PostgreSQL — RLS policies" },
            { id: "rdp-1-5", text: "Tenant routing middleware" },
          ]
        },
        {
          id: "rdp-2",
          text: "Soft Delete + Audit",
          depth: "deep",
          subtopics: [
            { id: "rdp-2-1", text: "Soft delete — deleted_at timestamp column" },
            { id: "rdp-2-2", text: "Partial index — WHERE deleted_at IS NULL" },
            { id: "rdp-2-3", text: "Audit log table — who changed what when" },
            { id: "rdp-2-4", text: "Trigger-based audit vs application-level audit" },
            { id: "rdp-2-5", text: "Event sourcing basics — store events not state" },
          ]
        },
        {
          id: "rdp-3",
          text: "Optimistic vs Pessimistic Locking",
          depth: "deep",
          subtopics: [
            { id: "rdp-3-1", text: "Pessimistic — SELECT FOR UPDATE, lock row on read" },
            { id: "rdp-3-2", text: "Optimistic — version column, check on update" },
            { id: "rdp-3-3", text: "Optimistic locking in Prisma — version field" },
            { id: "rdp-3-4", text: "When to use which — contention level" },
          ]
        },
      ]
    },
    {
      id: "w6d3",
      label: "Day 5",
      subtitle: "Load Balancing + Rate Limiting",
      startDay: 4,
      endDay: 4,
      tasks: [
        {
          id: "lb-1",
          text: "Load Balancing",
          depth: "deep",
          subtopics: [
            { id: "lb-1-1", text: "Round-robin — equal distribution" },
            { id: "lb-1-2", text: "Least connections — send to least busy" },
            { id: "lb-1-3", text: "IP hash — sticky sessions by client IP" },
            { id: "lb-1-4", text: "Layer 4 vs Layer 7 load balancer" },
            { id: "lb-1-5", text: "Health checks — remove unhealthy instances" },
            { id: "lb-1-6", text: "Nginx as load balancer — basic config" },
          ]
        },
        {
          id: "lb-2",
          text: "Rate Limiting Algorithms",
          depth: "deep",
          subtopics: [
            { id: "lb-2-1", text: "Fixed window counter — simple, boundary burst problem" },
            { id: "lb-2-2", text: "Sliding window log — accurate, memory heavy" },
            { id: "lb-2-3", text: "Sliding window counter — hybrid" },
            { id: "lb-2-4", text: "Token bucket — steady rate, allows burst" },
            { id: "lb-2-5", text: "Leaky bucket — strict output rate" },
            { id: "lb-2-6", text: "Redis implementation of token bucket" },
          ]
        },
      ]
    },
    {
      id: "w6d4",
      label: "Day 6–7",
      subtitle: "Docker — Touch",
      startDay: 5,
      endDay: 6,
      tasks: [
        {
          id: "dk-1",
          text: "Docker Fundamentals",
          depth: "touch",
          subtopics: [
            { id: "dk-1-1", text: "Image vs Container — difference" },
            { id: "dk-1-2", text: "Dockerfile — FROM, RUN, COPY, WORKDIR, EXPOSE, CMD" },
            { id: "dk-1-3", text: "Multi-stage build — smaller production image" },
            { id: "dk-1-4", text: "docker build, docker run, docker ps, docker logs" },
            { id: "dk-1-5", text: "Volumes — persist data outside container" },
            { id: "dk-1-6", text: "Networks — bridge, host, overlay" },
          ]
        },
        {
          id: "dk-2",
          text: "Docker Compose",
          depth: "touch",
          subtopics: [
            { id: "dk-2-1", text: "docker-compose.yml — services, volumes, networks" },
            { id: "dk-2-2", text: "Node + PostgreSQL + Redis compose setup" },
            { id: "dk-2-3", text: "Environment variables in compose" },
            { id: "dk-2-4", text: "depends_on — service startup order" },
            { id: "dk-2-5", text: "Health check in compose" },
          ]
        },
      ]
    },
  ]
},

// ============================================================
{
  id: 7,
  title: "Security — Deep",
  month: 2,
  days: [
    {
      id: "w7d1",
      label: "Day 1–2",
      subtitle: "Auth Security",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "sec-1",
          text: "JWT Deep Dive",
          depth: "deep",
          subtopics: [
            { id: "sec-1-1", text: "JWT structure — header.payload.signature" },
            { id: "sec-1-2", text: "Signing algorithms — HS256 vs RS256 — when to use which" },
            { id: "sec-1-3", text: "Access token short expiry — 15 min" },
            { id: "sec-1-4", text: "Refresh token — long-lived, stored in httpOnly cookie" },
            { id: "sec-1-5", text: "Refresh token rotation — new token each use" },
            { id: "sec-1-6", text: "Token family detection — detect theft via reuse" },
            { id: "sec-1-7", text: "JWT revocation — blacklist in Redis" },
            { id: "sec-1-8", text: "Never store JWT in localStorage — XSS risk" },
          ]
        },
        {
          id: "sec-2",
          text: "OAuth 2.0",
          depth: "deep",
          subtopics: [
            { id: "sec-2-1", text: "Roles — Resource Owner, Client, Auth Server, Resource Server" },
            { id: "sec-2-2", text: "Authorization Code flow — server-side apps" },
            { id: "sec-2-3", text: "PKCE — Proof Key for Code Exchange, for SPAs" },
            { id: "sec-2-4", text: "Client Credentials — machine to machine" },
            { id: "sec-2-5", text: "Scopes — granular permission" },
            { id: "sec-2-6", text: "OpenID Connect — OAuth 2.0 + identity layer" },
          ]
        },
        {
          id: "sec-3",
          text: "Session vs Token Auth",
          depth: "deep",
          subtopics: [
            { id: "sec-3-1", text: "Session — server stores state, client has session ID" },
            { id: "sec-3-2", text: "Token — stateless, server stores nothing" },
            { id: "sec-3-3", text: "Scaling sessions — sticky sessions or Redis session store" },
            { id: "sec-3-4", text: "When to choose session vs JWT" },
          ]
        },
      ]
    },
    {
      id: "w7d2",
      label: "Day 3–4",
      subtitle: "API Attack Prevention",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "sec-4",
          text: "SQL Injection",
          depth: "deep",
          subtopics: [
            { id: "sec-4-1", text: "How SQL injection works — malicious input in query" },
            { id: "sec-4-2", text: "Parameterized queries — pg placeholder $1 $2" },
            { id: "sec-4-3", text: "Prepared statements" },
            { id: "sec-4-4", text: "ORM safety — Prisma/Sequelize escape by default" },
            { id: "sec-4-5", text: "Second-order SQL injection" },
          ]
        },
        {
          id: "sec-5",
          text: "XSS — Cross Site Scripting",
          depth: "deep",
          subtopics: [
            { id: "sec-5-1", text: "Reflected XSS — script in URL" },
            { id: "sec-5-2", text: "Stored XSS — script saved in DB" },
            { id: "sec-5-3", text: "DOM-based XSS" },
            { id: "sec-5-4", text: "Prevention — output encode, DOMPurify, CSP header" },
            { id: "sec-5-5", text: "Content-Security-Policy header setup" },
          ]
        },
        {
          id: "sec-6",
          text: "CSRF — Cross Site Request Forgery",
          depth: "deep",
          subtopics: [
            { id: "sec-6-1", text: "How CSRF works — victim clicks link that makes request" },
            { id: "sec-6-2", text: "CSRF token — synchronizer token pattern" },
            { id: "sec-6-3", text: "SameSite cookie attribute — Strict, Lax, None" },
            { id: "sec-6-4", text: "Double submit cookie pattern" },
            { id: "sec-6-5", text: "Origin + Referer header validation" },
          ]
        },
        {
          id: "sec-7",
          text: "Security Headers",
          depth: "deep",
          subtopics: [
            { id: "sec-7-1", text: "Helmet.js — sets 14 security headers automatically" },
            { id: "sec-7-2", text: "CORS — allowed origins, methods, credentials" },
            { id: "sec-7-3", text: "HSTS — force HTTPS" },
            { id: "sec-7-4", text: "X-Frame-Options — prevent clickjacking" },
            { id: "sec-7-5", text: "X-Content-Type-Options — prevent MIME sniffing" },
          ]
        },
      ]
    },
    {
      id: "w7d3",
      label: "Day 5",
      subtitle: "Data Security",
      startDay: 4,
      endDay: 4,
      tasks: [
        {
          id: "sec-8",
          text: "Password Security",
          depth: "deep",
          subtopics: [
            { id: "sec-8-1", text: "bcrypt — cost factor, automatic salting" },
            { id: "sec-8-2", text: "Argon2 — winner of Password Hashing Competition" },
            { id: "sec-8-3", text: "Rainbow table attack — why salt prevents it" },
            { id: "sec-8-4", text: "Timing attack — constant time comparison" },
            { id: "sec-8-5", text: "Password strength validation" },
          ]
        },
        {
          id: "sec-9",
          text: "Encryption",
          depth: "deep",
          subtopics: [
            { id: "sec-9-1", text: "Symmetric encryption — AES, same key encrypt/decrypt" },
            { id: "sec-9-2", text: "Asymmetric encryption — RSA, public/private key pair" },
            { id: "sec-9-3", text: "Encryption at rest — encrypt sensitive DB columns" },
            { id: "sec-9-4", text: "Encryption in transit — TLS 1.3, HTTPS" },
            { id: "sec-9-5", text: "Node crypto module — createCipheriv, createHash" },
            { id: "sec-9-6", text: "Hashing vs encryption — when to use which" },
          ]
        },
        {
          id: "sec-10",
          text: "Secrets Management",
          depth: "deep",
          subtopics: [
            { id: "sec-10-1", text: ".env file — never commit to git" },
            { id: "sec-10-2", text: ".gitignore .env pattern" },
            { id: "sec-10-3", text: "HashiCorp Vault — secret storage + rotation" },
            { id: "sec-10-4", text: "AWS Secrets Manager / Parameter Store" },
            { id: "sec-10-5", text: "Rotate secrets without downtime" },
          ]
        },
      ]
    },
    {
      id: "w7d4",
      label: "Day 6–7",
      subtitle: "Security in Practice",
      startDay: 5,
      endDay: 6,
      tasks: [
        {
          id: "sec-11",
          text: "Input Validation",
          depth: "deep",
          subtopics: [
            { id: "sec-11-1", text: "Zod — schema validation, TypeScript inference" },
            { id: "sec-11-2", text: "Validate request body, params, query" },
            { id: "sec-11-3", text: "Strip unknown fields — Zod .strict()" },
            { id: "sec-11-4", text: "Custom validators — refine()" },
            { id: "sec-11-5", text: "Validation error formatting — field-level messages" },
          ]
        },
        {
          id: "sec-12",
          text: "API Security Audit",
          depth: "deep",
          subtopics: [
            { id: "sec-12-1", text: "OWASP API Security Top 10 — read and understand" },
            { id: "sec-12-2", text: "Broken Object Level Authorization — BOLA/IDOR" },
            { id: "sec-12-3", text: "Broken Authentication" },
            { id: "sec-12-4", text: "Excessive Data Exposure" },
            { id: "sec-12-5", text: "Security audit your Week 4 blog project" },
            { id: "sec-12-6", text: "Add rate limiting + Zod validation to blog API" },
          ]
        },
      ]
    },
  ]
},

// ============================================================
{
  id: 8,
  title: "Polish + Mock Interviews + Job Prep",
  month: 2,
  days: [
    {
      id: "w8d1",
      label: "Day 1–2",
      subtitle: "Performance — Touch",
      startDay: 0,
      endDay: 1,
      tasks: [
        {
          id: "pf-1",
          text: "Node.js Profiling",
          depth: "touch",
          subtopics: [
            { id: "pf-1-1", text: "clinic.js — Doctor, Flame, Bubbleprof" },
            { id: "pf-1-2", text: "Flame graph — identify hot functions" },
            { id: "pf-1-3", text: "0x — flamegraph tool" },
            { id: "pf-1-4", text: "Node built-in profiler — --prof flag" },
          ]
        },
        {
          id: "pf-2",
          text: "Database Profiling",
          depth: "touch",
          subtopics: [
            { id: "pf-2-1", text: "PostgreSQL slow query log — log_min_duration_statement" },
            { id: "pf-2-2", text: "pg_stat_statements — top slow queries" },
            { id: "pf-2-3", text: "EXPLAIN ANALYZE on real queries" },
          ]
        },
        {
          id: "pf-3",
          text: "Memory Leak Detection",
          depth: "touch",
          subtopics: [
            { id: "pf-3-1", text: "Heap snapshot in Chrome DevTools for Node" },
            { id: "pf-3-2", text: "Common causes — closures holding refs, global arrays" },
            { id: "pf-3-3", text: "WeakRef + FinalizationRegistry — basics" },
          ]
        },
      ]
    },
    {
      id: "w8d2",
      label: "Day 3–4",
      subtitle: "Final Project",
      startDay: 2,
      endDay: 3,
      tasks: [
        {
          id: "proj-w8",
          text: "Build: E-commerce Backend API",
          depth: "master",
          subtopics: [
            { id: "proj-w8-1", text: "Auth — JWT + refresh token rotation" },
            { id: "proj-w8-2", text: "Products CRUD with pagination + search" },
            { id: "proj-w8-3", text: "Cart — Redis for session cart" },
            { id: "proj-w8-4", text: "Orders — PostgreSQL transactions for stock decrement" },
            { id: "proj-w8-5", text: "Payments — Stripe webhook integration" },
            { id: "proj-w8-6", text: "Email queue — BullMQ order confirmation" },
            { id: "proj-w8-7", text: "Zod validation on all endpoints" },
            { id: "proj-w8-8", text: "Helmet + rate limiting + CORS configured" },
            { id: "proj-w8-9", text: "Docker + docker-compose setup" },
            { id: "proj-w8-10", text: "Deploy to Railway or Render" },
          ]
        },
      ]
    },
    {
      id: "w8d3",
      label: "Day 5",
      subtitle: "Resume + GitHub",
      startDay: 4,
      endDay: 4,
      tasks: [
        {
          id: "job-1",
          text: "GitHub Portfolio",
          depth: "master",
          subtopics: [
            { id: "job-1-1", text: "README — what it does, tech stack, setup steps, API docs" },
            { id: "job-1-2", text: "Architecture diagram in README" },
            { id: "job-1-3", text: "Postman collection or Swagger docs" },
            { id: "job-1-4", text: "Environment variables — .env.example" },
          ]
        },
        {
          id: "job-2",
          text: "Resume",
          depth: "master",
          subtopics: [
            { id: "job-2-1", text: "Projects section — name, tech stack, 2-3 bullet points with impact" },
            { id: "job-2-2", text: "Skills section — Node.js PostgreSQL Redis MongoDB React TypeScript" },
            { id: "job-2-3", text: "Quantify impact — '50ms p99 latency', 'handles 1k req/s'" },
            { id: "job-2-4", text: "ATS-friendly format — no tables, no columns" },
          ]
        },
      ]
    },
    {
      id: "w8d4",
      label: "Day 6–7",
      subtitle: "Mock Interviews",
      startDay: 5,
      endDay: 6,
      tasks: [
        {
          id: "mi-1",
          text: "SQL Interview Practice",
          depth: "master",
          subtopics: [
            { id: "mi-1-1", text: "Employees earning more than manager — classic join" },
            { id: "mi-1-2", text: "Nth highest salary — window function" },
            { id: "mi-1-3", text: "Consecutive available seats — self join" },
            { id: "mi-1-4", text: "Department top 3 salaries — dense_rank" },
            { id: "mi-1-5", text: "Find duplicate emails — group by having" },
          ]
        },
        {
          id: "mi-2",
          text: "System Design Mock",
          depth: "deep",
          subtopics: [
            { id: "mi-2-1", text: "Design Pastebin — full written answer" },
            { id: "mi-2-2", text: "Design Rate Limiter service — full written answer" },
            { id: "mi-2-3", text: "Practice STAR format — talk through design in 45 min" },
          ]
        },
        {
          id: "mi-3",
          text: "Node.js Interview Q&A",
          depth: "master",
          subtopics: [
            { id: "mi-3-1", text: "What is the event loop? Explain phases" },
            { id: "mi-3-2", text: "Difference between process.nextTick and setImmediate" },
            { id: "mi-3-3", text: "How does clustering work in Node?" },
            { id: "mi-3-4", text: "What is backpressure in streams?" },
            { id: "mi-3-5", text: "How do you prevent memory leaks?" },
            { id: "mi-3-6", text: "Explain JWT access + refresh token flow" },
            { id: "mi-3-7", text: "What is the N+1 problem and how do you fix it?" },
            { id: "mi-3-8", text: "Difference between authentication and authorization" },
            { id: "mi-3-9", text: "How does connection pooling work?" },
            { id: "mi-3-10", text: "What is ACID and which problems does it solve?" },
          ]
        },
      ]
    },
  ]
},

]
