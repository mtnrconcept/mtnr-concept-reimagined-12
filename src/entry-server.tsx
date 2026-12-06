import { StrictMode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { PassThrough } from "node:stream";
import { AppShell } from "./App";

export { getPageSeo, renderSeoHead, indexablePaths, SITE_URL } from "./lib/seo";

/** Resolve every lazy route before writing HTML: no loading shells in output. */
export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    // Decode across stream chunks so an accented character split between two
    // buffers is never replaced in the generated French HTML.
    output.setEncoding("utf8");
    let html = "";
    let renderError: unknown;
    let settled = false;

    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      output.destroy();
      reject(error instanceof Error ? error : new Error(String(error)));
    };

    output.on("data", chunk => { html += chunk.toString(); });
    output.on("error", fail);
    output.on("end", () => {
      if (settled) return;
      if (renderError) { fail(renderError); return; }
      settled = true;
      clearTimeout(timeout);
      resolve(html);
    });

    const stream = renderToPipeableStream(
      <StrictMode><StaticRouter location={path}><AppShell /></StaticRouter></StrictMode>,
      {
        onAllReady() {
          if (settled) return;
          if (renderError) { fail(renderError); return; }
          stream.pipe(output);
        },
        onShellError: fail,
        onError(error) { renderError = error; },
      },
    );

    const timeout = setTimeout(() => {
      fail(new Error(`Pre-render timed out for ${path}`));
      stream.abort();
    }, 30_000);
  });
}
