---
title: Semantic Product Search Engine
order: 0
category: Team research project
card:
  art: search
  tagline: Natural-language search over 1.3M products
  description: >-
    Finds products from everyday queries, combining vector retrieval with
    filters read from the query.
  highlights:
    - Precision@10 of 0.89 vs 0.46 for BM25, on 10 queries
    - Embedding model fine-tuned on 6.5M query-product pairs
    - FLAN-T5-small reads price and rating filters from the query
  stack: [Python, Sentence Transformers, FAISS, FLAN-T5-small, Elasticsearch, PostgreSQL]
  role: Elasticsearch implementation and evaluation, dataset curation and benchmarking
status: published
featured: true
summary: >-
  An NLP-powered product discovery system designed to understand natural-language
  queries across a retail catalog of 1.3 million products. It combines
  transformer-based semantic representations, vector similarity retrieval and
  intelligent filter extraction to improve product relevance beyond conventional
  keyword matching.
tags:
  - Python
  - Sentence Transformers
  - all-MiniLM-L6-v2
  - FAISS
  - Google FLAN-T5-small
  - Elasticsearch / BM25
  - PostgreSQL
  - NLP
  - Vector Similarity Search
highlight:
  value: '0.89'
  comparison: '0.46'
  sample: 10 evaluation queries
  label: Precision@10, semantic system vs Elasticsearch BM25
  note: Mean score. The queries searched a catalog of 1.3 million products.

caseStudy:
  description: >-
    Case study: semantic search over 1.3 million retail products using Sentence
    Transformers, FAISS and FLAN-T5-small, benchmarked against Elasticsearch BM25.
  repository: https://github.com/emadsidd/Semantic-Search
  facts:
    - label: Context
      value: Team research project, developed with a faculty mentor.
    - label: My role
      value: Elasticsearch implementation and evaluation, sample dataset curation and benchmarking.
    - label: Catalog
      value: 1.3 million products in Cell Phones and Cell Phone Accessories.

  figures:
    system-architecture: architecture
    semantic-retrieval-pipeline: retrieval
    intelligent-filter-extraction: filter
    evaluation-and-benchmark-results: benchmark
    performance-and-engineering-trade-offs: latency
    technology-stack: stack
    source-code: repository

  architecture:
    caption: >-
      At query time, retrieval and filter extraction read the same query
      independently. Their outputs meet at the database.
    input:
      label: Natural-language query
    lanes:
      - title: Retrieval
        steps:
          - label: Sentence Transformer
            detail: Embeds the query
          - label: FAISS
            detail: Returns the 50 most similar products
      - title: Filter extraction
        steps:
          - label: FLAN-T5-small
            detail: Reads price, rating, review count and subcategory
    merge:
      - label: PostgreSQL
        detail: Applies the filters to the retrieved candidates
      - label: Refined product results

  retrieval:
    caption: Products are embedded ahead of time; only the query is embedded during a search.
    lanes:
      - title: Indexing
        steps:
          - label: Product catalog
            detail: 1.3 million items
          - label: Sentence Transformer
            detail: Product text to vectors
          - label: FAISS index
            detail: Stores the product vectors
      - title: Each search
        steps:
          - label: Cleaned query
            detail: Lowercased, markup and links removed
          - label: Sentence Transformer
            detail: Query to a normalized vector
          - label: Similarity search
            detail: Top 50 candidates

  filter:
    caption: One query from the project's filter tests, with the constraints the model extracted.
    query: >-
      I want an android phone with 256gb storage for under $500. It should have
      more than 4 stars and at least 100 reviews.
    filters:
      - field: Maximum price
        value: '500'
      - field: Minimum rating
        value: '4.0'
      - field: Minimum review count
        value: '100'
      - field: Subcategory
        value: Cell Phones
    remainder: >-
      "Android" and "256gb storage" have no filter field. Matching them is left to
      semantic similarity.

  benchmark:
    system: Semantic system
    baseline: Elasticsearch BM25
    primary:
      metric: Precision@10
      system: 0.89
      baseline: 0.46
    catalog: 1.3 million products
    supporting:
      - metric: Precision@20
        value: 0.89 vs 0.33
        note: Semantic system vs Elasticsearch BM25, on the same 10 queries.
      - metric: Execution time
        value: 0.90 to 1.27 s
        note: >-
          Per search, semantic system, on 10 separate test queries. M1 MacBook Air
          with 8 GB RAM, CPU only.
    scope: >-
      These figures describe this test only. Ten queries are a small sample, so
      they do not show that one approach is better in general, and timings from a
      single laptop say nothing about performance in production.
    queriesCaption: Precision@10 for each of the 10 evaluation queries.
    queries:
      - query: I am looking for a phone that has amoled display and 256gb storage
        system: 1.00
        baseline: 0.50
      - query: I need earbuds with noise cancellation
        system: 1.00
        baseline: 0.70
      - query: I want a car charger that can charge both my iPhone and my wife's android phone
        system: 0.90
        baseline: 0.40
      - query: I want a waterproof phone case for my iPhone 13 for underwater photography
        system: 1.00
        baseline: 0.50
      - query: I am looking for a phone that has foldable display
        system: 0.70
        baseline: 0.00
      - query: What's the best phone for gaming with 120hz refresh rate?
        system: 0.40
        baseline: 0.70
      - query: I work in construction so I want a phone that is rugged, can handle drops, and is dust and water resistant.
        system: 1.00
        baseline: 0.00
      - query: Show me a leather wallet phone case with RFID blocking for my iPhone 12
        system: 1.00
        baseline: 1.00
      - query: Show me a power bank for my iPhone 13. It should charge my phone quickly.
        system: 0.90
        baseline: 0.40
      - query: I want magsafe case for my iPhone 12 in black color
        system: 1.00
        baseline: 0.40
    sample:
      title: 10,000-product sample
      caption: >-
        Retrieval model alone on a sample of 10,000 products: 10 queries with 15
        relevant products each, without FAISS or filter extraction.
      columns: [P@10, R@10, P@20, R@20]
      system:
        name: Sentence Transformer
        values: [0.76, 0.51, 0.62, 0.83]
      baseline:
        name: Elasticsearch BM25
        values: [0.47, 0.31, 0.44, 0.58]

  latency:
    caption: >-
      Range across 10 test queries, separate from the evaluation set, on an M1
      MacBook Air with 8 GB RAM, running on the CPU.
    scale: 1.4
    stages:
      - label: Filter extraction
        min: 0.78
        max: 0.83
      - label: Query embedding and FAISS search
        min: 0.09
        max: 0.36
      - label: Database filtering
        min: 0.01
        max: 0.11
      - label: Total
        min: 0.90
        max: 1.27
        total: true

  stack:
    - group: Models
      items: [Sentence Transformers, all-MiniLM-L6-v2, Google FLAN-T5-small]
    - group: Retrieval
      items: [FAISS, Vector similarity search, Elasticsearch / BM25]
    - group: Data and language
      items: [Python, PostgreSQL, NLP]
---

## Project overview

Shoppers rarely describe a product the way its listing does. This project is a search system that accepts a sentence such as "I need earbuds with noise cancellation", retrieves products by meaning, and narrows them using constraints read from the same sentence.

It covers a catalog of 1.3 million products and pairs a fine-tuned embedding model with a vector index, a second model for filter extraction, and a keyword baseline to measure it against.

My work centered on that measurement: implementing and evaluating the Elasticsearch BM25 baseline, curating the sample dataset used to test precision and recall, and benchmarking keyword search against semantic retrieval, with a working understanding of the complete retrieval architecture.

## Problem and motivation

Keyword search matches words. It works well when a query already uses the vocabulary of the listing, and struggles when a shopper describes a need instead.

One evaluation query shows the gap: "I work in construction so I want a phone that is rugged, can handle drops, and is dust and water resistant." Elasticsearch BM25 scored a Precision@10 of 0.00 on it. The semantic system scored 1.00.

Sentences also carry hard constraints. "Under $500" or "at least 100 reviews" are conditions a product either meets or does not, and text similarity alone does not enforce them.

## System architecture

The design separates two questions. Retrieval decides what is relevant. Filtering decides what qualifies.

In the demonstration application the filter model runs first and the vector search second, but neither depends on the other's output. Elasticsearch runs as a separate keyword path, used for comparison.

## Semantic retrieval pipeline

The all-MiniLM-L6-v2 Sentence Transformer was fine-tuned on 6,503,847 query-product pairs, placing queries and product metadata in a shared semantic space. Closeness in that space is measured with cosine similarity.

Product vectors are indexed with FAISS. At search time the query is cleaned, embedded and normalized, and FAISS returns the 50 closest products as candidates.

## Intelligent filter extraction

A FLAN-T5-small model, fine-tuned on 55,496 query-label pairs, turns a sentence into structured filters: price range, rating range, review count range and subcategory.

Those filters become conditions on a PostgreSQL query over the retrieved candidates. A constraint the shopper did not mention is left open.

## Evaluation and benchmark results

The comparison uses Precision@K: the share of the top K results that are relevant. Elasticsearch, ranking with BM25, is the keyword baseline.

The main test ran 10 natural-language queries against the catalog of 1.3 million products. The baseline applies no extracted filters, so the gap between the two reflects retrieval and filtering together. The sample-set results further down isolate the retrieval model.

The results are not uniform. Keyword search matched the semantic system on the RFID wallet case, and did better on the 120 Hz gaming query: 0.70 against 0.40.

## Performance and engineering trade-offs

In testing, a search took 0.90 to 1.27 seconds on a laptop CPU. Filter extraction was the largest share of that time.

- **Small models.** MiniLM and FLAN-T5-small are light enough to run on a laptop CPU.
- **Filter after retrieval.** The vector index stays independent of the filters, but strict constraints can leave few of the 50 candidates.
- **Two separate models.** Retrieval and filter extraction can each be tested and improved on their own, at the price of running both for every search.

## Limitations and future improvements

- **Precise specifications.** Numeric details such as a 120 Hz refresh rate, and fine distinctions such as a particular storage variant of a phone, are not handled reliably.
- **Direction of constraints.** "Maximum 4 star rating" was extracted as a minimum. The fine-tuning data has too few such cases, so targeted data curation is the next step.
- **Evaluation size.** Ten queries are too few to generalize from. A larger labeled set is needed for firmer comparisons.
- **Ranking after filtering.** The similarity order should be carried explicitly through the database step.
- **Latency.** Filter extraction is the first place to optimize.

## Technology stack

The tools behind retrieval, filtering and evaluation.

## Source code

The team's code, sample data and evaluation results are available in the original repository.
