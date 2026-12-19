export function normalize(values) {
  if (!Array.isArray(values) || !values.length || values.length > 25) throw Error('Provide 1 to 25 domains');
  return [...new Set(values.map((v,i)=>{
    const host=typeof v==='string'?v.toLowerCase().trim().replace(/\.$/,''):'';
    if (host.length>253 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host)) throw Error('Invalid domain at row '+(i+1));
    return host;
  }))];
}

export async function check(domain, request=fetch) {
  try {
    const url=new URL('https://findemailapi.com/v1/domain/health');
    url.search=new URLSearchParams({domain,ch:'apify'});
    const r=await request(url,{signal:AbortSignal.timeout(15000),redirect:'error'});
    if(!r.ok) return {domain,status:'http_'+r.status};
    const {code,data}=await r.json();
    const keys=['has_mx','has_spf','has_dmarc','is_disposable'];
    if(code!=='ok'||data?.domain!==domain||keys.some(k=>typeof data[k]!=='boolean')) return {domain,status:'incomplete'};
    return {domain,status:'ok',...Object.fromEntries(keys.map(k=>[k,data[k]])),checked_at:data.checked_at??null};
  } catch { return {domain,status:'unresolved'}; }
}
