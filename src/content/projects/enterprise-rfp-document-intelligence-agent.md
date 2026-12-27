---
title: Enterprise RFP Document Intelligence Agent
order: 1
category: Professional prototype
card:
  art: documents
  tagline: Question answering over RFP and tender files
  description: >-
    Helps pre-sales teams work through RFP packages and answer questions from
    retrieved passages.
  highlights:
    - Reads PDF, Excel and Word files
    - BM25 retrieval that keeps source references
    - 753 Excel cells checked, 0 extraction mismatches
  stack: [Python, FastAPI, React, BM25, 'Qwen3:8B', Ollama]
  role: Technical lead for direction, review, validation and delivery coordination
status: published
featured: true
summary: >-
  A prototype that helps pre-sales teams work through RFP and tender packages. It
  extracts text from PDF, Excel and Word files, retrieves relevant passages with
  BM25, and streams answers from a Qwen3:8B model, keeping source references with
  the evidence.
tags:
  - Python
  - FastAPI
  - React
  - BM25
  - Qwen3:8B
  - Ollama
  - OCR
  - Server-Sent Events
highlight:
  value: '753'
  sample: 0 mismatches
  label: Excel cells checked in extraction validation
  note: Across 10 worksheets. This checks extraction, not answer accuracy.

caseStudy:
  # Shorter line for the case study header; the homepage card keeps the summary.
  lead: >-
    A prototype that helps pre-sales teams search large RFP and tender packages
    for evidence, with streamed answers from a Qwen3:8B model.
  description: >-
    Case study: a prototype for RFP and tender analysis using structure-aware
    document extraction, BM25 retrieval and Qwen3:8B served through Ollama.
  facts:
    - label: Context
      value: Professional prototype for pre-sales document analysis, presented under an anonymized name.
    - label: My role
      value: Acted as technical lead, covering direction, review, validation and delivery coordination.
    - label: Status
      value: Working prototype, demonstrated with Qwen3:8B. Not a production deployment.

  figures:
    system-architecture: pipeline
    key-capabilities: [formats, sheet]
    validation-and-results: validation
    my-contribution: contributions
    technology-stack: stack

  # Short version of the pipeline, shown on the homepage card.
  architecture:
    caption: From a document package to a streamed answer.
    input:
      label: RFP document package
    lanes:
      - title: PDF
        steps:
          - label: Page text, OCR fallback
      - title: Excel and Word
        steps:
          - label: Cells, rows and text
    merge:
      - label: Chunks with source references
      - label: BM25 retrieval
      - label: Qwen3:8B via Ollama
      - label: Streamed answer

  pipeline:
    caption: Dashed step = OCR fallback, only for PDF pages without usable text.
    zones:
      - name: React frontend
        stages:
          - label: Document upload
      - name: FastAPI backend
        stages:
          - label: Format detection
          - label: Extraction
            branches:
              - format: PDF
                steps:
                  - label: pypdf
                    detail: Text by page
                  - label: OCR fallback
                    detail: Tesseract
                    fallback: Page has no usable text
              - format: Excel
                steps:
                  - label: openpyxl
                    detail: Rows and cells
              - format: Word
                steps:
                  - label: python-docx
                    detail: Document text
          - label: Structure-aware chunking
            detail: Keeps page, sheet and row references
          - label: BM25 retrieval
            detail: Lexical ranking with rank-bm25
            aside:
              label: User question
              detail: Matched here
          - label: Context construction
            detail: Checked against a context budget
      - name: Model endpoint
        note: Via SSH tunnel
        stages:
          - label: Qwen3:8B on Ollama
            detail: OpenAI-compatible API
      - name: FastAPI to React
        stages:
          - label: SSE streaming
      - name: React frontend
        stages:
          - label: Evidence-aware answer
            detail: Built from retrieved passages

  formats:
    layout: cards
    items:
      - title: PDF
        meta: pypdf
        flag: OCR validation incomplete
        points: ['Page-level text and references, with OCR fallback for scanned pages.']
      - title: Excel
        meta: openpyxl
        points: ['Rows, cells and merged labels, with worksheet and row references.']
      - title: Word
        meta: python-docx
        points: ['Text extraction from documents python-docx can read.']
      - title: Model and streaming
        meta: 'Qwen3:8B on Ollama'
        points: ['Answers stream to the browser as they are generated.']

  sheet:
    title: Structured Excel extraction
    intro: >-
      A merged label spans several rows, and a value means little without its
      header. Extraction fills labels down and repeats headers, so each chunk
      can be read on its own.
    caption: >-
      Illustrative values only, not project data or the exact chunk format.
    name: Commercials
    columns: [Section, Milestone, Share, Due date, Amount]
    section: Payment
    firstRow: 3
    rows:
      - [On delivery, '60%', 15 Mar 2030, 'INR 1,20,000']
      - [On acceptance, '40%', 30 Apr 2030, 'INR 80,000']

  validation:
    panels:
      - title: Excel extraction check
        lead:
          value: '0'
          label: mismatches
        stats:
          - value: '10'
            label: worksheets
          - value: '753'
            label: cells checked
          - value: '20'
            label: chunks generated
          - value: '0'
            label: missing rows reported
    environment:
      - label: Model
        value: Qwen3:8B, demonstrated successfully
      - label: Context observed
        value: 4,096 tokens in the checked environment
      - label: Inference
        value: CPU
    scope: >-
      These are extraction validation results, not a formal answer or citation
      accuracy benchmark.

  contributions:
    layout: grid
    items:
      - title: Document processing
        points: [Mixed-page PDF handling, OCR fallback integration, Structured Excel extraction]
      - title: Retrieval and RAG
        points: [BM25 and chunk provenance, Annexure-focused retrieval, Context-size checks]
      - title: Model integration
        points: [Qwen3:8B integration, Streaming and error handling, Model connectivity debugging]
      - title: Technical leadership and validation
        points: [Direction and review, Regression testing, Demo and delivery coordination]

  stack:
    - group: Application
      items: [React, Rsbuild, Python, FastAPI]
    - group: Documents
      items: [pypdf, pdf2image, Poppler, pytesseract, Tesseract, python-docx, openpyxl]
    - group: Retrieval and model
      items: [rank-bm25, Ollama, 'Qwen3:8B', OpenAI-compatible API]
    - group: Delivery
      items: [Server-Sent Events, SSH tunneling]
---

## Project overview

Pre-sales teams have to review large RFP and tender packages by hand. This AI-powered document intelligence assistant extracts their content, so users can ask questions and retrieve evidence from the documents they upload.

## Business problem

- **Finding requirements.** They are scattered across PDFs, spreadsheets and annexures.
- **Identifying supporting evidence.** The right passage has to be located again.
- **Maintaining traceability.** Each finding needs a route back to its source.

## System architecture

## Key capabilities

## Retrieval

BM25-based RAG ranks source-aware chunks against the question and checks context size before calling the model. It matches wording rather than meaning, so it can miss differently phrased passages.

## Validation and results

## My contribution

I directed and reviewed the technical work. Claude Code assisted with implementation, debugging and tests.

## Limitations

This was a working prototype, not a production deployment. OCR runtime validation, formal answer and citation accuracy evaluation, and full DMS integration remained future work.

## Technology stack
