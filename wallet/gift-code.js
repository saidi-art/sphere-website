/* Gift code rules and links. Owner decisions are config: change them here only. */
window.GiftCode=(function(){
  const CFG={
    prefix:'SPHR',                       // owner decision 3 (default SPHR-)
    alphabet:'ABCDEFGHJKMNPQRSTUVWXYZ23456789', // no 0, O, 1, I, L
    packageId:'app.scrollrsi.sphere',  // Sphere's Play package name (dev)
    playLive:false                         // false until the Play listing is public
  };
  const re=new RegExp('^'+CFG.prefix+'(['+CFG.alphabet+']{3})(['+CFG.alphabet+']{3})$');
  function normalize(raw){ // case, spaces and dashes do not matter
    if(!raw)return null;let s=String(raw).toUpperCase().replace(/[^A-Z0-9]/g,'');
    if(!s.startsWith(CFG.prefix))s=CFG.prefix+s;
    const m=s.match(re);return m?CFG.prefix+'-'+m[1]+'-'+m[2]:null;
  }
  const onSite=/(^|\.)kubeai\.info$/.test(location.hostname);
  function pageUrl(code){ if(!onSite)return 'g.html#'+code.replace(/-/g,'');const base=location.pathname.replace(/\/(wallet\/?|g\/.*)$/,'/')||'/';return base+'g/'+(base==='/'?code:'?code='+encodeURIComponent(code))}
  function playUrl(code){ // the code rides along as the install referrer
    return 'https://play.google.com/store/apps/details?id='+encodeURIComponent(CFG.packageId)+'&referrer='+encodeURIComponent('code='+code);
  }
  function appUrl(code){ // opens Sphere if installed, else falls back to Play
    return 'intent://sphere.kubeai.info/g/'+code+'#Intent;scheme=https;package='+CFG.packageId+';S.browser_fallback_url='+encodeURIComponent(playUrl(code))+';end';
  }
  function fromLocation(){ // /g/<code>, or ?code= on the prototype
    const q=new URLSearchParams(location.search).get('code');
    if(q!==null)return {raw:q,code:normalize(q)};
    if(location.hash.length>1){const h=decodeURIComponent(location.hash.slice(1));return {raw:h,code:normalize(h)}}
    const m=location.pathname.match(/\/g\/([^/?#]+)/);
    return m?{raw:decodeURIComponent(m[1]),code:normalize(decodeURIComponent(m[1]))}:{raw:'',code:null};
  }
  const isAndroid=/Android/i.test(navigator.userAgent);
  return {CFG,normalize,pageUrl,playUrl,appUrl,fromLocation,isAndroid};
})();
