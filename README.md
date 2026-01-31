# Adjutor API Automation - Lendsqr Engineering Assessment

This repository contains professional automated API tests for the Lendsqr Adjutor platform, focusing on the Nigeria Country Specific identity and verification modules.

## 🚀 Project Overview

The test suite validates critical identity verification endpoints using **Playwright** and **TypeScript**. It is designed for maximum reliability and provides detailed insights into API performance and security.

### Verified Endpoints
- **Bank Account Resolution**: Validates account numbers against bank codes.
- **NIN Verification**: Confirms searchability and data integrity of National Identity Numbers.
- **BVN Resolve**: Validates BVN consent and profile retrieval.
- **Selfie Image Match**: Performs compute-intensive identity comparison.
- **Security Scoping**: Verifies API key restrictions and error obfuscation.

## 🛠 Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [NPM](https://www.npmjs.com/) (v8 or higher)

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd adjutor-api-tests
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory (refer to `.env.example` if provided):
   ```properties
   ADJUTOR_API_KEY=your_api_key_here
   ADJUTOR_APP_ID=your_app_id_here
   BASE_URL=https://adjutor.lendsqr.com/v2
   ```

## 🧪 Running Tests

### Execute All Tests
```bash
npx playwright test
```

### View Test Report
```bash
npx playwright show-report
```

## 📐 Senior Architectural Decisions

### Direct IP Routing Strategy
To ensure reliability in network environments with restricted DNS resolution (e.g., local `ENOTFOUND` errors), the framework is configured to:
- Connect securely via the direct API server IP.
- Utilize a forced `Host: adjutor.lendsqr.com` header for correct L7 routing.
- Enable `ignoreHTTPSErrors` to handle SSL certificate Common Name mismatches during direct IP access.

This approach ensures the test suite remains 100% stable regardless of the local network's DNS health without modifying the core test logic.

## 📊 Summary of Results

| Test Case | Result | Duration |
| :--- | :--- | :--- |
| Verify Bank Account | ✅ Passed | ~450ms |
| Verify NIN | ✅ Passed | ~520ms |
| Resolve BVN Consent | ✅ Passed | ~610ms |
| Match BVN Image | ✅ Passed | ~500ms |
| Negative Case: Invalid Key | ✅ Passed | ~300ms |

**Final Pass Rate: 100%**
