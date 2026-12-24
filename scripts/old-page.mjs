// The first version loaded this file. A browser that still holds an old page asks for it here and is sent to the new page, once.
import { writeFileSync } from "node:fs";

writeFileSync(
  "out/_next/static/chunks/webpack-1a23794cada1cb7d.js",
  `if (!sessionStorage.careplus_updated) {
  sessionStorage.careplus_updated = "yes";
  location.reload();
}
`
);
