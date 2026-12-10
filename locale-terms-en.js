(function () {
  window.IT_TERM_EN = {
    // === 1. fundamentals (6) ===
    "cpu-architecture": [
      "CPU Architecture",
      "The structural design and instruction set architecture (ISA) defining how a central processing unit fetches, decodes, executes instructions, and interacts with memory and peripherals.",
      "Modern CPUs combine an instruction set (such as x86-64 or ARM64) with microarchitectural techniques including pipelining, superscalar out-of-order execution, branch prediction, SIMD vector units, and multi-level caches to maximize instructions per clock cycle.",
      "Migrating cloud workloads from x86-64 instances to ARM64 processors like AWS Graviton can reduce compute cost and power consumption while maintaining high throughput for web servers and microservices."
    ],
    "cpu-cache": [
      "CPU Cache",
      "Small, ultra-fast SRAM memory located directly on or near CPU cores to store frequently accessed instructions and data, bridging the speed gap between the processor and main DRAM.",
      "Caches are organized into hierarchies (L1, L2, L3) and exploit temporal and spatial locality by loading contiguous 64-byte cache lines; when requested data is absent (a cache miss), the CPU stalls while fetching from a lower cache level or main memory.",
      "Iterating over a 2D array in row-major order in C or Java achieves much higher performance than column-major traversal because sequential memory accesses maximize L1/L2 cache hit rates."
    ],
    "virtual-memory": [
      "Virtual Memory",
      "An operating system memory management abstraction that gives each process its own isolated, contiguous virtual address space independent of physical RAM layout.",
      "The CPU's Memory Management Unit (MMU) translates virtual addresses to physical frames using OS-maintained page tables accelerated by a Translation Lookaside Buffer (TLB); unmapped pages trigger page faults that load data from disk or swap space.",
      "Multiple applications on a Linux server can each reference virtual address 0x00400000 without overwriting one another, and processes can allocate more combined memory than installed physical RAM."
    ],
    "os-kernel": [
      "OS Kernel",
      "The privileged core component of an operating system that directly manages hardware resources—CPU scheduling, memory, storage, networking, and device I/O—on behalf of user applications.",
      "Running in ring 0 (kernel mode), the kernel enforces process isolation, handles hardware interrupts, and exposes controlled system calls so user-space programs cannot directly corrupt memory or devices.",
      "When a Node.js server opens a TCP socket or reads a file, the Linux kernel handles TCP packet buffering, filesystem permissions, and disk DMA behind the scenes."
    ],
    "process": [
      "Process",
      "An independent instance of a running program allocated its own virtual address space, file descriptors, security context, and at least one execution thread by the operating system.",
      "The OS tracks each process via a Process Control Block (PCB) and preemptively switches CPU cores among runnable processes; inter-process communication (IPC) requires pipes, sockets, or shared memory because address spaces are isolated.",
      "Modern web browsers run each tab and GPU compositor in separate OS processes so a crash or memory corruption in one tab does not bring down the entire browser."
    ],
    "thread": [
      "Thread",
      "The smallest unit of CPU scheduling within a process, executing its own instruction stream and stack while sharing the parent process's heap memory and open file descriptors.",
      "Because sibling threads share address space, creating and switching between threads is lighter than spawning processes, but concurrent writes to shared state require synchronization primitives such as mutexes, locks, or atomic operations to prevent race conditions.",
      "A Java web server like Tomcat uses a pool of worker threads to handle thousands of simultaneous HTTP requests concurrently while sharing in-memory caches and database connection pools."
    ],

    // === 2. programming (7) ===
    "closure": [
      "Closure",
      "A function bundled together with references to its surrounding lexical environment, allowing it to access outer variables even after the outer function has finished executing.",
      "When an inner function captures variables from an enclosing scope, the runtime retains those bindings on the heap rather than discarding them when the outer stack frame pops.",
      "In JavaScript, factory functions use closures to create private counter state or pre-configured event handlers without exposing internal variables to the global scope."
    ],
    "recursion": [
      "Recursion",
      "A problem-solving and programming technique in which a function calls itself on progressively smaller subproblems until reaching a terminating base case.",
      "Each recursive invocation pushes a new stack frame containing local variables and return addresses onto the call stack, then unwinds and combines partial results once the base case returns.",
      "Traversing nested directory trees, parsing JSON/AST structures, and implementing divide-and-conquer algorithms like Quicksort and Mergesort are classic uses of recursion."
    ],
    "garbage-collection": [
      "Garbage Collection",
      "Automated memory management in which a runtime periodically identifies and reclaims heap objects that are no longer reachable by the executing program.",
      "Collectors trace object reference graphs from roots (stack frames, global variables) using algorithms like mark-and-sweep, generational copying, or concurrent compaction (e.g., G1GC, ZGC) to balance throughput and pause times.",
      "In Java, Go, Python, and JavaScript, garbage collection prevents dangling pointers and double-free bugs, though engineers still tune allocation rates to avoid stop-the-world latency spikes."
    ],
    "hash-table": [
      "Hash Table",
      "A key-value data structure that maps keys to array bucket indices via a hash function, providing average O(1) time complexity for insertions, lookups, and deletions.",
      "A hash function converts a key into an integer index modulo the bucket array capacity; collisions (different keys mapping to the same bucket) are resolved via separate chaining or open addressing, with automatic rehashing as load factor grows.",
      "Python's dict, Java's HashMap, and JavaScript's Map all rely on hash tables for fast session lookup, frequency counting, and in-memory caching."
    ],
    "binary-search": [
      "Binary Search",
      "An efficient search algorithm that finds a target value in a sorted collection by repeatedly halving the search interval in O(log n) time.",
      "At each step, binary search compares the target against the middle element; if unequal, it discards the half where the target cannot reside and narrows left/right bounds until found or empty.",
      "Searching a sorted array of 1,000,000 entries takes at most 20 comparisons, and developers also apply binary search over monotonic answer spaces or Git commit history via git bisect."
    ],
    "compiler": [
      "Compiler",
      "A program that translates source code written in a high-level language into lower-level target code such as native machine code or portable bytecode ahead of execution.",
      "A compilation pipeline performs lexical analysis, syntax parsing into an Abstract Syntax Tree (AST), semantic and type checking, intermediate representation (IR) optimization, and target code generation.",
      "GCC, Clang (LLVM), and rustc compile C/C++ and Rust programs into optimized native binaries, while javac compiles Java source files into JVM bytecode."
    ],
    "jvm": [
      "JVM (Java Virtual Machine)",
      "A platform-independent runtime engine that executes compiled Java bytecode and manages memory, security verification, threading, and just-in-time optimization.",
      "The JVM loads .class files through classloaders, verifies bytecode safety, begins execution via an interpreter, and uses a JIT compiler (HotSpot C1/C2) to compile hot paths into native machine instructions while managing the heap with generational GC.",
      "The same Spring Boot JAR compiled once on macOS runs unchanged on Linux containers in production across x86-64 and ARM64 servers via the JVM."
    ],

    // === 3. web (6) ===
    "dom": [
      "DOM (Document Object Model)",
      "A language-neutral, tree-structured programming interface representing an HTML or XML document so scripts can inspect, traverse, and dynamically modify page structure, styles, and content.",
      "As the browser parses HTML, it builds a live tree of Element, Text, and Document nodes; JavaScript mutations via DOM APIs trigger style recalculation, layout, and repaint in the rendering engine.",
      "Calling document.querySelector('#status').textContent = 'Saved' updates the DOM tree and immediately reflects the new text on screen without reloading the page."
    ],
    "virtual-dom": [
      "Virtual DOM",
      "An in-memory lightweight JavaScript representation of the UI tree used by declarative frameworks to compute minimal updates before mutating the real browser DOM.",
      "When application state changes, the framework renders a new virtual tree, diffs it against the previous snapshot (reconciliation), and batches only the minimal necessary real DOM operations.",
      "In React and Vue, developers declare UI as a function of state while the Virtual DOM efficiently updates only a changed table cell instead of rebuilding the entire table."
    ],
    "cors": [
      "CORS (Cross-Origin Resource Sharing)",
      "An HTTP-header-based browser security mechanism that allows a server to explicitly specify which external origins are permitted to read its responses across origin boundaries.",
      "Relaxing the Same-Origin Policy safely, browsers attach an Origin header and send an OPTIONS preflight request for non-simple requests (e.g., JSON POST with Authorization); the browser exposes the response to JavaScript only if Access-Control-Allow-Origin matches.",
      "A React SPA hosted at https://app.example.com calls https://api.example.com by configuring the backend API to return Access-Control-Allow-Origin: https://app.example.com."
    ],
    "service-worker": [
      "Service Worker",
      "An event-driven JavaScript worker that runs in the background separately from web pages, acting as a programmable network proxy for offline caching, background sync, and push notifications.",
      "Registered over HTTPS, a Service Worker intercepts fetch events via Cache Storage APIs to implement strategies such as Cache-First or Stale-While-Revalidate even when the device loses connectivity.",
      "Offline-capable Progressive Web Apps (PWAs) use a Service Worker to serve the application shell instantaneously and queue user edits until the network returns."
    ],
    "ssr": [
      "SSR (Server-Side Rendering)",
      "A web rendering technique where the server generates complete HTML for each request and sends it to the browser for fast initial display and search engine indexing.",
      "On an incoming URL request, the server fetches required data, executes UI components to produce HTML, returns the markup immediately for First Contentful Paint, and then hydrates interactivity once client JavaScript loads.",
      "E-commerce product pages built with Next.js or Nuxt use SSR so search engines index live prices and users see content right away without waiting for large JS bundles."
    ],
    "js-event-loop": [
      "JavaScript Event Loop",
      "The concurrency model that allows single-threaded JavaScript runtimes to execute non-blocking I/O, timers, and UI events smoothly without blocking the main call stack.",
      "Once the synchronous call stack empties, the event loop drains the entire microtask queue (Promise callbacks, queueMicrotask) before pulling the next task from the macrotask queue (setTimeout, DOM events, I/O callbacks) and rendering frames.",
      "Understanding that Promise.resolve().then(...) executes before setTimeout(..., 0) helps engineers avoid subtle ordering bugs and keep browser frame rates responsive."
    ],

    // === 4. backend (7) ===
    "rest-api": [
      "REST API",
      "An architectural style for designing networked APIs around stateless HTTP communication, resource-oriented URLs, and standard HTTP methods (GET, POST, PUT, PATCH, DELETE).",
      "Clients manipulate representations (typically JSON) of uniquely identified resources; every request carries all authentication and context needed so servers remain stateless and horizontally scalable, leveraging HTTP status codes and caching headers.",
      "A payment backend exposes POST /v1/charges to create a charge, GET /v1/charges/{id} to retrieve its status, and returns 201 Created or 404 Not Found with structured JSON bodies."
    ],
    "graphql": [
      "GraphQL",
      "A strongly typed query language and runtime for APIs that enables clients to request the exact fields and nested relationships they need in a single request.",
      "Instead of multiple fixed REST endpoints, a GraphQL server exposes a typed schema of queries, mutations, and subscriptions; resolver functions fetch data from underlying databases or microservices to match the client's selection set.",
      "A mobile app fetches a user's profile, recent orders, and notification count in one GraphQL query, avoiding both over-fetching unused fields and N+1 network round trips."
    ],
    "grpc": [
      "gRPC",
      "A high-performance, open-source Remote Procedure Call (RPC) framework developed by Google that uses HTTP/2 for transport and Protocol Buffers for compact binary serialization.",
      "Service contracts and message types are defined in .proto files, from which strongly typed client stubs and server skeletons are generated across languages; HTTP/2 enables multiplexed unary, server-streaming, client-streaming, and bidirectional streaming calls.",
      "Internal microservice-to-microservice calls in Kubernetes clusters frequently use gRPC to cut serialization CPU overhead and network latency compared to JSON over HTTP/1.1."
    ],
    "websocket": [
      "WebSocket",
      "A communication protocol providing persistent, full-duplex, low-latency bidirectional messaging between a client and server over a single TCP connection.",
      "A connection starts as an HTTP Upgrade handshake (101 Switching Protocols) and then switches to lightweight binary or text framing where either side can push messages at any time without HTTP polling overhead.",
      "Real-time chat applications, live stock tickers, multiplayer browser games, and collaborative editors rely on WebSockets for instant state synchronization."
    ],
    "api-gateway": [
      "API Gateway",
      "A centralized reverse-proxy entry point positioned in front of backend APIs and microservices to manage routing, authentication, rate limiting, logging, and protocol translation.",
      "Clients communicate with a single unified endpoint while the gateway verifies JWT/API keys, enforces throttling quotas, aggregates responses, and routes traffic to healthy internal service instances.",
      "Amazon API Gateway, Kong, and Envoy Gateway shield internal microservices from public traffic while applying consistent TLS termination, CORS rules, and observability headers."
    ],
    "jwt": [
      "JWT (JSON Web Token)",
      "A compact, URL-safe, self-contained token format (RFC 7519) for securely transmitting verified claims between parties as a digitally signed JSON object.",
      "A JWT consists of Base64URL-encoded Header, Payload (claims such as sub, exp, roles), and cryptographic Signature (HMAC or RSA/ECDSA), allowing resource servers to validate authenticity statelessly without querying a central session store.",
      "After login, an identity server issues a short-lived JWT access token sent in the Authorization: Bearer header so distributed microservices can verify user identity independently."
    ],
    "oauth-2": [
      "OAuth 2.0",
      "An industry-standard authorization framework (RFC 6749) enabling third-party applications to obtain limited, delegated access to user resources without ever handling the user's password.",
      "In the recommended Authorization Code flow with PKCE, the user authenticates directly with the Authorization Server, which returns a short-lived code exchanged server-side for scoped access tokens used against the Resource Server.",
      "A CI tool requests OAuth 2.0 access to a developer's GitHub repositories with read-only repo scope, allowing the user to revoke access at any time from GitHub settings."
    ],

    // === 5. database (6) ===
    "relational-model": [
      "Relational Model",
      "A database paradigm proposed by E. F. Codd that organizes data into normalized two-dimensional tables (relations) linked by primary and foreign keys and queried declaratively with SQL.",
      "Strict schemas, integrity constraints (NOT NULL, UNIQUE, FOREIGN KEY), and relational algebra operations (selection, projection, join) guarantee consistent structured data management across complex transactions.",
      "Core banking ledgers, order management systems, and ERP backends store customers, orders, and line items in relational databases like PostgreSQL, MySQL, or Oracle."
    ],
    "b-tree-index": [
      "B-Tree Index",
      "The default self-balancing multi-way search tree index structure used in relational databases to accelerate equality lookups, range queries, and sorted ordering.",
      "Keys are stored in sorted order across internal branch nodes and doubly linked leaf pages; because tree height stays shallow (typically 3–4 levels for millions of rows), lookups take O(log n) disk/page reads and range scans walk adjacent leaves sequentially.",
      "Adding a B-Tree index on orders(customer_id, created_at) transforms a slow full table scan into a sub-millisecond index range scan for a customer's recent order history."
    ],
    "acid-properties": [
      "ACID Properties",
      "The four foundational guarantees of reliable database transactions: Atomicity (all-or-nothing), Consistency (valid state transitions), Isolation (concurrent execution safety), and Durability (committed data survives crashes).",
      "RDBMS engines enforce ACID using write-ahead logging (WAL), rollback/undo logs, constraint validation, and concurrency control mechanisms such as MVCC or two-phase locking.",
      "In a bank transfer debiting Account A and crediting Account B, ACID ensures that a power failure mid-transaction never leaves money deducted from A without being credited to B."
    ],
    "optimistic-locking": [
      "Optimistic Locking",
      "A concurrency control strategy that assumes write conflicts are rare, allowing transactions to read without holding locks and verifying at commit time that the row was not modified by another transaction.",
      "Tables include a version number or timestamp column; an UPDATE includes WHERE id = ? AND version = old_version, and if zero rows are affected, the application detects the conflict and retries or alerts the user.",
      "E-commerce inventory updates and CMS document editors use optimistic locking to avoid long-held database locks across multi-step user form edits."
    ],
    "wal": [
      "WAL (Write-Ahead Logging)",
      "A database durability and crash-recovery technique requiring every modification to be sequentially recorded in a persistent log file before the corresponding data pages are flushed to disk.",
      "Sequential log appends are far faster than random data-page writes; after an unexpected crash, the database replays committed WAL entries (redo) and undoes uncommitted changes to restore a consistent state.",
      "PostgreSQL and SQLite (in WAL mode) rely on Write-Ahead Logging for high write throughput, crash recovery, streaming replication, and point-in-time recovery."
    ],
    "pitr": [
      "PITR (Point-in-Time Recovery)",
      "A database recovery capability that restores a database to any precise timestamp or transaction ID—not just the time of the last full backup.",
      "By combining a periodic physical base backup with continuously archived WAL/transaction logs, operators restore the base snapshot and replay logs up to the exact second before accidental data deletion or corruption.",
      "If a migration script accidentally runs DELETE FROM users without a WHERE clause at 14:32:10, PITR restores the production database to 14:32:09 with minimal data loss."
    ],

    // === 6. network (7) ===
    "osi-7-layer-model": [
      "OSI 7-Layer Model",
      "A conceptual reference framework standardized by ISO that divides network communication into seven modular layers from Physical (L1) through Application (L7).",
      "During transmission, data travels down the stack as each layer encapsulates it with its own protocol header (segments at L4, packets at L3, frames at L2, bits at L1), and the receiver decapsulates it layer by layer in reverse.",
      "Network engineers diagnose outages systematically by checking L1 cable link, L2 VLAN/ARP, L3 routing/IP, L4 TCP ports, and L7 HTTP/DNS responses."
    ],
    "tcp-3-way-handshake": [
      "TCP 3-Way Handshake",
      "The three-message negotiation sequence (SYN, SYN-ACK, ACK) used to establish a reliable, synchronized TCP connection between a client and server before transmitting application data.",
      "The client sends a SYN packet with an initial sequence number, the server replies with SYN-ACK acknowledging it and proposing its own sequence number, and the client confirms with ACK, transitioning both endpoints to ESTABLISHED.",
      "Every new HTTPS connection over HTTP/1.1 or HTTP/2 begins with a TCP 3-way handshake, adding one full network round-trip time (1-RTT) before the TLS handshake starts."
    ],
    "dns": [
      "DNS (Domain Name System)",
      "The hierarchical, distributed naming system of the Internet that translates human-readable domain names (such as example.com) into IP addresses and service records.",
      "When a client queries a recursive resolver and the answer is not cached, the resolver iteratively queries Root, TLD (.com), and Authoritative DNS servers, caching the returned record according to its TTL.",
      "Typing https://docs.github.com in a browser triggers a DNS lookup for A/AAAA records to discover the nearest server IP address before initiating a TCP connection."
    ],
    "dhcp": [
      "DHCP (Dynamic Host Configuration Protocol)",
      "A network management protocol that automatically assigns IP addresses, subnet masks, default gateways, and DNS server settings to devices joining a network.",
      "Clients obtain a timed IP lease through the four-step DORA exchange (Discover, Offer, Request, Acknowledge) over UDP ports 67/68, renewing leases automatically before expiration.",
      "Connecting a laptop or smartphone to corporate Wi-Fi instantly configures valid IP networking via DHCP without administrators manually assigning static IP addresses."
    ],
    "nat": [
      "NAT (Network Address Translation)",
      "A router or firewall technique that rewrites source or destination IP addresses in packet headers to connect private internal networks (RFC 1918) to the public Internet.",
      "The NAT device maintains a state translation table mapping private addresses (and port numbers in NAPT/PAT) to public IP addresses so returning traffic is translated back to the originating internal host.",
      "Home routers and cloud AWS NAT Gateways let hundreds of private-subnet hosts access external websites using a single public IPv4 address while blocking unsolicited inbound connections."
    ],
    "https": [
      "HTTPS (HTTP over TLS)",
      "The secure version of HTTP that encrypts communication between client and server using Transport Layer Security (TLS) to guarantee confidentiality, integrity, and server authenticity.",
      "After TCP connects, the client verifies the server's X.509 digital certificate against trusted Certificate Authorities and negotiates symmetric session keys via TLS handshake before exchanging encrypted HTTP traffic.",
      "Modern browsers mark plain HTTP pages as 'Not Secure', and HTTPS is mandatory for login forms, payments, HTTP/2, Service Workers, and WebAuthn passkeys."
    ],
    "vpn": [
      "VPN (Virtual Private Network)",
      "A technology that creates an encrypted virtual tunnel over an untrusted public network such as the Internet to securely connect remote users or branch offices to a private network.",
      "VPN protocols such as IPsec, WireGuard, or TLS VPN encapsulate and encrypt original IP packets between authenticated endpoints, protecting payloads from eavesdropping and tampering in transit.",
      "Remote engineers connect via WireGuard or AWS Client VPN to access internal staging databases and corporate dashboards without exposing them to the public Internet."
    ],

    // === 7. security (7) ===
    "cia-triad": [
      "CIA Triad",
      "The foundational model of information security comprising three core objectives: Confidentiality (preventing unauthorized disclosure), Integrity (preventing unauthorized alteration), and Availability (ensuring timely reliable access).",
      "Security architectures balance all three properties using controls such as encryption and RBAC (Confidentiality), hashes and digital signatures (Integrity), and redundancy, backups, and DDoS mitigation (Availability).",
      "Healthcare systems encrypt patient records at rest (C), sign audit logs to detect tampering (I), and deploy multi-AZ failover clusters so doctors can view charts 24/7 (A)."
    ],
    "tls-handshake": [
      "TLS Handshake",
      "The cryptographic negotiation phase that authenticates the server (and optionally the client), agrees on cipher suites, and establishes shared ephemeral session keys for encrypted TLS communication.",
      "In TLS 1.3, the client sends ClientHello with ephemeral ECDHE key shares, the server responds in a single round trip (1-RTT) with its certificate, signature, and Finished message, guaranteeing Perfect Forward Secrecy (PFS).",
      "Every time a user opens an HTTPS website or calls a REST API, the TLS 1.3 handshake completes in milliseconds before any sensitive cookies or JSON payloads are sent."
    ],
    "pki": [
      "PKI (Public Key Infrastructure)",
      "The ecosystem of policies, Certificate Authorities (CAs), digital certificates, and revocation mechanisms that binds public keys to verified identities at Internet scale.",
      "Entities submit a Certificate Signing Request (CSR) to a CA, which verifies ownership and signs an X.509 certificate; clients validate the trust chain up to pre-installed root CAs and check revocation via OCSP or CRL.",
      "HTTPS websites, code-signing pipelines, and mutual TLS (mTLS) service meshes all depend on PKI to prevent impersonation attacks."
    ],
    "fido2-passkey": [
      "FIDO2 / Passkey",
      "A modern passwordless authentication standard combining WebAuthn and CTAP that uses asymmetric cryptography bound to a user's device and origin to eliminate phishing and credential stuffing.",
      "During login, the server sends a random challenge; the user unlocks a device-bound private key via biometrics or PIN, signing the challenge along with the exact website origin so fake phishing domains cannot reuse credentials.",
      "Signing into GitHub, Google, or Apple accounts with Touch ID, Face ID, or a YubiKey replaces passwords and SMS OTPs with phishing-resistant passkeys."
    ],
    "zero-trust-architecture": [
      "Zero Trust Architecture",
      "A security architecture model based on the principle 'never trust, always verify,' eliminating implicit trust granted by network perimeter location.",
      "Every access request—internal or external—is continuously authenticated, authorized with least privilege, and evaluated against user identity, device posture, and contextual risk before granting micro-segmented access.",
      "Instead of trusting any laptop connected to the office LAN or VPN, Zero Trust gateways verify Entra ID/Okta SSO, device encryption compliance, and per-app policies on every request."
    ],
    "sql-injection": [
      "SQL Injection",
      "A critical web vulnerability in which untrusted user input is concatenated directly into a SQL statement, allowing attackers to alter query logic, read sensitive data, or modify records.",
      "Because SQL interpreters cannot distinguish developer-written syntax from interpolated user strings, payloads like ' OR '1'='1 -- hijack WHERE clauses; defense requires parameterized queries (prepared statements) that strictly separate code from data.",
      "Replacing string-concatenated queries with parameterized bindings such as cursor.execute('SELECT * FROM users WHERE email = %s', (email,)) completely neutralizes SQL injection."
    ],
    "xss": [
      "XSS (Cross-Site Scripting)",
      "A web security vulnerability that allows attackers to inject malicious JavaScript into pages viewed by other users, executing within the victim's browser origin.",
      "XSS occurs in Stored, Reflected, and DOM-based forms whenever untrusted input is rendered into HTML without context-aware output encoding; defense combines strict HTML escaping, HttpOnly cookies, and Content Security Policy (CSP).",
      "Rendering user comments via textContent (or React's automatic JSX escaping) instead of raw innerHTML prevents attackers from injecting <script> tags to hijack sessions."
    ],

    // === 8. cloud (6) ===
    "cloud-computing": [
      "Cloud Computing",
      "The on-demand delivery of configurable computing resources—servers, storage, databases, networking, and AI services—over the Internet with elastic scaling and pay-as-you-go pricing.",
      "Providers operate massive multi-region data centers virtualized across service models (IaaS, PaaS, SaaS, FaaS), allowing teams to provision infrastructure via APIs in seconds rather than procuring physical hardware.",
      "A startup launches its product on AWS, Azure, or Google Cloud with minimal upfront cost and automatically scales globally during viral traffic spikes."
    ],
    "faas-serverless": [
      "FaaS / Serverless",
      "A cloud execution model where developers deploy individual event-driven functions without provisioning or managing underlying servers, paying strictly for execution duration and invocations.",
      "When triggered by an HTTP request, queue message, or storage upload, the cloud platform dynamically allocates an isolated microVM or container, executes the handler, and scales automatically down to zero when idle.",
      "Using AWS Lambda or Cloud Run Functions to generate image thumbnails whenever a user uploads a photo to Amazon S3 eliminates idle server maintenance."
    ],
    "cdn": [
      "CDN (Content Delivery Network)",
      "A globally distributed network of edge cache servers (PoPs) that serves static assets, media, and API responses from locations physically close to end users.",
      "When a user requests content, DNS/Anycast routes the request to the nearest edge node; cache hits return immediately with low latency, while cache misses fetch from the origin server and cache the result.",
      "Delivering JavaScript bundles, images, and HLS video streams through CloudFront or Cloudflare cuts page load times worldwide and shields origin servers from traffic spikes and DDoS attacks."
    ],
    "auto-scaling": [
      "Auto Scaling",
      "A cloud capability that automatically adjusts compute capacity—adding instances during demand surges (scale-out) and removing them during lulls (scale-in)—based on real-time metrics or schedules.",
      "Scaling policies monitor indicators like CPU utilization, request count per target, or queue depth, launch healthy instances behind a load balancer, and gracefully drain connections when terminating excess capacity.",
      "An online ticketing platform scales from 4 to 80 application instances automatically during a concert launch and shrinks back overnight to control cloud spend."
    ],
    "vpc-vnet": [
      "VPC / VNet",
      "A logically isolated virtual private network provisioned within a public cloud where organizations define custom IP CIDR blocks, subnets, route tables, and security controls.",
      "Workloads are segmented into public subnets (internet-facing load balancers) and private subnets (application servers and databases) governed by stateful security groups, NACLs, and private endpoints.",
      "Deploying web load balancers in public subnets while isolating PostgreSQL RDS instances inside private VPC subnets prevents direct database exposure to the Internet."
    ],
    "shared-responsibility-model": [
      "Shared Responsibility Model",
      "A cloud security framework defining the clear division of operational and security duties between the cloud provider ('security of the cloud') and the customer ('security in the cloud').",
      "Cloud providers secure physical facilities, hardware, and virtualization layers, while customers remain responsible for IAM access control, data encryption, OS patching (in IaaS), and application security—shifting upward as services move from IaaS to PaaS and SaaS.",
      "Even when using managed Amazon S3, the cloud provider ensures storage durability while the customer is responsible for preventing misconfigured public bucket policies."
    ],
    "azure-entra-id": [
      "Microsoft Entra ID (formerly Azure AD)",
      "Microsoft's cloud-based identity and access management service providing single sign-on, multifactor authentication, Conditional Access, and governance across Azure, Microsoft 365, and third-party SaaS.",
      "Synchronizing with on-premises Active Directory or operating cloud-native, Entra ID evaluates user, device compliance, location, and risk signals to enforce Zero Trust access via SAML, OIDC, and OAuth 2.0.",
      "An enterprise consolidates SSO in Microsoft Entra ID and requires managed compliant devices plus phishing-resistant MFA before granting access to production Azure portals."
    ],
    "azure-managed-identity": [
      "Managed Identities for Azure Resources",
      "An automatically managed Microsoft Entra identity assigned to an Azure resource so applications authenticate to Key Vault, Storage, SQL, and Foundry without storing credentials in code.",
      "System-assigned identities share the lifecycle of a single resource, while user-assigned identities exist independently for sharing across multiple workloads; Azure automatically rotates underlying tokens.",
      "An Azure Container App uses a managed identity with least-privilege RBAC to pull images from ACR and fetch secrets from Key Vault with zero hardcoded keys."
    ],
    "azure-private-link": [
      "Azure Private Link",
      "Private connectivity that maps Azure PaaS services or custom internal services to a private IP address inside your Virtual Network over the Microsoft backbone network.",
      "Combined with Private DNS Zones, Private Endpoints eliminate public internet exposure, allow secure on-premises access over ExpressRoute or VPN, and prevent data exfiltration to unauthorized resources.",
      "A regulated workload disables public network access on Azure SQL Database and connects exclusively through a Private Endpoint inside its application VNet."
    ],
    "microsoft-entra-pim": [
      "Microsoft Entra Privileged Identity Management (PIM)",
      "A Zero Trust identity governance service that replaces standing privileged access with time-bound, approval-gated Just-In-Time (JIT) role activation.",
      "Administrators are assigned eligible rather than permanent active roles and must complete MFA, provide justification, and pass optional approver review before temporary elevation.",
      "A cloud team removes standing Owner assignments on production subscriptions and requires PIM activation with ticket justification and peer approval for 2-hour incident windows."
    ],
    "microsoft-defender-for-cloud": [
      "Microsoft Defender for Cloud",
      "A unified Cloud-Native Application Protection Platform (CNAPP) delivering Cloud Security Posture Management (CSPM) and Cloud Workload Protection (CWP) across Azure, AWS, GCP, and hybrid servers.",
      "It evaluates environments against the Microsoft Cloud Security Benchmark via Secure Score, prioritizes risk using Attack Path Analysis, and detects runtime threats across VMs, containers, storage, SQL, and AI services.",
      "Security engineers use Defender CSPM attack paths to remediate an internet-exposed VM with an overprivileged managed identity before attackers can pivot to Key Vault."
    ],
    "microsoft-foundry": [
      "Microsoft Foundry",
      "Microsoft's unified AI development platform for selecting models, building RAG applications and AI agents, enforcing Content Safety guardrails, running automated evaluations, and tracing production workloads.",
      "Organizing deployments, data connections, Agent Service tools, Prompt Shields, and OpenTelemetry traces per project enables teams to ship and monitor generative AI apps consistently.",
      "An engineering team builds a grounded support agent in Microsoft Foundry, evaluates Groundedness and Relevance in CI, and monitors token latency via Application Insights."
    ],

    // === 9. devops (7) ===
    "devops": [
      "DevOps",
      "A cultural philosophy and set of engineering practices unifying software development (Dev) and IT operations (Ops) to shorten delivery cycles while improving system reliability and quality.",
      "DevOps emphasizes automated CI/CD pipelines, Infrastructure as Code, comprehensive observability, blameless postmortems, and cross-functional ownership tracked via DORA metrics.",
      "Instead of manual quarterly releases handed over to an ops team, a DevOps team ships small, tested changes multiple times per day with automated rollbacks and live SLO monitoring."
    ],
    "ci-continuous-integration": [
      "CI (Continuous Integration)",
      "The practice of frequently merging developers' code changes into a shared mainline branch, with every commit automatically verified by builds, automated tests, and static analysis.",
      "A CI server (such as GitHub Actions or GitLab CI) listens for push/PR events, executes reproducible build and test steps in clean runners, and blocks merges when quality gates fail.",
      "Running unit tests, ESLint, type checks, and security scanners automatically on every pull request catches integration bugs within minutes rather than right before release."
    ],
    "container": [
      "Container",
      "A lightweight, portable software package that bundles an application together with its libraries and runtime dependencies to run consistently across development, testing, and production.",
      "Unlike full virtual machines that virtualize hardware and boot separate guest OS kernels, Linux containers share the host OS kernel while isolating processes, filesystems, and resources via namespaces and cgroups.",
      "Packaging a Python FastAPI service in a Docker container ensures it behaves identically on a developer's laptop, CI runner, and production Kubernetes cluster."
    ],
    "kubernetes-cluster": [
      "Kubernetes Cluster",
      "A distributed container orchestration platform composed of a Control Plane and worker Nodes that automates deployment, scaling, networking, and self-healing of containerized applications.",
      "Users submit declarative YAML manifests to kube-apiserver (persisted in etcd); controllers and kube-scheduler reconcile actual Node state via kubelet so desired Pod counts stay healthy across failures.",
      "When a worker node crashes in production, Kubernetes automatically detects the outage and reschedules affected Pods onto healthy nodes with zero manual intervention."
    ],
    "gitops": [
      "GitOps",
      "An operational model for cloud-native infrastructure and application delivery that uses Git as the single source of truth for declarative system state.",
      "Instead of CI pipelines pushing imperative commands, an in-cluster pull agent (such as Argo CD or Flux) continuously compares live cluster state against Git and automatically reconciles any drift.",
      "Updating an application's image tag via a reviewed Pull Request causes Argo CD to automatically sync the Kubernetes deployment and provides a full Git audit trail and instant revert."
    ],
    "infrastructure-as-code": [
      "Infrastructure as Code (IaC)",
      "The practice of defining, provisioning, and managing servers, networks, databases, and cloud resources using version-controlled machine-readable configuration files rather than manual console clicks.",
      "Declarative IaC tools like Terraform, OpenTofu, or CloudFormation compute dependency graphs, preview execution plans before changes, and converge live environments idempotently.",
      "Using Terraform modules allows a team to spin up identical staging and production VPCs, Kubernetes clusters, and IAM policies reproducibly across AWS regions."
    ],
    "blue-green-deployment": [
      "Blue/Green Deployment",
      "A zero-downtime release strategy that maintains two identical production environments—Blue (currently live) and Green (new release)—and switches user traffic over once verification succeeds.",
      "Because the previous Blue environment stays intact after the load balancer or DNS cuts over to Green, operators can roll back instantaneously by routing traffic back if anomalies appear.",
      "Before releasing a major database-compatible API upgrade, the team smoke-tests Green internally, flips the ALB target group to Green, and retains Blue warm for 30 minutes as a safety net."
    ],

    // === 10. architecture (5) ===
    "microservices-architecture": [
      "Microservices Architecture",
      "An architectural style that structures an application as a collection of small, independently deployable services organized around business capabilities, each owning its own data store.",
      "Services communicate over well-defined APIs (REST, gRPC) or asynchronous event brokers, enabling teams to scale, choose technologies, and release services independently while isolating faults.",
      "An e-commerce platform separates Catalog, Cart, Payment, and Shipping into distinct microservices so the Checkout team can deploy daily without coordinating with Search."
    ],
    "event-driven-architecture": [
      "Event-Driven Architecture",
      "A decoupled architectural paradigm in which services communicate by producing and asynchronously consuming immutable domain events through an event broker or bus.",
      "Producers emit facts such as OrderPlaced without knowing which downstream consumers subscribe; brokers like Kafka or EventBridge buffer spikes and fan out events reliably to multiple listeners.",
      "When a customer completes checkout, the Order service publishes one event that independently triggers Fulfillment, Invoice Generation, and Analytics ingestion."
    ],
    "cqrs": [
      "CQRS (Command Query Responsibility Segregation)",
      "An architectural pattern that separates write operations (Commands that mutate state) from read operations (Queries that return views) into distinct models or databases.",
      "Write models enforce strict business invariants on normalized storage and emit events that asynchronously project into denormalized, query-optimized read stores (such as Elasticsearch or materialized views).",
      "A high-traffic social feed writes posts to a transactional PostgreSQL database while serving timeline reads from precomputed Redis/OpenSearch read projections."
    ],
    "saga-pattern": [
      "Saga Pattern",
      "A distributed data consistency pattern that breaks a multi-service business transaction into a sequence of local transactions coordinated via events or an orchestrator, with compensating actions for rollbacks.",
      "Because distributed two-phase commit (2PC) does not scale well across independent microservices, if step 3 fails, the Saga executes compensating transactions (e.g., refund payment, release reservation) to undo steps 2 and 1.",
      "A travel booking system books a flight, reserves a hotel, and charges a card; if the hotel reservation fails, the Saga automatically cancels the flight hold and refunds the card."
    ],
    "domain-driven-design": [
      "Domain-Driven Design (DDD)",
      "A software design approach focused on modeling complex business domains collaboratively with domain experts using a shared Ubiquitous Language and explicit Bounded Contexts.",
      "Strategic DDD partitions large systems into cohesive Bounded Contexts with clear Context Maps, while tactical DDD structures core logic using Entities, Value Objects, Aggregates, Repositories, and Domain Events.",
      "Rather than sharing one bloated 'Customer' table across Sales, Billing, and Support, DDD defines separate bounded models tailored to each department's exact rules."
    ],

    // === 11. ai (7) ===
    "machine-learning": [
      "Machine Learning",
      "A branch of artificial intelligence in which algorithms learn statistical patterns from historical data to make predictions or decisions without being explicitly programmed with fixed rules.",
      "Pipelines clean data, extract features, optimize model parameters by minimizing a loss function on training splits, validate generalization on held-out sets, and monitor production drift.",
      "Credit card fraud detectors train gradient-boosted trees or neural networks on millions of labeled transactions to score suspicious purchases in milliseconds."
    ],
    "transformer-architecture": [
      "Transformer Architecture",
      "A deep learning architecture introduced in 'Attention Is All You Need' (2017) that relies entirely on self-attention mechanisms rather than recurrence, enabling massive parallel training over long sequences.",
      "Tokens are embedded with positional information and processed through stacked blocks of Multi-Head Self-Attention, residual connections, normalization, and Feed-Forward networks to model global context simultaneously.",
      "Modern Large Language Models (Claude, GPT, Gemini), Vision Transformers, and code generation models are all built upon Transformer variants."
    ],
    "large-language-model": [
      "Large Language Model (LLM)",
      "A Transformer-based foundation neural network trained on vast text and code corpora with billions of parameters to understand, reason over, summarize, translate, and generate natural language and code.",
      "LLMs predict probability distributions over next tokens autoregressively; after self-supervised pretraining, supervised fine-tuning (SFT) and alignment (RLHF/DPO) adapt them to follow instructions safely and invoke external tools.",
      "Engineering teams use LLMs like Claude to review pull requests, draft technical documentation, extract structured JSON from invoices, and power interactive customer support agents."
    ],
    "rag": [
      "RAG (Retrieval-Augmented Generation)",
      "An AI architecture that dynamically retrieves relevant external documents from a knowledge base at query time and supplies them as grounded context to an LLM before generating an answer.",
      "Documents are chunked, converted into vector embeddings, and indexed; user queries retrieve top-K chunks via semantic or hybrid search, dramatically reducing hallucinations and enabling up-to-date private knowledge without retraining.",
      "An enterprise helpdesk assistant uses RAG over internal Confluence runbooks and product manuals to answer employee questions with verifiable source citations."
    ],
    "ai-agent-architecture": [
      "AI Agent Architecture",
      "An autonomous LLM-powered system design that perceives goals, plans multi-step tasks, invokes external tools or APIs, observes outcomes, and iterates in a feedback loop until completing the objective.",
      "Core components combine an LLM reasoning engine, tool definitions (search, code execution, APIs), short/long-term memory, and guardrails or human-in-the-loop checkpoints for safe execution.",
      "A coding agent inspects repository files, proposes a fix, runs the test suite, reads failing assertions, refines the patch, and verifies all tests pass autonomously."
    ],
    "model-context-protocol": [
      "Model Context Protocol (MCP)",
      "An open standard protocol introduced by Anthropic that standardizes how AI host applications and LLMs securely connect to external data sources, tools, and prompt templates.",
      "Using a client-server JSON-RPC architecture over stdio or HTTP/SSE, MCP servers expose typed Tools, Resources, and Prompts so any MCP-compatible AI client can integrate once instead of building N×M custom connectors.",
      "Connecting Claude Desktop or an IDE to GitHub, PostgreSQL, and Slack MCP servers lets an assistant inspect open PRs, query schema metadata, and summarize discussions safely."
    ],
    "rlhf": [
      "RLHF (Reinforcement Learning from Human Feedback)",
      "A post-training alignment technique that refines a pretrained language model using human preference rankings so its outputs become more helpful, truthful, and safe.",
      "Human raters compare pairs of model responses to train a Reward Model, which then guides reinforcement learning (such as PPO) to optimize the LLM policy while a KL-divergence penalty prevents drifting too far from the base model.",
      "RLHF transforms a raw base LLM that merely completes internet text into a conversational assistant that follows nuanced instructions and refuses harmful requests."
    ],

    // === 12. data (4) ===
    "etl": [
      "ETL (Extract, Transform, Load)",
      "A classic data integration pipeline pattern that extracts data from operational sources, transforms and cleans it in an intermediate processing engine, and loads structured tables into a target data warehouse.",
      "By enforcing schemas, deduplication, and PII masking before loading, ETL keeps destination warehouses clean and compliant, though complex transformations require dedicated middleware infrastructure.",
      "A nightly retail batch pipeline extracts POS receipts, normalizes currency codes and masks customer emails in Apache Spark, and loads clean sales tables into a data warehouse."
    ],
    "data-lakehouse": [
      "Data Lakehouse",
      "A unified modern data architecture that combines the low-cost, open-format scalability of a data lake with the ACID transactions, schema enforcement, and BI query performance of a data warehouse.",
      "Open table formats like Apache Iceberg or Delta Lake add transaction logs, time-travel versioning, and metadata indexing directly atop Parquet files in cloud object storage, serving both SQL analytics and ML workloads.",
      "Using Databricks or Iceberg on S3, data analysts run BI dashboards and data scientists train PyTorch models against the exact same governed tables without duplicating data."
    ],
    "medallion-architecture": [
      "Medallion Architecture",
      "A structured multi-hop data lakehouse design pattern that progressively refines data quality across three logical layers: Bronze (raw), Silver (cleaned/conformed), and Gold (business aggregates).",
      "Bronze preserves immutable raw ingestion for full replayability, Silver deduplicates and validates typed entities, and Gold delivers curated star-schema marts optimized for BI dashboards and ML features.",
      "Streaming clickstream events land raw in Bronze, join with user profiles and filter bots in Silver, and power executive daily revenue KPI dashboards in Gold."
    ],
    "ab-testing": [
      "A/B Testing",
      "A controlled online randomized experiment that compares two or more variants (Control A vs. Treatment B) on live user traffic to measure causal impact on target KPIs.",
      "Users are randomly hashed into statistically independent cohorts, target metrics are logged, and hypothesis testing (p-values, confidence intervals, statistical power) determines whether observed differences exceed random noise.",
      "An e-commerce team exposes 50% of visitors to a simplified one-page checkout flow and confirms a statistically significant +3.2% conversion lift before rolling it out to 100% of users."
    ],

    // === 13. mobile (3) ===
    "progressive-web-app": [
      "Progressive Web App (PWA)",
      "A web application enhanced with modern browser capabilities—Web App Manifest, Service Workers, and HTTPS—so it can be installed on home screens, load offline, and deliver an app-like experience.",
      "A Service Worker caches the application shell and assets for near-instant startup regardless of network quality, while the manifest controls standalone window display, icons, and theme colors.",
      "Field inspection web apps built as PWAs work reliably inside underground facilities with no cellular signal and synchronize inspection forms once connectivity returns."
    ],
    "push-notification-apns-fcm": [
      "Push Notification (APNs / FCM)",
      "A platform-managed messaging service—Apple Push Notification service (APNs) on iOS and Firebase Cloud Messaging (FCM) on Android—that delivers real-time alerts to mobile devices even when the app is closed.",
      "Apps register for a unique device token and send it to the application backend; the backend posts notification payloads to APNs/FCM, which maintain a single battery-efficient persistent connection to each device.",
      "Delivery apps notify users immediately via APNs and FCM when a courier picks up an order or arrives outside the door."
    ],
    "offline-first-architecture": [
      "Offline-First Architecture",
      "A mobile and client architecture paradigm designed to read and write data against a local on-device database first, synchronizing asynchronously with remote servers whenever connectivity is available.",
      "User actions persist immediately into SQLite/Realm/IndexedDB and enqueue mutations in a sync queue; background workers push changes and resolve conflicts via timestamps, versions, or CRDTs upon reconnection.",
      "Note-taking apps like Notion Mobile or field-service apps let users edit documents seamlessly on airplanes and reconcile edits automatically once back online."
    ],

    // === 14. testing (3) ===
    "test-driven-development": [
      "Test-Driven Development (TDD)",
      "A disciplined software development workflow in which engineers write a failing automated test defining the desired behavior before writing the minimal production code to make it pass.",
      "TDD follows the iterative Red-Green-Refactor cycle: write a failing test (Red), implement the simplest passing code (Green), and improve internal design without breaking tests (Refactor).",
      "Building a tax calculation engine with TDD produces decoupled, pure functions and a comprehensive regression test suite that documents every edge case."
    ],
    "test-pyramid": [
      "Test Pyramid",
      "A testing strategy model recommending a broad foundation of fast, isolated unit tests, a moderate middle layer of integration/contract tests, and a small top layer of end-to-end UI tests.",
      "Lower-layer tests execute in milliseconds with deterministic feedback and pinpoint exact failures, whereas excessive E2E tests are slow, brittle, and expensive to maintain.",
      "A mature CI pipeline runs 2,000 unit tests in 15 seconds, 150 API integration tests in 1 minute, and 15 critical-path Playwright E2E checks before deploying."
    ],
    "e2e-testing": [
      "E2E (End-to-End) Testing",
      "Automated verification that tests a complete application workflow from the user interface through real APIs, authentication, and databases just as an actual user experiences it.",
      "Tools like Playwright or Cypress drive real headless browsers to click buttons, submit forms, and assert rendered states across multi-page journeys in staging environments.",
      "Running an automated E2E checkout test before every production release ensures login, cart calculation, payment callback, and confirmation email flows still work together."
    ],

    // === 15. project (3) ===
    "agile-development": [
      "Agile Software Development",
      "An iterative, adaptive approach to software delivery guided by the Agile Manifesto, prioritizing working software, customer collaboration, short feedback loops, and responsiveness to change.",
      "Cross-functional teams deliver incremental business value in small batches, continuously inspecting user feedback and adjusting priorities rather than locking all specifications upfront.",
      "Product startups use Agile practices to ship a Minimum Viable Product (MVP) in weeks and refine features based on real customer usage metrics."
    ],
    "scrum": [
      "Scrum",
      "A lightweight Agile framework organizing cross-functional teams into fixed-length iterations (Sprints, typically 1–4 weeks) to deliver incremental, potentially releasable product value.",
      "Scrum defines clear accountabilities (Product Owner, Scrum Master, Developers), artifacts (Product Backlog, Sprint Backlog, Increment), and events (Sprint Planning, Daily Scrum, Sprint Review, Retrospective).",
      "A 7-person product squad runs two-week Sprints, demoing newly shipped features to stakeholders every second Friday and refining team workflows during the Retrospective."
    ],
    "kanban": [
      "Kanban",
      "A visual workflow management method focused on continuous delivery by visualizing work on a board, limiting Work In Progress (WIP), and optimizing flow efficiency.",
      "Instead of fixed sprints, team members pull new items only when WIP capacity opens up, immediately exposing bottlenecks and reducing cycle time and context-switching overhead.",
      "Platform engineering and incident-support teams use a Kanban board (Backlog → Ready → In Progress [WIP 3] → Review → Done) to handle steady streams of operational tickets smoothly."
    ],

    // === 16. emerging (3) ===
    "blockchain": [
      "Blockchain",
      "A decentralized, append-only distributed ledger that groups verified transactions into cryptographically linked blocks replicated across a peer-to-peer network.",
      "Each block includes a Merkle root of its transactions and the cryptographic hash of the preceding block; consensus protocols (PoS, PoW, BFT) ensure altering historical records would require rewriting all subsequent blocks across the majority of nodes.",
      "Public blockchains like Ethereum settle decentralized financial transactions transparently without relying on a central clearinghouse."
    ],
    "zero-knowledge-proof": [
      "Zero-Knowledge Proof (ZKP)",
      "A cryptographic protocol enabling a prover to convince a verifier that a mathematical statement is true without revealing any of the underlying secret information.",
      "Non-interactive schemes such as zk-SNARKs and zk-STARKs convert computations into arithmetic circuits and generate succinct proofs that verifiers check quickly while preserving completeness, soundness, and zero-knowledge privacy.",
      "ZK-Rollups batch thousands of Layer 2 transactions into one compact validity proof verified on Ethereum mainnet, and digital IDs can prove a user is over 20 without revealing their birth date."
    ],
    "edge-computing": [
      "Edge Computing",
      "A distributed computing paradigm that processes and analyzes data physically near the source of data generation—such as IoT gateways, factory floors, or telco edge nodes—rather than sending all raw data to distant cloud data centers.",
      "Performing filtering, anomaly detection, and AI inference locally cuts round-trip latency to milliseconds, preserves network bandwidth, and keeps operations functional during WAN outages.",
      "Smart factory vision cameras run defect-detection neural networks on local edge GPUs to reject faulty parts on a high-speed conveyor belt in under 10 milliseconds."
    ],

    // === 17. strategy (3) ===
    "digital-transformation": [
      "Digital Transformation (DX)",
      "The strategic transformation of business models, products, customer experiences, and organizational culture by leveraging digital technologies and data to build sustainable competitive advantage.",
      "DX progresses beyond digitization (paper to digital) and digitalization (process automation) by reimagining value delivery, modernizing legacy IT platforms, and establishing agile data-driven decision making.",
      "A traditional manufacturer shifts from one-time hardware sales to IoT-connected predictive maintenance subscriptions powered by cloud telemetry and analytics."
    ],
    "pdca-cycle": [
      "PDCA Cycle",
      "A four-stage continuous improvement management framework consisting of Plan (define goals and actions), Do (execute), Check (measure KPIs against targets), and Act (standardize improvements or adjust).",
      "By turning operational execution into an iterative closed feedback loop grounded in quantitative metrics, organizations systematically eliminate defects and sustain quality gains over time.",
      "An ISMS security team plans annual risk controls (Plan), deploys MFA and training (Do), audits phishing click rates (Check), and updates policies for the next cycle (Act)."
    ],
    "enterprise-architecture": [
      "Enterprise Architecture (EA)",
      "A holistic governance and blueprint discipline that aligns an organization's business strategy, processes, data assets, application portfolios, and technology infrastructure across the entire enterprise.",
      "Frameworks like TOGAF structure EA into four interconnected domains—Business, Data, Application, and Technology—mapping current (As-Is) states to target (To-Be) architectures to eliminate silos and duplication.",
      "During a corporate merger, enterprise architects use EA blueprints to consolidate overlapping ERP, CRM, and identity systems into a unified cloud roadmap."
    ],

    // === 18. software (4) ===
    "sw-claude-code": [
      "Claude Code",
      "Anthropic's agentic command-line coding assistant that understands entire codebases, edits files directly, runs shell and test commands, and collaborates on complex software engineering tasks from the terminal.",
      "Operating in an autonomous tool-use loop with repository search, file editing, Git integration, and MCP support, Claude Code plans multi-file changes, verifies them against linters and tests, and iterates until clean.",
      "An engineer runs Claude Code in a terminal to diagnose a flaky CI failure, refactor affected TypeScript modules, add regression tests, and prepare a clean pull request."
    ],
    "sw-docker-engine": [
      "Docker Engine",
      "The industry-standard open-source containerization runtime and client-server platform used to build, ship, and run OCI-compliant containers.",
      "The Docker CLI communicates via REST API with the dockerd daemon, which delegates container lifecycle management to containerd and low-level Linux namespace/cgroups isolation to runc.",
      "Developers run docker compose up locally to launch an API server, PostgreSQL, and Redis in isolated containers with a single reproducible command."
    ],
    "sw-kubernetes": [
      "Kubernetes",
      "An open-source CNCF-graduated container orchestration system that automates deployment, rolling upgrades, service discovery, autoscaling, and self-healing for containerized workloads at scale.",
      "Through declarative API objects (Deployments, Services, Ingress, HPA, StatefulSets) and continuous reconciliation controllers, Kubernetes maintains desired application availability across multi-node clusters.",
      "Organizations run Kubernetes (via EKS, AKS, GKE, or on-premises) to operate hundreds of resilient microservices with automated canary rollouts and horizontal autoscaling."
    ],
    "sw-apache-kafka": [
      "Apache Kafka",
      "A distributed, high-throughput, fault-tolerant event streaming platform designed for real-time data pipelines, asynchronous microservice messaging, and event-sourced architectures.",
      "Kafka organizes events into durable, append-only partitioned topics replicated across broker nodes; consumer groups read partitions in parallel while tracking offsets for scalable replayability.",
      "Financial platforms stream millions of payment events per second through Apache Kafka simultaneously to real-time fraud detection, ledger updates, and analytics data lakes."
    ]
  };

  window.IT_DIAGRAM_EN = {
    // === fundamentals (2) ===
    "cpu-cache": [
      "flow",
      "CPU Cache Hierarchy & Miss Lookup Path",
      ["CPU Core", "L1 Cache", "L2 Cache", "L3 Cache", "Main Memory (DRAM)"],
      ["On L1 Miss", "On L2 Miss", "On L3 Miss", "Fill Cache Line"]
    ],
    "virtual-memory": [
      "flow",
      "Virtual-to-Physical Address Translation",
      ["Virtual Address", "TLB Lookup", "Page Table Walk", "Physical Address", "Physical RAM Access"],
      ["MMU Request", "On TLB Miss", "Resolve Frame", "Read / Write"]
    ],

    // === programming (6) ===
    "recursion": [
      "flow",
      "Recursive Call Stack Expansion & Unwinding",
      ["Initial Call f(n)", "Recursive Call f(n-1)", "Base Case f(0)", "Combine Returns", "Final Result"],
      ["Push Frame", "Subproblem", "Stop Condition", "Pop Frames"]
    ],
    "garbage-collection": [
      "flow",
      "Mark-and-Sweep Garbage Collection Cycle",
      ["Scan GC Roots", "Mark Reachable Objects", "Sweep Unmarked Heap", "Compact Memory"],
      ["Traverse Graph", "Reclaim Unmarked", "Eliminate Fragmentation"]
    ],
    "hash-table": [
      "flow",
      "Hash Table Key Lookup & Storage Flow",
      ["Input Key", "Hash Function", "Bucket Index", "Collision Resolution", "Get / Set Value"],
      ["Compute Hash", "Modulo Capacity", "Chain / Probe", "Avg O(1) Access"]
    ],
    "binary-search": [
      "flow",
      "Binary Search Interval Halving on Sorted Array",
      ["Set [left, right]", "Compare Middle mid", "Discard Half Range", "Match or Empty"],
      ["Pick Midpoint", "Narrow Bounds", "At Most O(log n)"]
    ],
    "compiler": [
      "flow",
      "Compiler Translation Pipeline (Source to Machine Code)",
      ["Source Code", "Lexing & Parsing (AST)", "Semantic & Type Check", "IR Optimization", "Machine Code Gen"],
      ["Tokens & Tree", "Validate Types", "Optimize IR", "Emit Binary"]
    ],
    "jvm": [
      "flow",
      "Java Compilation & JVM Execution Pipeline",
      ["Java Source (.java)", "javac Compiler", "Bytecode (.class)", "ClassLoader Verify", "JVM Engine (JIT/GC)"],
      ["Compile", "Portable Format", "Load to Runtime", "Native Execution"]
    ],

    // === web (6) ===
    "dom": [
      "flow",
      "Browser Critical Rendering Path & DOM Construction",
      ["Receive HTML/CSS", "Build DOM & CSSOM", "Render Tree", "Layout Calculation", "Paint & Composite"],
      ["Parse Markup", "Merge Styles", "Compute Geometry", "Display Pixels"]
    ],
    "virtual-dom": [
      "flow",
      "Virtual DOM Diffing & Minimal Real DOM Patching",
      ["State/Props Update", "Build New Virtual DOM", "Diff vs Previous Tree", "Patch Real DOM Only"],
      ["Re-render", "Reconciliation", "Batched Minimal Ops"]
    ],
    "cors": [
      "sequence",
      "CORS Preflight Request & Cross-Origin API Flow",
      ["Browser", "Origin B API Server"],
      [
        [0, 1, "OPTIONS Preflight (Origin, Access-Control-Request-Method)"],
        [1, 0, "204 OK (Access-Control-Allow-Origin, Methods)", "return"],
        [0, 1, "Actual Request (POST / PUT + Auth Header)"],
        [1, 0, "200 OK (Response with Allow-Origin Header)", "return"]
      ]
    ],
    "service-worker": [
      "sequence",
      "Service Worker Fetch Interception & Caching",
      ["Web Page", "Service Worker", "Cache Storage", "Origin Server"],
      [
        [0, 1, "Issue fetch() Request"],
        [1, 2, "Check Cache Storage"],
        [2, 1, "Cache Miss", "return"],
        [1, 3, "Fetch Resource over Network"],
        [3, 1, "Return Response", "return"],
        [1, 2, "Store Copy in Cache"],
        [1, 0, "Return Response to Page", "return"]
      ]
    ],
    "ssr": [
      "sequence",
      "Server-Side Rendering (SSR) Request Lifecycle",
      ["Browser", "SSR Server", "API / Database"],
      [
        [0, 1, "GET Page URL"],
        [1, 2, "Fetch Required Page Data"],
        [2, 1, "Return Data Payload", "return"],
        [1, 0, "Return Rendered HTML (Fast FCP)", "return"],
        [0, 0, "Load JS Bundle & Complete Hydration"]
      ]
    ],
    "js-event-loop": [
      "flow",
      "JavaScript Event Loop Execution Priority",
      ["Execute Call Stack", "Offload Async Web API", "Drain Microtask Queue", "Pick Next Macrotask"],
      ["Sync Complete", "Promise .then First", "Run Timers / I/O"]
    ],

    // === backend (7) ===
    "rest-api": [
      "sequence",
      "Stateless REST API Resource Creation Flow",
      ["Client", "REST API Server", "Database"],
      [
        [0, 1, "POST /orders (JSON Payload)"],
        [1, 2, "Validate & INSERT Record"],
        [2, 1, "Return Created Row", "return"],
        [1, 0, "201 Created + Location Header", "return"]
      ]
    ],
    "graphql": [
      "sequence",
      "GraphQL Single-Endpoint Resolver Execution",
      ["Client", "GraphQL Server", "User DB", "Order Service"],
      [
        [0, 1, "POST /graphql (Query: user + orders)"],
        [1, 2, "Execute User Resolver"],
        [1, 3, "Execute Orders Resolver"],
        [2, 1, "User Fields", "return"],
        [3, 1, "Order List", "return"],
        [1, 0, "Exact Requested JSON Shape", "return"]
      ]
    ],
    "grpc": [
      "sequence",
      "gRPC Binary RPC over HTTP/2 & Protocol Buffers",
      ["gRPC Client", "Protobuf Codec", "gRPC Server"],
      [
        [0, 1, "Invoke Typed Stub Method"],
        [1, 2, "Send Binary Frame over HTTP/2"],
        [2, 2, "Execute Service Handler"],
        [2, 0, "Return Protobuf Response & Decode", "return"]
      ]
    ],
    "websocket": [
      "sequence",
      "WebSocket Upgrade & Full-Duplex Messaging",
      ["Browser", "WebSocket Server"],
      [
        [0, 1, "HTTP GET (Upgrade: websocket)"],
        [1, 0, "101 Switching Protocols", "return"],
        [0, 1, "Send Client Frame"],
        [1, 0, "Push Real-Time Server Event", "return"]
      ]
    ],
    "api-gateway": [
      "sequence",
      "API Gateway Auth, Rate Limiting & Routing",
      ["Client", "API Gateway", "Identity Provider", "Microservice"],
      [
        [0, 1, "API Request (Bearer Token)"],
        [1, 2, "Verify Token & Scopes"],
        [2, 1, "Token Valid", "return"],
        [1, 1, "Enforce Rate Limit & Route"],
        [1, 3, "Forward to Upstream Service"],
        [3, 1, "Service Result", "return"],
        [1, 0, "Unified API Response", "return"]
      ]
    ],
    "jwt": [
      "sequence",
      "Stateless JWT Authentication Flow",
      ["Client", "Auth Server", "API Server"],
      [
        [0, 1, "Authenticate Credentials"],
        [1, 0, "Issue Signed JWT (Header.Payload.Sig)", "return"],
        [0, 2, "Request with Authorization: Bearer <JWT>"],
        [2, 2, "Verify Cryptographic Signature & exp"],
        [2, 0, "Return Protected Resource", "return"]
      ]
    ],
    "oauth-2": [
      "sequence",
      "OAuth 2.0 Authorization Code Flow with PKCE",
      ["User / Browser", "Client App", "Auth Server", "Resource Server"],
      [
        [0, 2, "Authorize Request + code_challenge"],
        [2, 0, "User Consent & Return Auth Code", "return"],
        [1, 2, "Exchange Code + code_verifier"],
        [2, 1, "Issue Access Token", "return"],
        [1, 3, "Call API with Access Token"],
        [3, 1, "Return User Resource", "return"]
      ]
    ],

    // === database (5) ===
    "b-tree-index": [
      "flow",
      "B-Tree Index Search Path",
      ["Root Node Compare", "Branch Node Descent", "Leaf Node Match", "Row Pointer Lookup", "Fetch Table Row"],
      ["Key Range Check", "3-4 Tree Levels", "Linked Leaf Scan", "Minimal Disk I/O"]
    ],
    "acid-properties": [
      "flow",
      "ACID Transaction Execution & Commit Guarantee",
      ["BEGIN Tx", "Lock & Isolate (I)", "Validate Constraints (C)", "Flush WAL Log (D)", "COMMIT / Rollback (A)"],
      ["Start Unit", "Concurrency Control", "Integrity Check", "All-or-Nothing"]
    ],
    "optimistic-locking": [
      "sequence",
      "Version-Based Optimistic Locking Conflict Detection",
      ["Transaction A", "Database", "Transaction B"],
      [
        [0, 1, "SELECT row (version=1)"],
        [2, 1, "SELECT row (version=1)"],
        [0, 1, "UPDATE ... WHERE version=1 → version=2 (OK)"],
        [2, 1, "UPDATE ... WHERE version=1 → 0 rows (Conflict)"],
        [1, 2, "Return Conflict Error for Retry", "return"]
      ]
    ],
    "wal": [
      "flow",
      "Write-Ahead Logging (WAL) Durability Flow",
      ["Write Query", "Append WAL Buffer", "fsync WAL Segment", "Modify Memory Page", "Checkpoint Flush"],
      ["Log Before Data", "Durable Commit", "Sequential I/O", "Replay on Crash"]
    ],
    "pitr": [
      "flow",
      "Point-in-Time Recovery (PITR) Restoration",
      ["Restore Base Backup", "Fetch Archived WALs", "Replay Logs Sequentially", "Stop at Target Timestamp"],
      ["Baseline Snapshot", "Ordered Redo", "Recover Before Incident"]
    ],

    // === network (7) ===
    "osi-7-layer-model": [
      "flow",
      "OSI Model Data Encapsulation Across Layers",
      ["L7-L5 App Data", "L4 Segment", "L3 Packet", "L2 Frame", "L1 Bits"],
      ["Add TCP/UDP Header", "Add IP Header", "Add MAC & FCS", "Transmit Signals"]
    ],
    "tcp-3-way-handshake": [
      "sequence",
      "TCP 3-Way Handshake Connection Establishment",
      ["Client", "Server"],
      [
        [0, 1, "SYN (seq=x)"],
        [1, 0, "SYN-ACK (seq=y, ack=x+1)", "return"],
        [0, 1, "ACK (ack=y+1)"],
        [0, 1, "ESTABLISHED (Full-Duplex Data Transfer)"]
      ]
    ],
    "dns": [
      "sequence",
      "DNS Name Resolution (Recursive & Iterative Queries)",
      ["Client", "Recursive Resolver", "Root / TLD DNS", "Authoritative DNS"],
      [
        [0, 1, "Query A Record for www.example.com"],
        [1, 2, "Iterative Query (Root → .com TLD)"],
        [2, 1, "Refer to Authoritative NS", "return"],
        [1, 3, "Query www.example.com"],
        [3, 1, "Return IP Address + TTL", "return"],
        [1, 0, "Cache & Return IP to Client", "return"]
      ]
    ],
    "dhcp": [
      "sequence",
      "DHCP IP Address Lease Assignment (DORA)",
      ["DHCP Client", "DHCP Server"],
      [
        [0, 1, "DHCP Discover (Broadcast)"],
        [1, 0, "DHCP Offer (Proposed IP Lease)", "return"],
        [0, 1, "DHCP Request (Accept Offer)"],
        [1, 0, "DHCP ACK (IP, Mask, Gateway, DNS Confirmed)", "return"]
      ]
    ],
    "nat": [
      "sequence",
      "NAT Router Private-to-Public IP Translation",
      ["Internal Host (10.0.0.5)", "NAT Router", "Public Server"],
      [
        [0, 1, "Send Packet from 10.0.0.5"],
        [1, 1, "Map Table: 10.0.0.5 ⇔ 203.0.113.10"],
        [1, 2, "Forward with Source IP 203.0.113.10"],
        [2, 1, "Reply to 203.0.113.10", "return"],
        [1, 0, "Translate Destination Back to 10.0.0.5", "return"]
      ]
    ],
    "https": [
      "sequence",
      "HTTPS Connection Setup & Encrypted Exchange",
      ["Browser", "HTTPS Server"],
      [
        [0, 1, "TCP 3-Way Handshake"],
        [0, 1, "TLS Handshake (Cert Verify & Key Exchange)"],
        [1, 0, "Cipher Negotiated & Session Keys Ready", "return"],
        [0, 1, "Encrypted HTTP Request"],
        [1, 0, "Encrypted HTTP Response", "return"]
      ]
    ],
    "vpn": [
      "sequence",
      "Encrypted VPN Tunnel Over Public Internet",
      ["Remote Device", "Public Internet", "VPN Gateway", "Private Server"],
      [
        [0, 2, "Encrypt & Encapsulate IP Packet"],
        [1, 2, "Traverse Encrypted Tunnel"],
        [2, 2, "Authenticate & Decapsulate"],
        [2, 3, "Forward Inside Corporate LAN"],
        [3, 0, "Return Encrypted Reply via Tunnel", "return"]
      ]
    ],

    // === security (6) ===
    "tls-handshake": [
      "sequence",
      "TLS 1.3 1-RTT Handshake Flow",
      ["Client", "Server"],
      [
        [0, 1, "ClientHello (Ciphers + ECDHE Key Share)"],
        [1, 0, "ServerHello + Certificate + Verify + Finished", "return"],
        [0, 0, "Verify Cert & Derive Shared Keys (PFS)"],
        [0, 1, "Finished + Encrypted Application Data"]
      ]
    ],
    "pki": [
      "sequence",
      "PKI Certificate Issuance & Chain Verification",
      ["Server Admin", "Certificate Authority", "Client Browser"],
      [
        [0, 1, "Submit CSR (Public Key + Domain)"],
        [1, 0, "Verify Domain & Issue Signed X.509 Cert", "return"],
        [2, 0, "Connect via HTTPS & Receive Server Cert"],
        [2, 2, "Validate Chain Against Trusted Root CA & OCSP"]
      ]
    ],
    "fido2-passkey": [
      "sequence",
      "FIDO2 / Passkey Phishing-Resistant Login",
      ["User / Device", "Browser (WebAuthn)", "Relying Party Server"],
      [
        [2, 1, "Send Auth Challenge + RP ID"],
        [1, 0, "Prompt Local Biometric / PIN Verification"],
        [0, 1, "Sign Challenge with Device Private Key", "return"],
        [1, 2, "Return Signature + Bound Origin"],
        [2, 2, "Verify Signature with Stored Public Key"]
      ]
    ],
    "zero-trust-architecture": [
      "flow",
      "Zero Trust Dynamic Access Verification",
      ["Access Request", "Verify Identity & Device", "Policy Engine (PDP)", "Least-Privilege Grant", "Continuous Monitoring"],
      ["No Implicit Trust", "Score Context Risk", "Dynamic Policy", "Revoke on Anomaly"]
    ],
    "sql-injection": [
      "sequence",
      "SQL Injection Attack Path & Parameterized Mitigation",
      ["Attacker", "Vulnerable Web App", "RDBMS"],
      [
        [0, 1, "Submit Input: ' OR '1'='1 --"],
        [1, 2, "String Concatenation Alters SQL Logic"],
        [2, 1, "Exfiltrates All User Records", "return"],
        [1, 1, "Fix: Use Prepared Statements to Separate Data & SQL"]
      ]
    ],
    "xss": [
      "sequence",
      "Stored XSS Exploitation Flow",
      ["Attacker", "Vulnerable Web App", "Victim Browser"],
      [
        [0, 1, "Submit Malicious <script> Stored in DB"],
        [2, 1, "Request Page Containing Post"],
        [1, 2, "Return Unescaped HTML with Script", "return"],
        [2, 0, "Script Executes in Origin & Steals Tokens"]
      ]
    ],

    // === cloud (5) ===
    "faas-serverless": [
      "sequence",
      "Event-Driven FaaS (Serverless) Invocation Flow",
      ["Event Source", "FaaS Control Plane", "Function Runtime", "Managed DB"],
      [
        [0, 1, "Trigger Event (HTTP / S3 / Queue)"],
        [1, 2, "Invoke Isolated MicroVM / Container"],
        [2, 3, "Read / Write Data"],
        [3, 2, "Return Result", "return"],
        [2, 0, "Return Response (Billed per ms)", "return"]
      ]
    ],
    "cdn": [
      "sequence",
      "CDN Edge Caching & Origin Offloading",
      ["End User", "Nearest CDN Edge", "Origin Server"],
      [
        [0, 1, "Request Static / Media Asset"],
        [1, 1, "Serve Immediately on Cache Hit"],
        [1, 2, "Fetch from Origin Only on Cache Miss"],
        [2, 1, "Return Asset & Store at Edge", "return"],
        [1, 0, "Deliver with Low Latency", "return"]
      ]
    ],
    "auto-scaling": [
      "flow",
      "Metrics-Driven Cloud Auto Scaling Loop",
      ["Collect Metrics", "Threshold Alarm", "Scale Out Instances", "Pass Health Check", "Register to LB"],
      ["Monitor CPU/RPS", "Trigger Policy", "Launch Capacity", "Scale In When Idle"]
    ],
    "vpc-vnet": [
      "flow",
      "VPC / VNet Multi-Tier Subnet Isolation",
      ["Internet", "Internet Gateway", "Public Subnet (LB)", "Private Subnet (App)", "Isolated DB Subnet"],
      ["Route Table", "Security Group", "No Public IP", "Defense in Depth"]
    ],
    "shared-responsibility-model": [
      "flow",
      "Cloud Shared Responsibility Spectrum (IaaS → SaaS)",
      ["Physical & Hardware", "Hypervisor & OS (IaaS)", "Runtime & MW (PaaS)", "App, IAM & Data (Customer)"],
      ["Provider Managed", "Managed Upward", "Data & Access Always Yours"]
    ],
    "azure-private-link": [
      "sequence",
      "Private PaaS Connectivity via Azure Private Link & Private DNS",
      ["App VM (VNet)", "Private DNS Zone", "Private Endpoint (NIC)", "Azure SQL / Storage"],
      [
        [0, 1, "Resolve myserver.database.windows.net"],
        [1, 0, "Return Private VNet IP via CNAME", "return"],
        [0, 2, "Send TLS Traffic to Private IP"],
        [2, 3, "Route Privately over Microsoft Backbone"],
        [3, 0, "Respond with Zero Public Exposure", "return"]
      ]
    ],
    "azure-managed-identity": [
      "sequence",
      "Passwordless Authentication via Azure Managed Identity",
      ["Azure Workload", "Local ID Endpoint", "Microsoft Entra ID", "Azure Key Vault"],
      [
        [0, 1, "Request Access Token Locally"],
        [1, 2, "Exchange Platform Credential for Token"],
        [2, 0, "Return Short-Lived Entra Bearer Token", "return"],
        [0, 3, "Request Secret with Bearer Token"],
        [3, 0, "Verify Azure RBAC & Return Secret", "return"]
      ]
    ],
    "azure-vnet-peering-udr": [
      "flow",
      "Hub-and-Spoke VNet Forced Inspection via UDR & Azure Firewall",
      ["Spoke 1 VM", "UDR Route Table", "Hub Azure Firewall", "Spoke 2 / External"],
      ["Next Hop: VirtualAppliance", "L3-L7, IDPS & FQDN Rules", "Forward Allowed Flows"]
    ],
    "microsoft-entra-pim": [
      "sequence",
      "Just-In-Time Privilege Elevation with Microsoft Entra PIM",
      ["Operator (Eligible)", "Microsoft Entra PIM", "Approver", "Production Subscription"],
      [
        [0, 1, "Request Activation (Ticket, Reason, MFA)"],
        [1, 2, "Send Approval Notification"],
        [2, 1, "Approve Scoped Elevation", "return"],
        [1, 0, "Grant Time-Bound Active Role (e.g. 2h)", "return"],
        [0, 3, "Execute Maintenance (Auto-Expires)"]
      ]
    ],
    "microsoft-foundry": [
      "flow",
      "Microsoft Foundry AI App & Agent Delivery Lifecycle",
      ["Model Catalog", "RAG & MCP Tools", "Safety Guardrails", "Auto Evaluation", "Deploy & Trace"],
      ["Select Model", "Build Agent", "Prompt Shields", "App Insights"]
    ],
    "azure-ai-search": [
      "flow",
      "Azure AI Search Hybrid + Semantic Reranking for RAG",
      ["User Query", "BM25 + Vector", "RRF Fusion", "Semantic Ranker", "Grounded Answer"],
      ["ACL Trim", "Parallel Search", "Rerank Top K", "Reduce Drift"]
    ],

    // === devops (4) ===
    "ci-continuous-integration": [
      "flow",
      "Continuous Integration (CI) Automated Verification",
      ["Git Push / PR", "Automated Build", "Unit & Int Tests", "Lint & Security Scan", "Merge Gate Ready"],
      ["Webhook Trigger", "Compile Artifact", "Verify Behavior", "Fast Feedback"]
    ],
    "kubernetes-cluster": [
      "sequence",
      "Kubernetes Pod Scheduling & Startup Sequence",
      ["kubectl", "kube-apiserver", "etcd", "kube-scheduler", "kubelet (Node)"],
      [
        [0, 1, "Apply Deployment Manifest"],
        [1, 2, "Persist Desired State"],
        [3, 1, "Select Optimal Worker Node"],
        [4, 1, "Watch Assigned Pod Spec"],
        [4, 4, "Start Container via Runtime & Report Status"]
      ]
    ],
    "gitops": [
      "sequence",
      "Pull-Based GitOps Reconciliation (Argo CD / Flux)",
      ["Developer", "Git Repo (Source)", "GitOps Agent", "Kubernetes Cluster"],
      [
        [0, 1, "Merge Manifest PR"],
        [2, 1, "Detect New Commit"],
        [2, 3, "Compare Live State vs Git (Drift Check)"],
        [2, 3, "Sync & Self-Heal Cluster to Desired State"]
      ]
    ],
    "blue-green-deployment": [
      "flow",
      "Zero-Downtime Blue/Green Traffic Switch",
      ["Blue Env (Live)", "Build Green Env", "Verify Green Health", "Switch LB to Green", "Instant Rollback Ready"],
      ["Parallel Provision", "Smoke Test", "Zero Downtime", "Keep Blue Warm"]
    ],

    // === architecture (4) ===
    "microservices-architecture": [
      "sequence",
      "Microservices API Gateway & Service Collaboration",
      ["Client", "API Gateway", "Order Service", "Inventory Service"],
      [
        [0, 1, "Submit Order Request"],
        [1, 2, "Route to Order Service"],
        [2, 3, "Reserve Stock via Internal API"],
        [3, 2, "Stock Reserved", "return"],
        [2, 0, "Order Confirmed", "return"]
      ]
    ],
    "event-driven-architecture": [
      "sequence",
      "Decoupled Event-Driven Fan-Out Pattern",
      ["Order Service", "Event Broker", "Shipping Service", "Notification Service"],
      [
        [0, 1, "Publish OrderCreated Event"],
        [1, 2, "Deliver Event → Schedule Shipment"],
        [1, 3, "Deliver Event → Send Confirmation Email"]
      ]
    ],
    "cqrs": [
      "flow",
      "CQRS Write Command & Read Projection Separation",
      ["Command (Write)", "Normalized Write DB", "Async Event Sync", "Optimized Read Store", "Query (Fast Read)"],
      ["Validate Rules", "Emit Domain Event", "Project View", "Independent Scale"]
    ],
    "saga-pattern": [
      "sequence",
      "Saga Distributed Transaction & Compensating Rollback",
      ["Orchestrator", "Order Service", "Payment Service", "Inventory Service"],
      [
        [0, 1, "Create Pending Order (OK)"],
        [0, 2, "Charge Payment (OK)"],
        [0, 3, "Reserve Inventory (Out of Stock Error)"],
        [0, 2, "Compensate: Issue Refund"],
        [0, 1, "Compensate: Cancel Order"]
      ]
    ],

    // === ai (6) ===
    "machine-learning": [
      "flow",
      "End-to-End Machine Learning Lifecycle",
      ["Data Collection", "Feature Engineering", "Model Training", "Validation & Tuning", "Serve & Monitor"],
      ["Clean & Split", "Extract Signals", "Minimize Loss", "Track Drift"]
    ],
    "transformer-architecture": [
      "flow",
      "Transformer Block Forward Architecture",
      ["Token + Pos Embed", "Multi-Head Attention", "Residual + LayerNorm", "Feed-Forward MLP", "Next Token Logits"],
      ["Encode Order", "Global Context", "Stabilize Gradients", "Softmax Sampling"]
    ],
    "rag": [
      "sequence",
      "Retrieval-Augmented Generation (RAG) Query Flow",
      ["User", "RAG App", "Vector DB", "LLM"],
      [
        [0, 1, "Submit User Question"],
        [1, 2, "Embed Query & Search Top-K Chunks"],
        [2, 1, "Return Relevant Context Passages", "return"],
        [1, 3, "Send Grounded Prompt + Retrieved Context"],
        [3, 1, "Generate Fact-Grounded Answer", "return"],
        [1, 0, "Display Cited Response", "return"]
      ]
    ],
    "ai-agent-architecture": [
      "flow",
      "Autonomous AI Agent Execution Loop",
      ["Perceive Goal", "Plan Next Step", "Invoke Tool / Action", "Observe & Update Memory", "Check Completion"],
      ["Read Context", "Decompose Task", "External Effect", "Loop Until Done"]
    ],
    "model-context-protocol": [
      "sequence",
      "Model Context Protocol (MCP) Client-Server Tool Call",
      ["MCP Host (IDE/Chat)", "MCP Client", "MCP Server", "External Data/API"],
      [
        [1, 2, "initialize & tools/list Discovery"],
        [2, 1, "Return Tools, Resources & Prompts", "return"],
        [0, 1, "LLM Selects Tool Invocation"],
        [1, 2, "JSON-RPC tools/call Request"],
        [2, 3, "Query DB / GitHub / Files Safely"],
        [3, 2, "Return Data", "return"],
        [2, 0, "Return Structured Tool Result", "return"]
      ]
    ],
    "rlhf": [
      "flow",
      "Three-Stage RLHF Alignment Pipeline",
      ["Supervised Fine-Tuning", "Human Pairwise Ranking", "Train Reward Model", "RL Policy Optimization"],
      ["Collect Preferences", "Learn Reward Scores", "KL-Constrained PPO"]
    ],

    // === data (4) ===
    "etl": [
      "flow",
      "Traditional ETL Data Integration Pipeline",
      ["Operational Sources", "Extract", "Transform & Clean", "Load to Warehouse", "BI Reporting"],
      ["CDC / Batch", "External Engine", "Enforce Schema", "Dashboards"]
    ],
    "data-lakehouse": [
      "flow",
      "Unified Data Lakehouse Architecture",
      ["Structured & Raw Data", "Cloud Object Storage", "Open Table Format", "Unified BI & AI Workloads"],
      ["Low-Cost Storage", "Iceberg / Delta ACID", "Single Source of Truth"]
    ],
    "medallion-architecture": [
      "flow",
      "Medallion Multi-Hop Data Refinement",
      ["Source Systems", "Bronze (Raw)", "Silver (Cleaned)", "Gold (Aggregated Marts)"],
      ["Immutable Ingest", "Dedupe & Conform", "BI & ML Ready"]
    ],
    "ab-testing": [
      "flow",
      "Controlled Online A/B Testing Workflow",
      ["Define Hypothesis/KPI", "Randomize A vs B", "Log User Behavior", "Significance Test", "Rollout Winner"],
      ["Power Analysis", "Avoid Bias", "Evaluate p-value", "Ship Decision"]
    ],

    // === mobile (3) ===
    "progressive-web-app": [
      "sequence",
      "Progressive Web App Offline Boot & Background Sync",
      ["User", "PWA Shell", "Service Worker", "Network API"],
      [
        [0, 1, "Install via Web App Manifest"],
        [1, 2, "Load App Shell Instantly from Cache"],
        [2, 3, "Sync Fresh Data When Online"],
        [2, 0, "Deliver Fast Offline-Capable UX", "return"]
      ]
    ],
    "push-notification-apns-fcm": [
      "sequence",
      "Mobile Push Delivery via APNs / FCM",
      ["Mobile App", "APNs / FCM", "App Backend"],
      [
        [0, 1, "Request Permission & Receive Device Token"],
        [0, 2, "Register Device Token on Backend"],
        [2, 1, "Send Notification Payload + Token"],
        [1, 0, "Deliver Battery-Efficient Push Alert", "return"]
      ]
    ],
    "offline-first-architecture": [
      "sequence",
      "Offline-First Local Write & Deferred Sync",
      ["Mobile UI", "Local DB", "Sync Queue", "Cloud API"],
      [
        [0, 1, "Save Edit Locally & Update UI Immediately"],
        [1, 2, "Enqueue Pending Mutation Offline"],
        [2, 3, "Auto-Flush Delta When Network Returns"],
        [3, 1, "Resolve Conflicts & Reconcile State", "return"]
      ]
    ],

    // === testing (3) ===
    "test-driven-development": [
      "flow",
      "TDD Red-Green-Refactor Development Cycle",
      ["Red (Failing Test)", "Green (Minimal Code)", "Refactor Design", "Next Requirement"],
      ["Encode Spec", "Pass Quickly", "Clean Under Safety Net"]
    ],
    "test-pyramid": [
      "flow",
      "Balanced Test Pyramid Layers",
      ["Unit Tests (Many, Fast)", "Integration / Contract", "E2E UI Tests (Few, Key)"],
      ["From Units to Boundaries", "Validate Key Journeys"]
    ],
    "e2e-testing": [
      "sequence",
      "Automated E2E Browser Test Execution",
      ["Test Runner", "Headless Browser", "Frontend App", "Backend / DB"],
      [
        [0, 1, "Launch Login & Checkout Scenario"],
        [1, 2, "Click & Fill Form Inputs"],
        [2, 3, "Call Live APIs & Persist Order"],
        [3, 1, "Render Order Confirmation", "return"],
        [1, 0, "Assert Expected UI State (Pass)", "return"]
      ]
    ],

    // === project (2) ===
    "scrum": [
      "flow",
      "Scrum Iterative Sprint Cadence (1-4 Weeks)",
      ["Product Backlog", "Sprint Planning", "Build & Daily Scrum", "Sprint Review", "Retrospective"],
      ["Prioritize Value", "Commit Goal", "Inspect Daily", "Demo & Improve"]
    ],
    "kanban": [
      "flow",
      "Kanban Pull Workflow with WIP Limits",
      ["To Do", "In Progress (WIP Cap)", "In Review", "Done"],
      ["Pull on Capacity", "Prevent Overload", "Expose Bottlenecks"]
    ],

    // === emerging (3) ===
    "blockchain": [
      "flow",
      "Blockchain Cryptographic Hash-Chained Ledger",
      ["Verify Transactions", "Build Merkle Root", "Link Prev Block Hash", "Reach Consensus", "Append Across Nodes"],
      ["Check Signatures", "Form Block", "Tamper-Evident Chain", "Finalized Ledger"]
    ],
    "zero-knowledge-proof": [
      "sequence",
      "Zero-Knowledge Proof Verification Without Secret Disclosure",
      ["Prover (Holds Secret)", "Verifier (No Secret)"],
      [
        [0, 0, "Generate Mathematical Proof from Secret + Public Inputs"],
        [0, 1, "Send Proof Only (Secret Never Leaves Prover)"],
        [1, 1, "Verify Proof Quickly Against Public Key"],
        [1, 0, "Accept Statement Truth with Zero Leakage", "return"]
      ]
    ],
    "edge-computing": [
      "flow",
      "Edge Computing Low-Latency Local Processing",
      ["IoT Sensors / Cameras", "Edge Gateway / Device", "Real-Time Local Action", "Sync Aggregates to Cloud"],
      ["Raw Telemetry", "Millisecond Inference", "Reduce WAN Bandwidth"]
    ],

    // === strategy (3) ===
    "digital-transformation": [
      "flow",
      "Three Stages of Digital Transformation (DX)",
      ["Digitization", "Digitalization", "Digital Transformation"],
      ["Automate Workflows", "Reinvent Value & Models"]
    ],
    "pdca-cycle": [
      "flow",
      "PDCA Continuous Improvement Loop",
      ["Plan (Set Goals)", "Do (Execute)", "Check (Measure KPIs)", "Act (Standardize)"],
      ["Execute Plan", "Measure Variance", "Standardize & Iterate"]
    ],
    "enterprise-architecture": [
      "flow",
      "Enterprise Architecture Four Core Domains",
      ["Business (BA)", "Data (DA)", "Application (AA)", "Technology (TA)"],
      ["Define Data Assets", "Design App Capabilities", "Standardize Infra"]
    ],

    // === software (4) ===
    "sw-claude-code": [
      "sequence",
      "Claude Code Agentic Terminal Engineering Loop",
      ["Developer (CLI)", "Claude Model", "Local Tools (Edit/Shell)"],
      [
        [0, 1, "Describe Bug Fix or Feature Request"],
        [1, 2, "Search Codebase & Read Relevant Files"],
        [2, 1, "Return File Context", "return"],
        [1, 2, "Apply Targeted Edits & Run Test Suite"],
        [2, 1, "Return Test Output (Iterate if Failing)", "return"],
        [1, 0, "Report Verified Summary & Diff", "return"]
      ]
    ],
    "sw-docker-engine": [
      "flow",
      "Docker Engine Component Stack",
      ["Docker CLI", "dockerd Daemon", "containerd", "runc (OCI Runtime)", "Isolated Container"],
      ["REST API Call", "Image & Lifecycle", "OCI Bundle", "Namespaces & cgroups"]
    ],
    "sw-kubernetes": [
      "sequence",
      "Kubernetes Automated Self-Healing Across Nodes",
      ["Control Plane", "Node A (Failed)", "Node B (Healthy)"],
      [
        [1, 0, "Heartbeat Lost (Node Marked NotReady)"],
        [0, 0, "Detect Missing Replicas & Reschedule"],
        [0, 2, "Instruct Node B kubelet to Launch Replacement Pod"],
        [2, 0, "New Pod Ready & Service Endpoints Updated", "return"]
      ]
    ],
    "sw-apache-kafka": [
      "sequence",
      "Apache Kafka Partitioned Streaming & Consumer Groups",
      ["Producers", "Kafka Brokers (Partitions)", "Consumer Group"],
      [
        [0, 1, "Append Keyed Events to Target Partitions"],
        [1, 1, "Replicate Log Segments Across Followers"],
        [2, 1, "Consumers Pull Assigned Partitions in Parallel"],
        [2, 1, "Commit Processed Offsets (Replayable Anytime)"]
      ]
    ]
  };
})();
