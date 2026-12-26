// One Worker serves every hostname: <slug>.<ROOT>/ shows that game's pages, anything else shows the hub.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const sub = url.hostname.endsWith(`.${env.ROOT}`) ? url.hostname.slice(0, -env.ROOT.length - 1) : '';
    if (url.protocol === 'http:' && url.hostname.endsWith(env.ROOT)) {
      url.protocol = 'https:';
      return Response.redirect(url, 301);
    }
    // Game pages have one address each: their own subdomain.
    const direct = url.pathname.match(/^\/g\/([a-z]+)(\/.*)?$/);
    if (direct) return Response.redirect(`https://${direct[1]}.${env.ROOT}${direct[2] || '/'}`, 301);
    if (sub && !/^\/(assets|files)\/|^\/robots\.txt$/.test(url.pathname)) {
      url.pathname = `/g/${sub}${url.pathname}`;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  }
};
