# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

StructTest is a repository for testing and implementing various data structures and algorithms. It supports multiple programming languages.

## Project Structure

```
structTest/
├── src/          # Source code for data structure implementations
├── tests/        # Test files for validating implementations
├── examples/     # Example usage and demonstrations
└── docs/         # Documentation and notes
```

## Development Setup

### For JavaScript/TypeScript:
- Initialize with: `npm init -y`
- Install dev dependencies: `npm install --save-dev jest typescript @types/node`
- Run tests: `npm test`

### For Python:
- Create virtual environment: `python -m venv venv`
- Activate: `source venv/bin/activate` (Unix) or `venv\Scripts\activate` (Windows)
- Install pytest: `pip install pytest`
- Run tests: `pytest`

## Conventions

- Each data structure should have its own file in `src/`
- Corresponding test files should be in `tests/`
- Include example usage in `examples/`
- Use clear, descriptive names for functions and variables