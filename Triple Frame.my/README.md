# Triple Frame website (Vercel)

1. Download each Google Drive sub-folder and put the photos in the matching folder here:
   - corporate event -> images/corporate/
   - birthday -> images/birthday/
   - Real estate photography -> images/real-estate/
   - Automotive photography -> images/automotive/
   - F&B photography -> images/food-beverage/
   - concert photography -> images/concert/
   - sports photography -> images/sports/
   - logos/logo.png -> images/logo.png
2. Push this folder to GitHub and import it in Vercel (or run `npx vercel`). Vercel runs `node build.js`, which resizes the photos to fast WebP and builds every page.
3. When you buy a domain: Vercel > Settings > Environment Variables > SITE_URL = https://yourdomain.com, then redeploy. This updates canonicals, sitemap and schema.
4. Submit https://yourdomain.com/sitemap.xml in Google Search Console and Bing Webmaster Tools, and create a free Google Business Profile (service-area business: KL & PJ).
