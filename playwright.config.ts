import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
    testDir: './tests',
    use: {
        /* 
         * Base URL management: Pulls from .env with fallback.
         * Note: In local environments with DNS resolution issues (ENOTFOUND), 
         * we utilize direct IP routing combined with Host header overriding.
         */
        baseURL: process.env.BASE_URL
            ? (process.env.BASE_URL.endsWith('/') ? process.env.BASE_URL : `${process.env.BASE_URL}/`)
            : 'https://adjutor.lendsqr.com/v2/',

        extraHTTPHeaders: {
            'Authorization': `Bearer ${process.env.ADJUTOR_API_KEY}`,
            'Content-Type': 'application/json',
            /* 
             * Custom Host header is required for correct L7 routing 
             * when connecting via direct IP address (Targeting adjutor.lendsqr.com).
             */
            'Host': 'adjutor.lendsqr.com',
        },
        /* 
         * ignoreHTTPSErrors is enabled to support direct IP access where 
         * Certificate Common Name (CN) mismatch may occur.
         */
        ignoreHTTPSErrors: true,
    },
    reporter: 'html',
});
