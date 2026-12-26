// One Worker serves every hostname: <slug>.<ROOT>/ shows that game's page, anything else shows the hub.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const sub = url.hostname.endsWith(`.${env.ROOT}`) ? url.hostname.slice(0, -env.ROOT.length - 1) : '';
    if (url.protocol === 'http:' && url.hostname.endsWith(env.ROOT)) {
      url.protocol = 'https:';
      return Response.redirect(url, 301);
    }
    // Game pages have one address each: their own subdomain.
    const direct = url.pathname.match(/^\/g\/([a-z]+)(\/|$)/);
    if (direct) return Response.redirect(`https://${direct[1]}.${env.ROOT}/`, 301);
    if (sub && (url.pathname === '/' || url.pathname === '/index.html')) {
      url.pathname = `/g/${sub}/`;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  }
};
