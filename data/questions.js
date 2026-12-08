/*
 * Content for the fake Stack Overflow pages.
 * Everything here is fictional: edit freely for the video.
 *
 * Question fields
 *   id        number used in the URL (question.html?id=...)
 *   title     question title
 *   closed    true adds " [closed]" to the title and a closed notice on the question page
 *   type      optional post-type badge shown before the tags ("advice")
 *   votes, answers, views   numbers shown in the stats column
 *   accepted  true when one of the answers is accepted (filled green box)
 *   bounty    optional bounty amount (blue +N badge)
 *   tags      list of tag names
 *   user      { name, rep, avatar }  avatar is any string; it seeds the generated identicon
 *   asked     relative time shown in the list ("7 mins ago")
 *   askedAbs  absolute time shown in tooltips / question page
 *   excerpt   one-paragraph summary for the list (trimmed to two lines)
 *   body      HTML of the question body (question page)
 *   comments  [{ text, user, time, score }]
 *   answerList [{ votes, accepted, user, time, body, comments }]
 */
window.SO_DATA = {
  totalQuestions: "24,134,865",

  /* Questions written on the Ask Question page are saved in the browser and
     shown at the top of the list as bountied questions, posted by this user.
     Open index.html?reset to clear them. */
  askBounty: 50,
  asker: { name: "Rowan Achterberg", rep: 1, avatar: "rowan" },

  /* Public services that download a page for Ask Question when the site is
     static (GitHub Pages) and server.py isn't available. Tried in order.
     {url} = the link, URL-encoded; {raw} = the link as-is.
     Note: the links you paste are sent to these services. */
  fetchProxies: [
    { url: "https://r.jina.ai/{raw}", headers: { "X-Return-Format": "html" } },
    { url: "https://api.allorigins.win/raw?url={url}" }
  ],

  /* Titles for questions posted from a link. Each new post uses the next title
     that hasn't been used yet (so takes are repeatable); after the last one it
     starts again from the top. The linked page's own title is not used. */
  askTitles: [
    "How do I parse nested text blocks without losing line breaks?",
    "Why does my string comparison fail on text with accented characters?",
    "Best way to split a long document into paragraphs in JavaScript?",
    "Regex to match sentences that end with multiple exclamation marks",
    "How can I detect the language of a text block in Python?",
    "Unicode normalization: why do two identical-looking strings not match?",
    "Why does innerText collapse my whitespace but textContent doesn't?",
    "How to count word frequency in a large text file efficiently?",
    "Text overflows its container when it has no spaces. How do I wrap it?",
    "How to stream a large text response to the browser incrementally?"
  ],

  questions: [
    {
      id: 79842311,
      title: "Is it acceptable to ask an AI to explain my compiler errors before posting here?",
      closed: true,
      type: "advice",
      votes: -2, answers: 0, views: 23,
      tags: ["artificial-intelligence"],
      user: { name: "Marlo Penhaligon", rep: 1, avatar: "marlo" },
      asked: "7 mins ago", askedAbs: "Dec 3, 2026 at 11:38",
      excerpt: "I wanted to ask here instead of somewhere else because I figured people would just tell me to paste everything into a chatbot. My professor said we are allowed to use AI tools for the course but I'm not sure where the line is when it comes to...",
      body: `<p>I wanted to ask here instead of somewhere else because I figured people would just tell me to paste everything into a chatbot.</p>
<p>My professor said we are allowed to use AI tools for the course, but I'm not sure where the line is when it comes to asking about compiler errors. Should I always try an assistant first, or is it fine to post a question here directly?</p>
<p>I don't want to get downvoted for asking something an AI could have answered.</p>`,
      comments: [
        { text: "This is off-topic here; questions about course policy are best directed at your instructor. See <a href=\"#\">What topics can I ask about here?</a>", user: "Theo Brandvold", time: "5 mins ago", score: 2 }
      ],
      answerList: []
    },
    {
      id: 79842298,
      title: "Learning path for low-latency systems programming (C++)",
      closed: true,
      votes: -2, answers: 0, views: 27,
      tags: ["c++", "performance", "low-latency"],
      user: { name: "Ishaan Rao Venkat", rep: 1, avatar: "ishaan" },
      asked: "23 mins ago", askedAbs: "Dec 3, 2026 at 11:22",
      excerpt: "I'm a second-year computer science student and I've been exploring different areas. I got really interested in low-latency and high-performance systems, especially the kind used in trading. Can anyone help me with a roadmap of what I should learn first...",
      body: `<p>I'm a second-year computer science student and I've been exploring different areas. I got really interested in low-latency and high-performance systems, especially the kind used in trading.</p>
<p>Can anyone help me with a roadmap of what I should learn first? So far I know basic C++ (classes, templates, STL containers) and some data structures.</p>`,
      comments: [
        { text: "Requests for learning roadmaps are off-topic because they tend to attract opinion-based answers.", user: "Kasimir Oduya", time: "20 mins ago", score: 1 }
      ],
      answerList: []
    },
    { ad: true },
    {
      id: 79842287,
      title: "Generate every vector of ints bounded element-wise by a master vector in Rust",
      votes: 0, answers: 1, views: 19,
      tags: ["rust", "iterator", "combinatorics"],
      user: { name: "fennwick", rep: 412, avatar: "fennwick" },
      asked: "26 mins ago", askedAbs: "Dec 3, 2026 at 11:19",
      excerpt: "Given a master: Vec<i32> (such that master.len() == n), I want to generate a Vec<Vec<i32>> which contains every possible length-n vector where the i-th element ranges from 0 up to master[i] inclusive. Is there an idiomatic iterator-based way to do this without...",
      body: `<p>Given a <code>master: Vec&lt;i32&gt;</code> (such that <code>master.len() == n</code>), I want to generate a <code>Vec&lt;Vec&lt;i32&gt;&gt;</code> which contains every possible length-<em>n</em> vector where the <em>i</em>-th element ranges from <code>0</code> up to <code>master[i]</code> inclusive.</p>
<p>For example, for <code>master = vec![1, 2]</code> I expect:</p>
<pre><code>[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]]</code></pre>
<p>My current attempt uses nested recursion and clones a lot:</p>
<pre><code>fn expand(master: &amp;[i32], prefix: Vec&lt;i32&gt;, out: &amp;mut Vec&lt;Vec&lt;i32&gt;&gt;) {
    if prefix.len() == master.len() {
        out.push(prefix);
        return;
    }
    for v in 0..=master[prefix.len()] {
        let mut next = prefix.clone();
        next.push(v);
        expand(master, next, out);
    }
}</code></pre>
<p>Is there an idiomatic iterator-based way to do this without the recursion and all of the cloning?</p>`,
      comments: [
        { text: "Look at <code>itertools::multi_cartesian_product</code>, it does exactly this.", user: "Oksana Thiel", time: "21 mins ago", score: 3 }
      ],
      answerList: [
        {
          votes: 2, accepted: false,
          user: { name: "Oksana Thiel", rep: 18734, avatar: "oksana" },
          time: "18 mins ago",
          body: `<p>With the <code>itertools</code> crate you can map each bound to a range and take the multi-cartesian product:</p>
<pre><code>use itertools::Itertools;

fn expand(master: &amp;[i32]) -&gt; Vec&lt;Vec&lt;i32&gt;&gt; {
    master
        .iter()
        .map(|&amp;m| 0..=m)
        .multi_cartesian_product()
        .collect()
}</code></pre>
<p>Note that for an empty <code>master</code> this yields an empty iterator rather than a single empty vector, so handle that case separately if it matters to you.</p>`
        }
      ]
    },
    {
      id: 79842270,
      title: "useEffect cleanup runs twice in development and closes my WebSocket immediately",
      votes: 1, answers: 2, accepted: true, views: 64,
      tags: ["reactjs", "websocket", "react-hooks"],
      user: { name: "Dalia Okonkwo-Reyes", rep: 2_211, avatar: "dalia" },
      asked: "41 mins ago", askedAbs: "Dec 3, 2026 at 11:04",
      excerpt: "I open a WebSocket inside useEffect and close it in the cleanup function. In development the connection is opened, closed and opened again, and the server logs show two clients. In production it works fine. What is the correct way to keep a single connection...",
      body: `<p>I open a WebSocket inside <code>useEffect</code> and close it in the cleanup function:</p>
<pre><code>useEffect(() =&gt; {
  const ws = new WebSocket(url);
  ws.onmessage = (e) =&gt; setMessages((m) =&gt; [...m, e.data]);
  return () =&gt; ws.close();
}, [url]);</code></pre>
<p>In development the connection is opened, closed and opened again, and the server logs show two clients. In production it works fine.</p>
<p>What is the correct way to keep a single connection?</p>`,
      comments: [],
      answerList: [
        {
          votes: 6, accepted: true,
          user: { name: "Bram Ellery", rep: 54_102, avatar: "bram" },
          time: "35 mins ago",
          body: `<p>That is <strong>Strict Mode</strong> doing its job: in development React mounts, unmounts and re-mounts every component once to surface effects that don't clean up properly. Your effect <em>does</em> clean up properly, so nothing is actually wrong.</p>
<p>The server sees two clients only briefly; the first socket is closed by your cleanup. If the brief extra connection is a problem, guard on <code>readyState</code> in the server or move the socket into a module-level store that outlives the component.</p>`
        },
        {
          votes: 1, accepted: false,
          user: { name: "Yuki Hartmann", rep: 903, avatar: "yuki" },
          time: "29 mins ago",
          body: `<p>You can also remove <code>&lt;React.StrictMode&gt;</code> from <code>main.jsx</code> while debugging, but I wouldn't ship that change: the double-invoke is there to catch real bugs.</p>`
        }
      ]
    },
    {
      id: 79842251,
      title: "PostgreSQL: index not used when filtering on lower(email) with a LIKE prefix",
      votes: 3, answers: 1, views: 88,
      tags: ["postgresql", "indexing", "query-optimization"],
      user: { name: "Henrik Saltvik", rep: 7_480, avatar: "henrik" },
      asked: "52 mins ago", askedAbs: "Dec 3, 2026 at 10:53",
      excerpt: "I created an expression index on lower(email) but EXPLAIN shows a sequential scan for WHERE lower(email) LIKE 'ann%'. The table has about 4 million rows. Equality lookups use the index fine. Do I need a different operator class for prefix matching...",
      body: `<p>I created an expression index:</p>
<pre><code>CREATE INDEX users_lower_email_idx ON users (lower(email));</code></pre>
<p>but <code>EXPLAIN</code> shows a sequential scan for:</p>
<pre><code>SELECT id FROM users WHERE lower(email) LIKE 'ann%';</code></pre>
<p>The table has about 4 million rows. Equality lookups (<code>= 'ann@example.com'</code>) use the index fine. Do I need a different operator class for prefix matching?</p>`,
      comments: [
        { text: "What is your database collation? <code>SHOW lc_collate;</code>", user: "Priya Natarajan", time: "48 mins ago", score: 0 }
      ],
      answerList: [
        {
          votes: 4, accepted: false,
          user: { name: "Priya Natarajan", rep: 31_660, avatar: "priya" },
          time: "44 mins ago",
          body: `<p>Yes. With a non-C collation a plain B-tree index can't serve <code>LIKE 'prefix%'</code>. Create it with the pattern operator class instead:</p>
<pre><code>CREATE INDEX users_lower_email_pattern_idx
    ON users (lower(email) text_pattern_ops);</code></pre>
<p>Keep the original index too if you also need ordering or range comparisons on that expression.</p>`
        }
      ]
    },
    {
      id: 79842239,
      title: "Kotlin coroutine Flow collects twice after configuration change",
      votes: 0, answers: 0, views: 12,
      tags: ["android", "kotlin", "kotlin-coroutines", "kotlin-flow"],
      user: { name: "Amara Lindqvist", rep: 156, avatar: "amara" },
      asked: "1 hour ago", askedAbs: "Dec 3, 2026 at 10:41",
      excerpt: "After rotating the device my StateFlow is collected by two coroutines and every event is handled twice. I'm collecting in onCreate with lifecycleScope.launch. I thought the old scope would be cancelled when the activity is destroyed...",
      body: `<p>After rotating the device my <code>StateFlow</code> is collected by two coroutines and every event is handled twice. I'm collecting in <code>onCreate</code>:</p>
<pre><code>lifecycleScope.launch {
    viewModel.events.collect { handle(it) }
}</code></pre>
<p>I thought the old scope would be cancelled when the activity is destroyed. What am I missing?</p>`,
      comments: [],
      answerList: []
    },
    {
      id: 79842225,
      title: "Why does pandas groupby().apply() drop my grouping column in 2.x?",
      votes: 2, answers: 1, views: 71,
      tags: ["python", "pandas", "dataframe"],
      user: { name: "Tomasz Wierzba", rep: 3_905, avatar: "tomasz" },
      asked: "1 hour ago", askedAbs: "Dec 3, 2026 at 10:30",
      excerpt: "Code that worked in pandas 1.5 now raises a KeyError because the grouping column is no longer present inside the applied function. There is also a DeprecationWarning about include_groups. What is the recommended way to write this now...",
      body: `<p>Code that worked in pandas 1.5 now raises a <code>KeyError</code> because the grouping column is no longer present inside the applied function:</p>
<pre><code>df.groupby("region").apply(lambda g: g["region"].iloc[0] + "-" + str(len(g)))</code></pre>
<p>There is also a <code>DeprecationWarning</code> about <code>include_groups</code>. What is the recommended way to write this now?</p>`,
      comments: [],
      answerList: [
        {
          votes: 3, accepted: false,
          user: { name: "Lena Moraes", rep: 88_214, avatar: "lena" },
          time: "58 mins ago",
          body: `<p>Inside <code>apply</code> the group key is available as <code>g.name</code>, so you don't need the column at all:</p>
<pre><code>df.groupby("region").apply(lambda g: f"{g.name}-{len(g)}", include_groups=False)</code></pre>`
        }
      ]
    },
    {
      id: 79842210,
      title: "Docker build cache invalidated on every run because of COPY . . ordering",
      votes: 5, answers: 2, accepted: true, views: 140,
      tags: ["docker", "dockerfile", "node.js"],
      user: { name: "Rafael Quintanilla", rep: 12_377, avatar: "rafael" },
      asked: "1 hour ago", askedAbs: "Dec 3, 2026 at 10:18",
      excerpt: "Every time I change a single source file, docker build reinstalls all npm dependencies, which takes about four minutes. I've read that layer order matters but I'm not sure which files need to be copied first in a monorepo with workspaces...",
      body: `<p>Every time I change a single source file, <code>docker build</code> reinstalls all npm dependencies, which takes about four minutes.</p>
<pre><code>FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build</code></pre>
<p>I've read that layer order matters, but I'm not sure which files need to be copied first in a monorepo with workspaces.</p>`,
      comments: [],
      answerList: [
        {
          votes: 9, accepted: true,
          user: { name: "Greta Vasquez", rep: 41_009, avatar: "greta" },
          time: "1 hour ago",
          body: `<p>Copy only the manifests first, install, and then copy the rest. For workspaces you need every <code>package.json</code>, not just the root one:</p>
<pre><code>COPY package.json package-lock.json ./
COPY packages/api/package.json packages/api/
COPY packages/web/package.json packages/web/
RUN npm ci
COPY . .
RUN npm run build</code></pre>
<p>Add a <code>.dockerignore</code> containing <code>node_modules</code> as well, otherwise the final <code>COPY</code> will still bust the cache.</p>`
        },
        {
          votes: 2, accepted: false,
          user: { name: "Odile Faure", rep: 2_560, avatar: "odile" },
          time: "1 hour ago",
          body: `<p>With BuildKit you can also keep the npm cache between builds with <code>RUN --mount=type=cache,target=/root/.npm npm ci</code>.</p>`
        }
      ]
    },
    {
      id: 79842196,
      title: "TypeScript infers string instead of literal union from an as const array inside a generic",
      votes: 1, answers: 0, views: 34,
      tags: ["typescript", "generics", "type-inference"],
      user: { name: "Noor Haddad", rep: 6_142, avatar: "noor" },
      asked: "2 hours ago", askedAbs: "Dec 3, 2026 at 09:55",
      excerpt: "I have a helper defineOptions(opts) that should return the union of the option values. When I pass an array literal with as const directly it works, but when the array comes from a variable the result widens to string. I tried adding const T to the generic...",
      body: `<p>I have a helper that should return the union of the option values:</p>
<pre><code>function defineOptions&lt;const T extends readonly string[]&gt;(opts: T): T[number] {
  return opts[0];
}

const a = defineOptions(["sm", "md", "lg"]); // "sm" | "md" | "lg"  ✔

const sizes = ["sm", "md", "lg"];
const b = defineOptions(sizes);              // string  ✘</code></pre>
<p>When I pass an array literal directly it works, but when the array comes from a variable the result widens to <code>string</code>. Is there any way to make the second case infer the literal union?</p>`,
      comments: [],
      answerList: []
    },
    {
      id: 79842183,
      title: "Git rebase --onto keeps replaying commits that were already merged",
      votes: 0, answers: 1, views: 29,
      tags: ["git", "git-rebase"],
      user: { name: "Chidi Amadi", rep: 845, avatar: "chidi" },
      asked: "2 hours ago", askedAbs: "Dec 3, 2026 at 09:47",
      excerpt: "My feature branch was created from another feature branch that has since been squash-merged into main. When I run git rebase --onto main old-base feature, git tries to replay commits that are already in main and I get conflicts on every single one...",
      body: `<p>My feature branch was created from another feature branch that has since been squash-merged into <code>main</code>. When I run</p>
<pre><code>git rebase --onto main old-base feature</code></pre>
<p>git tries to replay commits that are already in <code>main</code> and I get conflicts on every single one. How do I find the right <code>old-base</code>?</p>`,
      comments: [],
      answerList: [
        {
          votes: 1, accepted: false,
          user: { name: "Saoirse Kelleher", rep: 22_310, avatar: "saoirse" },
          time: "2 hours ago",
          body: `<p><code>old-base</code> has to be the <em>last commit of the parent branch</em> that your branch was built on, not the commit where the parent forked from main. Find it with <code>git log --oneline --graph feature</code> and pass that hash.</p>`
        }
      ]
    },
    {
      id: 79842170,
      title: "CSS grid: make the last row items stretch to fill remaining columns",
      votes: 4, answers: 3, accepted: true, views: 203,
      tags: ["css", "css-grid", "flexbox"],
      user: { name: "Mireille Dufresne", rep: 4_018, avatar: "mireille" },
      asked: "2 hours ago", askedAbs: "Dec 3, 2026 at 09:31",
      excerpt: "I'm using grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)) for a card layout. When the last row is incomplete, the cards keep their width and leave a gap. Is there a pure CSS way to make the last row stretch without knowing the item count...",
      body: `<p>I'm using <code>grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))</code> for a card layout. When the last row is incomplete, the cards keep their width and leave a gap on the right.</p>
<p>Is there a pure CSS way to make the last row stretch without knowing the item count?</p>`,
      comments: [],
      answerList: [
        {
          votes: 7, accepted: true,
          user: { name: "Jonah Abernathy", rep: 109_455, avatar: "jonah" },
          time: "2 hours ago",
          body: `<p>Grid can't do this because every item is placed into fixed tracks. Flexbox can:</p>
<pre><code>.cards { display: flex; flex-wrap: wrap; gap: 16px; }
.card  { flex: 1 1 220px; }</code></pre>
<p>Items on the last line grow to share the leftover space.</p>`
        }
      ]
    },
    {
      id: 79842158,
      title: "Spring Boot 3 @Transactional not rolling back on checked exception",
      votes: 2, answers: 1, views: 57,
      tags: ["java", "spring-boot", "transactions"],
      user: { name: "Vikram Sethuraman", rep: 1_320, avatar: "vikram" },
      asked: "3 hours ago", askedAbs: "Dec 3, 2026 at 08:59",
      excerpt: "My service method annotated with @Transactional throws an IOException after saving two entities, but both rows are still committed. I expected the whole method to roll back. Runtime exceptions do roll back correctly...",
      body: `<p>My service method annotated with <code>@Transactional</code> throws an <code>IOException</code> after saving two entities, but both rows are still committed. Runtime exceptions do roll back correctly.</p>`,
      comments: [],
      answerList: [
        {
          votes: 5, accepted: false,
          user: { name: "Ingrid Solberg", rep: 67_120, avatar: "ingrid" },
          time: "3 hours ago",
          body: `<p>By default Spring only rolls back on unchecked exceptions. Use <code>@Transactional(rollbackFor = Exception.class)</code> or wrap the checked exception.</p>`
        }
      ]
    },
    {
      id: 79842141,
      title: "SwiftUI List selection resets when the underlying array is re-sorted",
      votes: 0, answers: 0, views: 8,
      tags: ["swift", "swiftui"],
      user: { name: "Elodie Marchetti", rep: 63, avatar: "elodie" },
      asked: "3 hours ago", askedAbs: "Dec 3, 2026 at 08:40",
      excerpt: "I keep a @State selection of item IDs and sort the backing array when the user taps a column header. After sorting, the selection is cleared even though the IDs are stable. My model conforms to Identifiable with a UUID id...",
      body: `<p>I keep a <code>@State</code> selection of item IDs and sort the backing array when the user taps a column header. After sorting, the selection is cleared even though the IDs are stable. My model conforms to <code>Identifiable</code> with a <code>UUID</code> id.</p>`,
      comments: [],
      answerList: []
    },
    {
      id: 79842127,
      title: "How to stream a large CSV download from FastAPI without loading it into memory?",
      votes: 6, answers: 2, accepted: true, views: 311,
      tags: ["python", "fastapi", "csv", "streaming"],
      user: { name: "Aurelio Bianchi", rep: 9_870, avatar: "aurelio" },
      asked: "4 hours ago", askedAbs: "Dec 3, 2026 at 07:52",
      excerpt: "The export endpoint builds a list of rows from a database query and returns a Response with the full CSV string. For large exports the worker runs out of memory. I'd like to stream rows to the client as they come back from the database cursor...",
      body: `<p>The export endpoint builds a list of rows from a database query and returns a <code>Response</code> with the full CSV string. For large exports the worker runs out of memory.</p>
<p>I'd like to stream rows to the client as they come back from the database cursor.</p>`,
      comments: [],
      answerList: [
        {
          votes: 11, accepted: true,
          user: { name: "Lena Moraes", rep: 88_214, avatar: "lena" },
          time: "4 hours ago",
          body: `<p>Return a <code>StreamingResponse</code> fed by a generator:</p>
<pre><code>@app.get("/export")
def export():
    def rows():
        buf = io.StringIO()
        writer = csv.writer(buf)
        for row in db.stream("SELECT * FROM orders"):
            writer.writerow(row)
            yield buf.getvalue()
            buf.seek(0); buf.truncate(0)
    return StreamingResponse(rows(), media_type="text/csv")</code></pre>`
        }
      ]
    },
    {
      id: 79842109,
      title: "Go: data race reported on a map even though writes happen under a mutex",
      votes: 1, answers: 1, views: 45,
      tags: ["go", "concurrency", "race-condition"],
      user: { name: "Kwame Asante", rep: 2_774, avatar: "kwame" },
      asked: "4 hours ago", askedAbs: "Dec 3, 2026 at 07:20",
      excerpt: "go test -race reports a data race on my cache map. All writes go through a method that locks a sync.Mutex. The race detector points to a read in a different goroutine that ranges over the map to build a snapshot...",
      body: `<p><code>go test -race</code> reports a data race on my cache map. All writes go through a method that locks a <code>sync.Mutex</code>. The race detector points to a read in a different goroutine that ranges over the map to build a snapshot.</p>`,
      comments: [],
      answerList: [
        {
          votes: 3, accepted: false,
          user: { name: "Saoirse Kelleher", rep: 22_310, avatar: "saoirse" },
          time: "4 hours ago",
          body: `<p>Reads need the lock too. Ranging over a map while another goroutine writes is a race even if the writes are serialized. Use a <code>sync.RWMutex</code> and take <code>RLock</code> in the snapshot method.</p>`
        }
      ]
    },
    {
      id: 79842094,
      title: "Excel formula to return the last non-empty value in each row of a dynamic range",
      votes: 0, answers: 1, views: 22,
      tags: ["excel", "excel-formula", "dynamic-arrays"],
      user: { name: "Beatrix Holloway", rep: 211, avatar: "beatrix" },
      asked: "5 hours ago", askedAbs: "Dec 3, 2026 at 06:48",
      excerpt: "I have monthly readings in columns B to M, and some months are blank. I want column N to show the most recent reading for each row, and it should spill when new rows are added to the table...",
      body: `<p>I have monthly readings in columns B to M, and some months are blank. I want column N to show the most recent reading for each row, and it should spill when new rows are added to the table.</p>`,
      comments: [],
      answerList: [
        {
          votes: 1, accepted: false,
          user: { name: "Matteo Lindgren", rep: 15_404, avatar: "matteo" },
          time: "5 hours ago",
          body: `<p><code>=BYROW(B2:M100, LAMBDA(r, LOOKUP(2, 1/(r&lt;&gt;""), r)))</code></p>`
        }
      ]
    }
  ],

  /* Sponsored slot (third row in the list). Fictional sponsor. */
  ad: {
    sponsor: "Nimbusform",
    title: "Ship full-stack apps from one config file",
    text: "Deploy with the framework you already use, including React, Vue, Svelte, Next and more.",
    cta: "Start building"
  },

  /* Right-hand sidebar */
  sidebar: {
    promo: {
      title: "Try Stack Overflow for Agents",
      subtitle: "Verified knowledge for the agentic era",
      lead: "Paste this into your AI coding assistant:",
      code: "Help me connect my coding\nassistant to Stack Overflow\nfor Agents and walk me\nthrough setup.",
      supports: "Supports Claude Code, Cursor, Codex, Windsurf and more.",
      link: "Explore Stack Overflow for Agents"
    },
    blog: [
      "How can you trust your code when you didn’t write it?",
      "Ten years of build caches: what we learned the slow way"
    ],
    meta: [
      { icon: "meta", text: "We’ve made an update to our Privacy Policy to use “display name” terminology" },
      { icon: "meta", text: "Developer Story update: more sources and more control" },
      { icon: "so", text: "Policy: Generative AI (e.g., ChatGPT) is banned" },
      { icon: "so", text: "Seeking feedback on new community-authored content guidelines" }
    ],
    hot: [
      { site: "#5b9bd5", text: "Why does my sourdough starter smell like nail polish remover?" },
      { site: "#7e57c2", text: "Is there a name for a proof that only works because the base case is vacuous?" },
      { site: "#26a69a", text: "Replacing a two-prong outlet in an old house without a ground wire" },
      { site: "#ef6c00", text: "What does a ‘lambda’ mean in this regression output?" },
      { site: "#8d6e63", text: "How do I politely decline reviewing a paper outside my expertise?" },
      { site: "#5c6bc0", text: "Can a spell with a range of self target an invisible ally?" },
      { site: "#43a047", text: "Why do some trains have the driver’s cab on the left?" },
      { site: "#e53935", text: "Etymology of “deadline” in printing" },
      { site: "#00838f", text: "Shortest program that prints its own byte count" },
      { site: "#6d4c41", text: "Should I clear-coat a walnut desk that will get daily use?" }
    ]
  }
};
