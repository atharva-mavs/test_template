import '@testing-library/jest-dom';

// Mock fetch for all tests
global.fetch = vi.fn();

// Reset mocks before each test
beforeEach(() => {
  vi.clearAllMocks();
});
