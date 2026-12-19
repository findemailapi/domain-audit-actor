import { Actor } from 'apify';
import { check, normalize } from './audit.js';
await Actor.main(async()=>{
  const domains=normalize((await Actor.getInput())?.domains);
  for (const domain of domains) {
    const row=await check(domain);
    await Actor.pushData(row);
    if (row.status==='http_429') throw Error('Rate limited. Retry remaining domains later.');
  }
});
