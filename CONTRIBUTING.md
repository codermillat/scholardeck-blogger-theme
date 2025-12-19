# Contributing to ScholarDeck

Thank you for your interest in contributing to ScholarDeck Blogger Theme!

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/codermillat/scholardeck-blogger-theme/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser/device information

### Suggesting Features

1. Check existing [Issues](https://github.com/codermillat/scholardeck-blogger-theme/issues) for similar suggestions
2. Create a new issue with:
   - Clear description of the feature
   - Use case / why it's needed
   - Possible implementation approach

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Run tests: `npm run test`
5. Commit with clear message: `git commit -m "Add: your feature description"`
6. Push to your fork: `git push origin feature/your-feature-name`
7. Open a Pull Request

### Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/scholardeck-blogger-theme.git
cd scholardeck-blogger-theme

# Install dependencies
npm install

# Run tests
npm run test

# Generate theme
npm run generate
```

### Code Style

- Use TypeScript for all source files
- Follow existing code patterns
- Add JSDoc comments for functions
- Write tests for new features

### Testing

All changes must pass existing tests:

```bash
npm run test
```

For new features, add appropriate property-based tests in the `tests/` directory.

## Questions?

Feel free to open an issue for any questions about contributing.
