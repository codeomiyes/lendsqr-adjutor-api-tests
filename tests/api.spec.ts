import { test, expect } from '@playwright/test';

test.describe('Adjutor Nigeria Country Specific APIs', () => {

    // Module: Verification -> Bank Account
    test('Verify Customer Bank Account - Valid Request', async ({ request }) => {
        const response = await request.post('verification/bankaccount', {
            data: {
                account_number: '0123456789',
                bank_code: '044'
            }
        });

        expect(response.status()).toBeLessThan(500);
        const body = await response.json();
        // For a successful request in test mode, we expect a valid response structure
        if (response.status() === 200) {
            expect(body.status).toBe('success');
        }
        console.log('Bank Account Response:', body);
    });

    // Module: Identity -> NIN
    test('Verify Customer NIN - Valid Format', async ({ request }) => {
        const nin = '70123456789';
        const response = await request.get(`verification/nin/${nin}`);

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.status).toBe('success');
        console.log('NIN Response:', body);
    });

    // Module: Verification -> BVN
    test('Resolve BVN Consent - Structure Check', async ({ request }) => {
        test.setTimeout(60000); // Increase timeout for external lookup
        const bvn = '22123456789';
        const response = await request.put(`verification/bvn/${bvn}`, {
            data: {
                otp: '123456'
            }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.status).toBe('success');
        console.log('BVN Resolve Response:', body);
    });

    // Module: Verification -> Image Comparison
    test('Match Customer BVN Image (Selfie) - Identity Module', async ({ request }) => {
        const bvn = '22123456789';
        const response = await request.post(`verification/bvn/${bvn}/selfies`, {
            data: {
                image: 'https://documents.lendsqr.com/irorun/45eab612ad3efff8f3da1e65130be8538b8fd6c8602da4252ec35c61ec18802b1619ba7eda625b3efb671bfc478cad84e834c5ad858722e993889b3xxxxxx.png'
            }
        });

        expect(response.status()).toBeLessThan(500);
        const body = await response.json();
        console.log('Selfie Match Response:', body);
    });

    // Negative Scenario
    test('Negative Case: Invalid API Key', async ({ request }) => {
        const response = await request.post('verification/bankaccount/bvn', {
            headers: {
                'Authorization': 'Bearer invalid_key'
            },
            data: {
                account_number: '0123456789',
                bank_code: '044'
            }
        });

        // Adjutor returns 403 Forbidden for explicitly invalid keys or 401 if missing/malformed.
        expect([401, 403]).toContain(response.status());
        const body = await response.json();
        expect(body.status).toBe('error');
    });

});
