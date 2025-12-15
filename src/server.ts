import { App } from "./app";

import { HealthRouter } from "./routes/health.route";

const app = new App([new HealthRouter()]);

app.listen();
