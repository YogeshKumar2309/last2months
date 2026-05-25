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
  // MONTH 1: RDBMS + SQL DEEP DIVE
  // ============================================================

  // WEEK 1: RDBMS Fundamentals + Data Modeling
  {
    id: 1,
    title: "RDBMS Fundamentals & Data Modeling",
    month: 1,
    days: [
      {
        id: "w1d1",
        label: "Day 1–2",
        subtitle: "RDBMS Core Concepts",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "rdbms-1",
            text: "RDBMS Architecture",
            depth: "master",
            subtopics: [
              {
                id: "r-1",
                text: "What is RDBMS — history, evolution, why relational model",
              },
              {
                id: "r-2",
                text: "Tables, Rows, Columns — structure and terminology",
              },
              {
                id: "r-3",
                text: "Schemas vs Databases — logical organization",
              },
              {
                id: "r-4",
                text: "Data Integrity — entity, referential, domain integrity",
              },
              {
                id: "r-5",
                text: "Primary Key — single vs composite, natural vs surrogate",
              },
              {
                id: "r-6",
                text: "Foreign Key — establishing relationships, ON DELETE CASCADE, ON DELETE SET NULL, ON DELETE RESTRICT",
              },
              {
                id: "r-7",
                text: "Candidate Key vs Alternate Key vs Super Key",
              },
              {
                id: "r-8",
                text: "Unique Constraints vs Primary Key differences",
              },
              {
                id: "r-9",
                text: "Check Constraints — data validation at database level",
              },
              { id: "r-10", text: "Default Constraints — automatic values" },
            ],
          },
          {
            id: "rdbms-2",
            text: "Relationships & Cardinality",
            depth: "master",
            subtopics: [
              {
                id: "r-11",
                text: "One-to-One — when to use (user profile, settings)",
              },
              { id: "r-12", text: "One-to-Many — most common (user → posts)" },
              {
                id: "r-13",
                text: "Many-to-Many — junction table, composite keys",
              },
              { id: "r-14", text: "Cardinality ratios — 1:1, 1:N, M:N" },
              {
                id: "r-15",
                text: "Optionality — mandatory vs optional relationships",
              },
              {
                id: "r-16",
                text: "Self-referencing relationships — employee-manager hierarchy",
              },
            ],
          },
          {
            id: "rdbms-3",
            text: "ERD Design",
            depth: "master",
            subtopics: [
              { id: "r-17", text: "Entity — strong vs weak entities" },
              {
                id: "r-18",
                text: "Attributes — simple, composite, derived, multi-valued",
              },
              {
                id: "r-19",
                text: "Crow's Foot notation — symbols for cardinality",
              },
              { id: "r-20", text: "Chen notation vs UML vs Crow's Foot" },
              { id: "r-21", text: "Converting ERD to actual tables" },
              {
                id: "r-22",
                text: "Tools — draw.io, dbdiagram.io, Drizzle Studio",
              },
            ],
          },
        ],
      },
      {
        id: "w1d2",
        label: "Day 3–4",
        subtitle: "Normalization Deep Dive",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "norm-1",
            text: "Normalization Forms 1NF to 3NF",
            depth: "master",
            subtopics: [
              {
                id: "n-1",
                text: "Why Normalize — eliminate redundancy, avoid anomalies",
              },
              {
                id: "n-2",
                text: "Update Anomaly — inconsistent data on update",
              },
              {
                id: "n-3",
                text: "Insert Anomaly — cannot insert without existing data",
              },
              { id: "n-4", text: "Delete Anomaly — losing data when deleting" },
              { id: "n-5", text: "1NF — atomic values, no repeating groups" },
              {
                id: "n-6",
                text: "2NF — no partial dependency on composite key",
              },
              { id: "n-7", text: "3NF — no transitive dependency" },
              {
                id: "n-8",
                text: "BCNF — stronger than 3NF, every determinant is a candidate key",
              },
              { id: "n-9", text: "4NF — no multi-valued dependencies" },
              {
                id: "n-10",
                text: "5NF — join dependency, lossless decomposition",
              },
              {
                id: "n-11",
                text: "Denormalization — when and why (performance vs purity)",
              },
              {
                id: "n-12",
                text: "Practical normalization examples — step by step",
              },
            ],
          },
        ],
      },
      {
        id: "w1d3",
        label: "Day 5–6",
        subtitle: "Advanced Data Modeling",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "model-1",
            text: "Advanced Modeling Patterns",
            depth: "deep",
            subtopics: [
              {
                id: "m-1",
                text: "Single Table Inheritance — all types in one table",
              },
              {
                id: "m-2",
                text: "Class Table Inheritance — separate tables per type",
              },
              {
                id: "m-3",
                text: "Concrete Table Inheritance — each type has own table",
              },
              {
                id: "m-4",
                text: "Entity-Attribute-Value (EAV) — when to use (and avoid)",
              },
              {
                id: "m-5",
                text: "Slowly Changing Dimensions (SCD) — Type 0,1,2,3,4,6",
              },
              { id: "m-6", text: "Star Schema — fact and dimension tables" },
              { id: "m-7", text: "Snowflake Schema — normalized dimensions" },
              {
                id: "m-8",
                text: "Polymorphic Associations — anti-pattern and alternatives",
              },
            ],
          },
        ],
      },
      {
        id: "w1d4",
        label: "Day 7",
        subtitle: "Project — Database Design",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "proj-model",
            text: "Build: Complete Database Design",
            depth: "master",
            subtopics: [
              {
                id: "pm-1",
                text: "Design an e-commerce database from scratch",
              },
              { id: "pm-2", text: "Create ERD with relationships" },
              { id: "pm-3", text: "Normalize to 3NF" },
              { id: "pm-4", text: "Handle product variants and inventory" },
              { id: "pm-5", text: "Design for orders, payments, shipments" },
              { id: "pm-6", text: "Implement soft delete pattern" },
              { id: "pm-7", text: "Design audit logging tables" },
            ],
          },
        ],
      },
    ],
  },

  // WEEK 2: SQL JOINs + Subqueries Mastery
  {
    id: 2,
    title: "SQL JOINs & Subqueries Deep",
    month: 1,
    days: [
      {
        id: "w2d1",
        label: "Day 1–2",
        subtitle: "ALL JOIN Types with Examples",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "join-1",
            text: "INNER JOIN",
            depth: "master",
            subtopics: [
              {
                id: "j-1",
                text: "INNER JOIN syntax — SELECT * FROM A INNER JOIN B ON A.id = B.fk_id",
              },
              { id: "j-2", text: "Matching rows only — NULLs excluded" },
              {
                id: "j-3",
                text: "INNER JOIN with 3 tables — orders → customers → products",
              },
              { id: "j-4", text: "INNER JOIN with aliases for readability" },
              {
                id: "j-5",
                text: "INNER JOIN vs WHERE comma join (old syntax)",
              },
              { id: "j-6", text: "Performance of INNER JOIN" },
            ],
          },
          {
            id: "join-2",
            text: "LEFT JOIN & RIGHT JOIN",
            depth: "master",
            subtopics: [
              {
                id: "j-7",
                text: "LEFT JOIN — all left table rows, NULL for non-matching right",
              },
              {
                id: "j-8",
                text: "Finding orphan records — WHERE right_table.id IS NULL",
              },
              {
                id: "j-9",
                text: "LEFT JOIN with multiple conditions in ON vs WHERE",
              },
              {
                id: "j-10",
                text: "RIGHT JOIN — symmetric to LEFT JOIN (rarely used)",
              },
              { id: "j-11", text: "When to use LEFT JOIN vs INNER JOIN" },
            ],
          },
          {
            id: "join-3",
            text: "FULL OUTER JOIN & CROSS JOIN",
            depth: "master",
            subtopics: [
              {
                id: "j-12",
                text: "FULL OUTER JOIN — all rows from both tables",
              },
              {
                id: "j-13",
                text: "FULL OUTER JOIN use cases — merging two systems",
              },
              { id: "j-14", text: "CROSS JOIN — Cartesian product" },
              {
                id: "j-15",
                text: "CROSS JOIN use cases — generating test data, combinations",
              },
              {
                id: "j-16",
                text: "CROSS JOIN with WHERE filter (same as INNER JOIN)",
              },
            ],
          },
          {
            id: "join-4",
            text: "SELF JOIN & NATURAL JOIN",
            depth: "master",
            subtopics: [
              { id: "j-17", text: "SELF JOIN — table joined with itself" },
              { id: "j-18", text: "Employee-manager hierarchy with SELF JOIN" },
              { id: "j-19", text: "Finding duplicates with SELF JOIN" },
              {
                id: "j-20",
                text: "NATURAL JOIN — automatic join on same column names",
              },
              { id: "j-21", text: "Why avoid NATURAL JOIN in production" },
            ],
          },
          {
            id: "join-5",
            text: "Multiple JOINs & Advanced Patterns",
            depth: "master",
            subtopics: [
              { id: "j-22", text: "Joining 4+ tables — order matters" },
              { id: "j-23", text: "Combining INNER and LEFT JOINs together" },
              {
                id: "j-24",
                text: "Join on multiple columns — ON A.col1 = B.col1 AND A.col2 = B.col2",
              },
              {
                id: "j-25",
                text: "Non-equi JOINs — ON A.price > B.min_price AND A.price < B.max_price",
              },
              { id: "j-26", text: "Join with BETWEEN operator" },
              { id: "j-27", text: "Join with complex conditions" },
            ],
          },
        ],
      },
      {
        id: "w2d2",
        label: "Day 3–4",
        subtitle: "Subqueries Mastery",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "sub-1",
            text: "Scalar & Row Subqueries",
            depth: "master",
            subtopics: [
              {
                id: "s-1",
                text: "Scalar subquery — returns one value, used in SELECT or WHERE",
              },
              {
                id: "s-2",
                text: "Scalar subquery in SELECT — calculate derived column",
              },
              {
                id: "s-3",
                text: "Scalar subquery in WHERE — filter by aggregate",
              },
              {
                id: "s-4",
                text: "Row subquery — returns single row with multiple columns",
              },
              {
                id: "s-5",
                text: "Row constructor comparison — WHERE (col1, col2) = (SELECT ...)",
              },
            ],
          },
          {
            id: "sub-2",
            text: "Table Subqueries (Derived Tables)",
            depth: "master",
            subtopics: [
              {
                id: "s-6",
                text: "Derived table in FROM clause — must have alias",
              },
              { id: "s-7", text: "Derived tables for pre-aggregation" },
              {
                id: "s-8",
                text: "Derived tables with LIMIT for top-N per group",
              },
              {
                id: "s-9",
                text: "LATERAL subquery — correlated derived tables (PostgreSQL)",
              },
            ],
          },
          {
            id: "sub-3",
            text: "Correlated Subqueries",
            depth: "master",
            subtopics: [
              {
                id: "s-10",
                text: "What is correlated subquery — references outer query",
              },
              {
                id: "s-11",
                text: "Correlated subquery execution — runs once per outer row",
              },
              { id: "s-12", text: "EXISTS vs IN — performance, NULL handling" },
              { id: "s-13", text: "NOT EXISTS vs NOT IN — NULL trap" },
              {
                id: "s-14",
                text: "Correlated subquery for row-wise comparisons",
              },
              { id: "s-15", text: "Optimizing correlated subqueries" },
            ],
          },
          {
            id: "sub-4",
            text: "ANY, ALL, SOME Operators",
            depth: "master",
            subtopics: [
              {
                id: "s-16",
                text: "ANY operator — greater than any value in list",
              },
              { id: "s-17", text: "ALL operator — greater than all values" },
              { id: "s-18", text: "SOME operator — same as ANY" },
              { id: "s-19", text: "= ANY (subquery) vs IN (subquery)" },
              { id: "s-20", text: "> ALL (subquery) vs > (SELECT MAX(...))" },
            ],
          },
        ],
      },
      {
        id: "w2d3",
        label: "Day 5–6",
        subtitle: "CTEs (Common Table Expressions) Deep",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "cte-1",
            text: "Basic CTEs",
            depth: "master",
            subtopics: [
              {
                id: "c-1",
                text: "CTE syntax — WITH cte_name AS (SELECT ...) SELECT * FROM cte_name",
              },
              {
                id: "c-2",
                text: "CTEs for code organization — complex queries into readable parts",
              },
              { id: "c-3", text: "Multiple CTEs in single query" },
              {
                id: "c-4",
                text: "CTE vs subquery vs temp table — performance comparison",
              },
              {
                id: "c-5",
                text: "Materialized vs non-materialized CTEs (PostgreSQL)",
              },
              { id: "c-6", text: "CTE for window function chaining" },
            ],
          },
          {
            id: "cte-2",
            text: "Recursive CTEs",
            depth: "master",
            subtopics: [
              { id: "c-7", text: "Recursive CTE syntax — WITH RECURSIVE" },
              { id: "c-8", text: "Anchor member — initial query" },
              { id: "c-9", text: "Recursive member — references itself" },
              {
                id: "c-10",
                text: "Termination condition — UNION ALL stops at empty set",
              },
              {
                id: "c-11",
                text: "Hierarchy traversal — employee-manager tree",
              },
              { id: "c-12", text: "Category tree with depth calculation" },
              { id: "c-13", text: "Bill of Materials (BOM) explosion" },
              {
                id: "c-14",
                text: "Graph traversal — path finding, cycles detection",
              },
              {
                id: "c-15",
                text: "Recursive CTE for generating number series",
              },
              { id: "c-16", text: "Recursive CTE for date ranges" },
            ],
          },
        ],
      },
      {
        id: "w2d4",
        label: "Day 7",
        subtitle: "Project — Complex Joins & CTEs",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "proj-join",
            text: "Build: Advanced SQL Queries",
            depth: "master",
            subtopics: [
              {
                id: "pj-1",
                text: "Write 10 different JOIN queries on e-commerce schema",
              },
              {
                id: "pj-2",
                text: "Find employees hierarchy using recursive CTE",
              },
              { id: "pj-3", text: "Build category tree with level and path" },
              {
                id: "pj-4",
                text: "Implement nested comments using recursive CTE",
              },
              {
                id: "pj-5",
                text: "Use CTE to simplify complex reporting query",
              },
            ],
          },
        ],
      },
    ],
  },

  // WEEK 3: Window Functions + Aggregations
  {
    id: 3,
    title: "Window Functions & Aggregations Deep",
    month: 1,
    days: [
      {
        id: "w3d1",
        label: "Day 1–2",
        subtitle: "Window Functions Complete",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "win-1",
            text: "Ranking Functions",
            depth: "master",
            subtopics: [
              {
                id: "w-1",
                text: "ROW_NUMBER() — unique sequential numbering per partition",
              },
              {
                id: "w-2",
                text: "RANK() — same rank for ties, gaps in sequence",
              },
              { id: "w-3", text: "DENSE_RANK() — same rank for ties, no gaps" },
              { id: "w-4", text: "NTILE(n) — distribute rows into n buckets" },
              {
                id: "w-5",
                text: "PERCENT_RANK() — relative rank of row (0 to 1)",
              },
              { id: "w-6", text: "CUME_DIST() — cumulative distribution" },
            ],
          },
          {
            id: "win-2",
            text: "Value Functions (LAG, LEAD, FIRST_VALUE, LAST_VALUE)",
            depth: "master",
            subtopics: [
              { id: "w-7", text: "LAG() — access previous row's value" },
              { id: "w-8", text: "LEAD() — access next row's value" },
              { id: "w-9", text: "LAG with offset — LAG(col, 2)" },
              {
                id: "w-10",
                text: "LAG with default value — LAG(col, 1, 'N/A')",
              },
              {
                id: "w-11",
                text: "FIRST_VALUE() — first value in window frame",
              },
              {
                id: "w-12",
                text: "LAST_VALUE() — last value in window frame (default frame matters!)",
              },
              { id: "w-13", text: "NTH_VALUE() — nth value in window" },
            ],
          },
          {
            id: "win-3",
            text: "Aggregate Window Functions",
            depth: "master",
            subtopics: [
              { id: "w-14", text: "SUM() OVER() — running total" },
              { id: "w-15", text: "AVG() OVER() — moving average" },
              { id: "w-16", text: "COUNT() OVER() — running count" },
              { id: "w-17", text: "MIN() OVER() — running minimum" },
              { id: "w-18", text: "MAX() OVER() — running maximum" },
            ],
          },
        ],
      },
      {
        id: "w3d2",
        label: "Day 3–4",
        subtitle: "PARTITION BY, ORDER BY, Frame Clause",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "win-4",
            text: "PARTITION BY & ORDER BY",
            depth: "master",
            subtopics: [
              { id: "w-19", text: "PARTITION BY — reset window per group" },
              { id: "w-20", text: "Multiple PARTITION BY columns" },
              {
                id: "w-21",
                text: "ORDER BY inside OVER — defines frame default",
              },
              {
                id: "w-22",
                text: "PARTITION BY without ORDER BY — whole partition is single frame",
              },
            ],
          },
          {
            id: "win-5",
            text: "Frame Clause",
            depth: "master",
            subtopics: [
              {
                id: "w-23",
                text: "Frame clause syntax — ROWS BETWEEN start AND end",
              },
              {
                id: "w-24",
                text: "UNBOUNDED PRECEDING — from start of partition",
              },
              { id: "w-25", text: "UNBOUNDED FOLLOWING — to end of partition" },
              { id: "w-26", text: "CURRENT ROW — current row only" },
              { id: "w-27", text: "n PRECEDING — n rows before current" },
              { id: "w-28", text: "n FOLLOWING — n rows after current" },
              { id: "w-29", text: "ROWS vs RANGE — row-based vs value-based" },
              {
                id: "w-30",
                text: "Default frame — RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
              },
            ],
          },
        ],
      },
      {
        id: "w3d3",
        label: "Day 5–6",
        subtitle: "Aggregations & Grouping Sets",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "agg-1",
            text: "GROUP BY & HAVING",
            depth: "master",
            subtopics: [
              { id: "a-1", text: "GROUP BY — grouping rows by column values" },
              { id: "a-2", text: "GROUP BY multiple columns" },
              {
                id: "a-3",
                text: "Aggregate functions — COUNT, SUM, AVG, MIN, MAX, STRING_AGG, ARRAY_AGG",
              },
              {
                id: "a-4",
                text: "HAVING — filter after aggregation (vs WHERE)",
              },
              { id: "a-5", text: "GROUP BY with JOINs" },
              { id: "a-6", text: "GROUP BY with DISTINCT" },
            ],
          },
          {
            id: "agg-2",
            text: "ROLLUP, CUBE, GROUPING SETS",
            depth: "master",
            subtopics: [
              {
                id: "a-7",
                text: "ROLLUP — subtotals + grand total in hierarchy",
              },
              { id: "a-8", text: "CUBE — all dimension combinations" },
              { id: "a-9", text: "GROUPING SETS — custom aggregation sets" },
              {
                id: "a-10",
                text: "GROUPING() function — identify NULL from aggregation vs actual NULL",
              },
            ],
          },
          {
            id: "agg-3",
            text: "Set Operations",
            depth: "master",
            subtopics: [
              { id: "a-11", text: "UNION — combine, remove duplicates" },
              {
                id: "a-12",
                text: "UNION ALL — combine, keep duplicates (faster)",
              },
              { id: "a-13", text: "INTERSECT — common rows from both queries" },
              { id: "a-14", text: "EXCEPT — rows in first but not in second" },
            ],
          },
        ],
      },
      {
        id: "w3d4",
        label: "Day 7",
        subtitle: "Project — Analytics Queries",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "proj-win",
            text: "Build: Sales Analytics Dashboard",
            depth: "master",
            subtopics: [
              { id: "pw-1", text: "Running total of sales per month" },
              { id: "pw-2", text: "Moving 7-day average of orders" },
              { id: "pw-3", text: "Rank products by sales per category" },
              { id: "pw-4", text: "Year-over-year growth calculation" },
              { id: "pw-5", text: "Rollup for multi-level totals" },
            ],
          },
        ],
      },
    ],
  },

  // WEEK 4: Indexes + Query Optimization Deep
  {
    id: 4,
    title: "Indexes & Query Optimization Deep",
    month: 1,
    days: [
      {
        id: "w4d1",
        label: "Day 1–2",
        subtitle: "Index Types Deep Dive",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "idx-1",
            text: "B-tree & Hash Indexes",
            depth: "master",
            subtopics: [
              {
                id: "ix-1",
                text: "B-tree index — how it works, balanced tree structure",
              },
              {
                id: "ix-2",
                text: "B-tree time complexity — O(log n) for search/insert/delete",
              },
              {
                id: "ix-3",
                text: "B-tree use cases — range queries, equality, ORDER BY",
              },
              { id: "ix-4", text: "Hash index — how it works, hash function" },
              {
                id: "ix-5",
                text: "Hash index — equality only, no range queries",
              },
              { id: "ix-6", text: "Hash index performance — O(1) lookups" },
              { id: "ix-7", text: "When to use Hash vs B-tree" },
            ],
          },
          {
            id: "idx-2",
            text: "GIN, GiST, BRIN Indexes",
            depth: "deep",
            subtopics: [
              {
                id: "ix-8",
                text: "GIN (Generalized Inverted Index) — full text search, arrays, JSONB",
              },
              { id: "ix-9", text: "GIN index for full text search — tsvector" },
              {
                id: "ix-10",
                text: "GIN index for JSONB — jsonb_path_ops, jsonb_ops",
              },
              {
                id: "ix-11",
                text: "GiST (Generalized Search Tree) — geometric data, nearest neighbor",
              },
              {
                id: "ix-12",
                text: "BRIN (Block Range Index) — large tables with physical ordering",
              },
              {
                id: "ix-13",
                text: "BRIN storage — tiny index size, pages_per_range parameter",
              },
            ],
          },
          {
            id: "idx-3",
            text: "Partial, Expression, Covering Indexes",
            depth: "master",
            subtopics: [
              {
                id: "ix-14",
                text: "Partial index — CREATE INDEX ... WHERE condition",
              },
              {
                id: "ix-15",
                text: "Partial index use cases — active records only, soft delete filtering",
              },
              {
                id: "ix-16",
                text: "Expression index — index on LOWER(email), DATE(created_at)",
              },
              {
                id: "ix-17",
                text: "Expression index for case-insensitive search",
              },
              {
                id: "ix-18",
                text: "Covering index — INCLUDE clause (PostgreSQL)",
              },
              { id: "ix-19", text: "Index-only scans — no heap access needed" },
            ],
          },
        ],
      },
      {
        id: "w4d2",
        label: "Day 3–4",
        subtitle: "Composite Indexes & Optimization",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "idx-4",
            text: "Composite Indexes",
            depth: "master",
            subtopics: [
              {
                id: "ix-20",
                text: "Composite index — multiple columns in single index",
              },
              {
                id: "ix-21",
                text: "Leftmost prefix rule — index on (a,b,c) works for a, (a,b), (a,b,c)",
              },
              {
                id: "ix-22",
                text: "Column order — equality first, range last",
              },
              {
                id: "ix-23",
                text: "Composite index selectivity — most selective columns first",
              },
              {
                id: "ix-24",
                text: "Multiple indexes vs composite index — AND vs OR queries",
              },
              {
                id: "ix-25",
                text: "Composite index covering multiple queries",
              },
            ],
          },
          {
            id: "idx-5",
            text: "Query Optimization Techniques",
            depth: "master",
            subtopics: [
              {
                id: "ix-26",
                text: "Avoid SELECT * — select only needed columns",
              },
              {
                id: "ix-27",
                text: "Avoid functions on indexed columns in WHERE",
              },
              {
                id: "ix-28",
                text: "Use EXISTS instead of IN for large subqueries",
              },
              {
                id: "ix-29",
                text: "Avoid OR on different columns — use UNION ALL",
              },
              {
                id: "ix-30",
                text: "Avoid leading wildcard in LIKE — 'abc%' is indexable, '%abc' is not",
              },
              { id: "ix-31", text: "Use LIMIT for pagination" },
              {
                id: "ix-32",
                text: "Batch inserts — multiple rows in single INSERT",
              },
            ],
          },
        ],
      },
      {
        id: "w4d3",
        label: "Day 5–6",
        subtitle: "EXPLAIN ANALYZE Mastery",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "ex-1",
            text: "Reading Query Plans",
            depth: "master",
            subtopics: [
              {
                id: "ex-1",
                text: "EXPLAIN vs EXPLAIN ANALYZE — plan vs actual execution",
              },
              { id: "ex-2", text: "Seq Scan — scanning entire table" },
              { id: "ex-3", text: "Index Scan — using index to find rows" },
              {
                id: "ex-4",
                text: "Index Only Scan — all columns in index, no heap access",
              },
              {
                id: "ex-5",
                text: "Bitmap Heap Scan — combining multiple index scans",
              },
              {
                id: "ex-6",
                text: "Bitmap Index Scan — building bitmap from index",
              },
            ],
          },
          {
            id: "ex-2",
            text: "Join Strategies",
            depth: "master",
            subtopics: [
              {
                id: "ex-7",
                text: "Nested Loop Join — for small tables, index on inner table",
              },
              {
                id: "ex-8",
                text: "Hash Join — for larger tables, builds hash table",
              },
              { id: "ex-9", text: "Merge Join — for pre-sorted data" },
              { id: "ex-10", text: "When each join strategy is chosen" },
            ],
          },
          {
            id: "ex-3",
            text: "Plan Analysis",
            depth: "master",
            subtopics: [
              {
                id: "ex-11",
                text: "Cost estimates — startup cost vs total cost",
              },
              {
                id: "ex-12",
                text: "Actual rows vs estimated rows — statistics problem",
              },
              { id: "ex-13", text: "ANALYZE — update table statistics" },
              { id: "ex-14", text: "Buffers — cache hit/miss analysis" },
              { id: "ex-15", text: "Timing — actual execution time" },
            ],
          },
        ],
      },
      {
        id: "w4d4",
        label: "Day 7",
        subtitle: "Project — Query Optimization",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "proj-opt",
            text: "Build: Optimize Slow Queries",
            depth: "master",
            subtopics: [
              {
                id: "po-1",
                text: "Find slow queries using pg_stat_statements",
              },
              { id: "po-2", text: "Run EXPLAIN ANALYZE on slow queries" },
              { id: "po-3", text: "Add appropriate indexes based on plan" },
              { id: "po-4", text: "Rewrite queries for better performance" },
              { id: "po-5", text: "Compare before/after performance" },
            ],
          },
        ],
      },
    ],
  },

  // WEEK 5: Transactions + ACID + Locking Deep
  {
    id: 5,
    title: "Transactions, ACID & Locking Deep",
    month: 2,
    days: [
      {
        id: "w5d1",
        label: "Day 1–2",
        subtitle: "ACID Properties Deep",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "acid-1",
            text: "Atomicity & Consistency",
            depth: "master",
            subtopics: [
              {
                id: "ac-1",
                text: "Atomicity — all or nothing, rollback on failure",
              },
              {
                id: "ac-2",
                text: "Transaction log (WAL — Write-Ahead Logging)",
              },
              {
                id: "ac-3",
                text: "Consistency — constraints, triggers, valid state",
              },
              { id: "ac-4", text: "Application vs Database consistency" },
            ],
          },
          {
            id: "acid-2",
            text: "Isolation Levels Deep",
            depth: "master",
            subtopics: [
              { id: "ac-5", text: "Dirty Read — reading uncommitted data" },
              {
                id: "ac-6",
                text: "Non-repeatable Read — same row different values",
              },
              { id: "ac-7", text: "Phantom Read — new rows appearing" },
              {
                id: "ac-8",
                text: "Serialization Anomaly — interaction of concurrent transactions",
              },
              { id: "ac-9", text: "Read Uncommitted — all anomalies possible" },
              {
                id: "ac-10",
                text: "Read Committed — no dirty reads (PostgreSQL default)",
              },
              {
                id: "ac-11",
                text: "Repeatable Read — no dirty/non-repeatable reads",
              },
              {
                id: "ac-12",
                text: "Serializable — strongest isolation, prevents phantoms",
              },
              { id: "ac-13", text: "SET TRANSACTION ISOLATION LEVEL syntax" },
            ],
          },
          {
            id: "acid-3",
            text: "Durability",
            depth: "master",
            subtopics: [
              {
                id: "ac-14",
                text: "Durability — committed data survives crash",
              },
              { id: "ac-15", text: "WAL (Write-Ahead Logging) — fsync" },
              { id: "ac-16", text: "Synchronous vs Asynchronous commit" },
              {
                id: "ac-17",
                text: "fsync settings — performance vs durability tradeoff",
              },
            ],
          },
        ],
      },
      {
        id: "w5d2",
        label: "Day 3–4",
        subtitle: "Locking Deep Dive",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "lock-1",
            text: "Row & Table Locks",
            depth: "master",
            subtopics: [
              { id: "lk-1", text: "Row-level locks — MVCC in PostgreSQL" },
              {
                id: "lk-2",
                text: "Table-level locks — ACCESS SHARE, ROW SHARE, ROW EXCLUSIVE",
              },
              {
                id: "lk-3",
                text: "Advisory locks — application-level locking",
              },
              { id: "lk-4", text: "Lock modes — shared vs exclusive" },
            ],
          },
          {
            id: "lock-2",
            text: "SELECT FOR UPDATE & SKIP LOCKED",
            depth: "master",
            subtopics: [
              { id: "lk-5", text: "SELECT FOR UPDATE — lock rows for update" },
              { id: "lk-6", text: "SELECT FOR NO KEY UPDATE" },
              { id: "lk-7", text: "SELECT FOR SHARE — shared lock" },
              { id: "lk-8", text: "SELECT FOR KEY SHARE" },
              { id: "lk-9", text: "NOWAIT option — fail instead of wait" },
              {
                id: "lk-10",
                text: "SKIP LOCKED — skip locked rows (queue implementation)",
              },
            ],
          },
          {
            id: "lock-3",
            text: "Deadlocks",
            depth: "master",
            subtopics: [
              {
                id: "lk-11",
                text: "What is a deadlock — two transactions wait on each other",
              },
              {
                id: "lk-12",
                text: "Deadlock detection — PostgreSQL detects and rolls back",
              },
              {
                id: "lk-13",
                text: "Deadlock prevention — consistent lock ordering",
              },
              { id: "lk-14", text: "Reducing deadlock probability" },
            ],
          },
        ],
      },
      {
        id: "w5d3",
        label: "Day 5–6",
        subtitle: "Transaction Patterns",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "tx-1",
            text: "Transaction Best Practices",
            depth: "master",
            subtopics: [
              { id: "tx-1", text: "Keep transactions short" },
              { id: "tx-2", text: "Avoid user input inside transaction" },
              { id: "tx-3", text: "Handle deadlocks with retry logic" },
              { id: "tx-4", text: "Use appropriate isolation level" },
              { id: "tx-5", text: "Savepoints for partial rollback" },
            ],
          },
        ],
      },
      {
        id: "w5d4",
        label: "Day 7",
        subtitle: "Project — Transaction Handling",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "proj-tx",
            text: "Build: Banking Transaction System",
            depth: "master",
            subtopics: [
              { id: "pt-1", text: "Transfer money between accounts (atomic)" },
              {
                id: "pt-2",
                text: "Handle concurrent transfers with SELECT FOR UPDATE",
              },
              { id: "pt-3", text: "Implement deadlock retry logic" },
              { id: "pt-4", text: "Audit logging within transaction" },
            ],
          },
        ],
      },
    ],
  },

  // WEEK 6: PostgreSQL Advanced Features
  {
    id: 6,
    title: "PostgreSQL Advanced Features",
    month: 2,
    days: [
      {
        id: "w6d1",
        label: "Day 1–2",
        subtitle: "JSONB, Arrays, Full Text Search",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "pg-1",
            text: "JSONB Deep Dive",
            depth: "deep",
            subtopics: [
              { id: "pgj-1", text: "JSON vs JSONB — storage differences" },
              { id: "pgj-2", text: "JSONB operators — ->, ->>, #>, #>>" },
              { id: "pgj-3", text: "JSONB containment — @>" },
              { id: "pgj-4", text: "JSONB existence — ? (key exists)" },
              { id: "pgj-5", text: "JSONB path queries — jsonb_path_exists" },
              {
                id: "pgj-6",
                text: "JSONB indexing — GIN with jsonb_ops, jsonb_path_ops",
              },
              {
                id: "pgj-7",
                text: "JSONB functions — jsonb_set, jsonb_build_object",
              },
            ],
          },
          {
            id: "pg-2",
            text: "Array Operations",
            depth: "deep",
            subtopics: [
              { id: "pga-1", text: "Array type — text[], integer[]" },
              {
                id: "pga-2",
                text: "Array operators — @> (contains), && (overlap), <@ (contained)",
              },
              {
                id: "pga-3",
                text: "Array functions — unnest, array_agg, array_length",
              },
              { id: "pga-4", text: "GIN index on arrays" },
            ],
          },
          {
            id: "pg-3",
            text: "Full Text Search",
            depth: "deep",
            subtopics: [
              { id: "pgf-1", text: "tsvector — document representation" },
              { id: "pgf-2", text: "tsquery — search query" },
              { id: "pgf-3", text: "to_tsvector() — function" },
              { id: "pgf-4", text: "to_tsquery() — function" },
              {
                id: "pgf-5",
                text: "Match operator — @@ (tsvector @@ tsquery)",
              },
              { id: "pgf-6", text: "Ranking — ts_rank(), ts_rank_cd()" },
              { id: "pgf-7", text: "GIN index for full text search" },
              {
                id: "pgf-8",
                text: "Dictionary support — stop words, stemming",
              },
            ],
          },
        ],
      },
      {
        id: "w6d2",
        label: "Day 3–4",
        subtitle: "Partitioning & Views",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "pg-4",
            text: "Table Partitioning",
            depth: "deep",
            subtopics: [
              { id: "pgp-1", text: "Range partitioning — by date ranges" },
              { id: "pgp-2", text: "List partitioning — by category" },
              { id: "pgp-3", text: "Hash partitioning — for distribution" },
              {
                id: "pgp-4",
                text: "Partition pruning — query only relevant partitions",
              },
              { id: "pgp-5", text: "Attach/detach partitions" },
              { id: "pgp-6", text: "Indexes on partitioned tables" },
            ],
          },
          {
            id: "pg-5",
            text: "Views & Materialized Views",
            depth: "master",
            subtopics: [
              { id: "pgv-1", text: "Views — virtual tables, security" },
              { id: "pgv-2", text: "Updatable views — with CHECK OPTION" },
              {
                id: "pgv-3",
                text: "Materialized views — cached query results",
              },
              { id: "pgv-4", text: "REFRESH MATERIALIZED VIEW — CONCURRENTLY" },
              { id: "pgv-5", text: "Index on materialized views" },
            ],
          },
        ],
      },
      {
        id: "w6d3",
        label: "Day 5–6",
        subtitle: "Connection Pooling & PgBouncer",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "pool-1",
            text: "Connection Pooling Deep",
            depth: "master",
            subtopics: [
              { id: "cp-1", text: "Why pooling — connection overhead" },
              {
                id: "cp-2",
                text: "pg Pool — configuration (max, idleTimeout)",
              },
              {
                id: "cp-3",
                text: "Pool sizing formula — (2*CPU) + disk factor",
              },
              { id: "cp-4", text: "PgBouncer — external pooler" },
              { id: "cp-5", text: "Session pooling vs transaction pooling" },
              { id: "cp-6", text: "PgBouncer configuration" },
            ],
          },
        ],
      },
      {
        id: "w6d4",
        label: "Day 7",
        subtitle: "Project — PostgreSQL Advanced",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "proj-pg",
            text: "Build: JSONB + Full Text Search API",
            depth: "master",
            subtopics: [
              { id: "ppg-1", text: "Store product attributes as JSONB" },
              { id: "ppg-2", text: "Query JSONB with indexes" },
              { id: "ppg-3", text: "Implement full text search on products" },
              { id: "ppg-4", text: "Create partitioned orders table by month" },
              { id: "ppg-5", text: "Materialized view for daily sales" },
            ],
          },
        ],
      },
    ],
  },

  // WEEK 7: Drizzle ORM Deep (Complete)
  {
    id: 7,
    title: "Drizzle ORM Complete Deep",
    month: 2,
    days: [
      {
        id: "w7d1",
        label: "Day 1–2",
        subtitle: "Drizzle Schema & Migrations",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "dz-1",
            text: "Drizzle Schema Definition",
            depth: "master",
            subtopics: [
              { id: "dz-1", text: "pgTable() — defining tables" },
              {
                id: "dz-2",
                text: "Column types — serial, pgSerial, text, varchar, integer, real, numeric",
              },
              { id: "dz-3", text: "Date/time — timestamp, date, time" },
              { id: "dz-4", text: "Boolean, jsonb, uuid, array" },
              {
                id: "dz-5",
                text: "Constraints — primaryKey, notNull, default, unique",
              },
              { id: "dz-6", text: "Foreign keys — references()" },
              { id: "dz-7", text: "Enums — pgEnum()" },
              { id: "dz-8", text: "Indexes — index(), uniqueIndex()" },
              {
                id: "dz-9",
                text: "Infer types — InferSelectModel, InferInsertModel",
              },
            ],
          },
          {
            id: "dz-2",
            text: "Relations",
            depth: "master",
            subtopics: [
              { id: "dz-10", text: "relations() function" },
              { id: "dz-11", text: "one-to-many — one: true, many: true" },
              { id: "dz-12", text: "many-to-many — via junction table" },
              { id: "dz-13", text: "one-to-one — references" },
              { id: "dz-14", text: "Relation names — fields, references" },
            ],
          },
          {
            id: "dz-3",
            text: "Drizzle Migrations",
            depth: "master",
            subtopics: [
              {
                id: "dz-15",
                text: "drizzle-kit generate — generate migration files",
              },
              { id: "dz-16", text: "drizzle-kit migrate — run migrations" },
              { id: "dz-17", text: "drizzle-kit push — push schema (dev)" },
              { id: "dz-18", text: "drizzle-kit studio — GUI browser" },
              { id: "dz-19", text: "Migration file structure — up/down" },
              { id: "dz-20", text: "Rollback migrations" },
            ],
          },
        ],
      },
      {
        id: "w7d2",
        label: "Day 3–4",
        subtitle: "Drizzle Queries",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "dz-4",
            text: "CRUD Operations",
            depth: "master",
            subtopics: [
              { id: "dz-21", text: "SELECT — db.select().from(table)" },
              {
                id: "dz-22",
                text: "SELECT with columns — .select({ id: table.id, name: table.name })",
              },
              {
                id: "dz-23",
                text: "WHERE — eq, ne, gt, lt, gte, lte, like, ilike",
              },
              {
                id: "dz-24",
                text: "WHERE advanced — inArray, notInArray, isNull, isNotNull",
              },
              { id: "dz-25", text: "AND/OR — and(), or(), not()" },
              { id: "dz-26", text: "INSERT — db.insert().values()" },
              { id: "dz-27", text: "INSERT with returning — .returning()" },
              { id: "dz-28", text: "UPDATE — db.update().set().where()" },
              { id: "dz-29", text: "DELETE — db.delete().where()" },
            ],
          },
          {
            id: "dz-5",
            text: "JOINs in Drizzle",
            depth: "master",
            subtopics: [
              { id: "dz-30", text: "innerJoin()" },
              { id: "dz-31", text: "leftJoin()" },
              { id: "dz-32", text: "rightJoin()" },
              { id: "dz-33", text: "fullJoin()" },
              { id: "dz-34", text: "Join conditions — on()" },
            ],
          },
          {
            id: "dz-6",
            text: "Eager Loading",
            depth: "master",
            subtopics: [
              { id: "dz-35", text: "with: { relation: true }" },
              {
                id: "dz-36",
                text: "Nested relations — with: { posts: { with: { comments: true } } }",
              },
              { id: "dz-37", text: "Filtering with relations" },
              { id: "dz-38", text: "Solving N+1 with eager loading" },
            ],
          },
        ],
      },
      {
        id: "w7d3",
        label: "Day 5–6",
        subtitle: "Drizzle Advanced",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "dz-7",
            text: "Advanced Queries",
            depth: "master",
            subtopics: [
              { id: "dz-39", text: "Aggregations — sql<number>`COUNT(*)`" },
              { id: "dz-40", text: "Raw SQL — sql`...`" },
              { id: "dz-41", text: "Order by — .orderBy(asc(), desc())" },
              { id: "dz-42", text: "Pagination — .limit(), .offset()" },
              { id: "dz-43", text: "Cursor pagination implementation" },
              { id: "dz-44", text: "Group by — .groupBy()" },
              { id: "dz-45", text: "Having — .having()" },
            ],
          },
          {
            id: "dz-8",
            text: "Transactions & Batch",
            depth: "master",
            subtopics: [
              { id: "dz-46", text: "db.transaction() — basic" },
              { id: "dz-47", text: "Nested transactions — savepoints" },
              { id: "dz-48", text: "Transaction isolation levels" },
              {
                id: "dz-49",
                text: "Batch API — multiple queries in one round trip",
              },
              { id: "dz-50", text: "Prepared statements" },
            ],
          },
          {
            id: "dz-9",
            text: "Zod Integration",
            depth: "master",
            subtopics: [
              {
                id: "dz-51",
                text: "zodSchema() — generate Zod schema from Drizzle",
              },
              { id: "dz-52", text: "Type-safe validation" },
              { id: "dz-53", text: "Custom refinements" },
            ],
          },
        ],
      },
      {
        id: "w7d4",
        label: "Day 7",
        subtitle: "Project — Complete Drizzle API",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "proj-dz",
            text: "Build: Production Blog API with Drizzle",
            depth: "master",
            subtopics: [
              {
                id: "pdz-1",
                text: "Complete schema — users, posts, comments, tags, categories",
              },
              { id: "pdz-2", text: "Migrations setup" },
              { id: "pdz-3", text: "All CRUD with validation" },
              { id: "pdz-4", text: "Eager loading for relations" },
              { id: "pdz-5", text: "Cursor pagination for posts" },
              { id: "pdz-6", text: "Transactions for creating post with tags" },
              { id: "pdz-7", text: "Full text search using raw SQL" },
            ],
          },
        ],
      },
    ],
  },

  // WEEK 8: Performance, Monitoring & Deployment
  {
    id: 8,
    title: "Performance, Monitoring & Best Practices",
    month: 2,
    days: [
      {
        id: "w8d1",
        label: "Day 1–2",
        subtitle: "Database Performance Tuning",
        startDay: 0,
        endDay: 1,
        tasks: [
          {
            id: "perf-1",
            text: "Performance Tuning",
            depth: "master",
            subtopics: [
              { id: "pf-1", text: "pg_stat_statements — query statistics" },
              { id: "pf-2", text: "Finding slow queries" },
              { id: "pf-3", text: "Vacuum and Analyze" },
              { id: "pf-4", text: "Autovacuum tuning" },
              { id: "pf-5", text: "Work memory (work_mem)" },
              { id: "pf-6", text: "Shared buffers" },
              { id: "pf-7", text: "Effective cache size" },
            ],
          },
        ],
      },
      {
        id: "w8d2",
        label: "Day 3–4",
        subtitle: "Drizzle Best Practices",
        startDay: 2,
        endDay: 3,
        tasks: [
          {
            id: "bp-1",
            text: "Drizzle Production Patterns",
            depth: "master",
            subtopics: [
              { id: "bp-1", text: "Repository pattern with Drizzle" },
              { id: "bp-2", text: "Service layer with dependency injection" },
              { id: "bp-3", text: "Connection pool management" },
              { id: "bp-4", text: "Error handling with typed errors" },
              { id: "bp-5", text: "Logging all queries in development" },
              { id: "bp-6", text: "Migration strategy for production" },
            ],
          },
        ],
      },
      {
        id: "w8d3",
        label: "Day 5–6",
        subtitle: "Interview Preparation",
        startDay: 4,
        endDay: 5,
        tasks: [
          {
            id: "int-1",
            text: "SQL Interview Questions",
            depth: "master",
            subtopics: [
              { id: "iq-1", text: "Write complex JOIN query" },
              { id: "iq-2", text: "Explain window function use case" },
              { id: "iq-3", text: "How to optimize slow query" },
              { id: "iq-4", text: "ACID explanation with example" },
              { id: "iq-5", text: "Index types and when to use" },
              { id: "iq-6", text: "N+1 problem solution" },
            ],
          },
        ],
      },
      {
        id: "w8d4",
        label: "Day 7",
        subtitle: "Final Project",
        startDay: 6,
        endDay: 6,
        tasks: [
          {
            id: "final",
            text: "Capstone: Complete E-commerce Backend",
            depth: "master",
            subtopics: [
              { id: "fin-1", text: "Database design (normalized to 3NF)" },
              { id: "fin-2", text: "Drizzle schema with all relations" },
              { id: "fin-3", text: "Optimized indexes" },
              { id: "fin-4", text: "Window functions for analytics" },
              { id: "fin-5", text: "Transactions for orders" },
              { id: "fin-6", text: "Full text search on products" },
              { id: "fin-7", text: "JSONB for product attributes" },
              { id: "fin-8", text: "Cursor pagination" },
              { id: "fin-9", text: "Complete TypeScript" },
            ],
          },
        ],
      },
    ],
  },
];
