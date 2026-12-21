import { renderToString } from "react-dom/server";
import App from "./App";
import { getRouteMeta, prerenderPaths, renderHead } from "./lib/route-meta";

export function render(url: string): { html: string; head: string } {
  const html = renderToString(<App ssrPath={url} />);
  return { html, head: renderHead(getRouteMeta(url)) };
}

export { prerenderPaths };
export const routeMeta = getRouteMeta;
