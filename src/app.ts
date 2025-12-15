import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";

import { Route } from "./interfaces/route.interface";
import { HttpException } from "./exceptions/http-exception";

export class App {
  public app: express.Application;
  public port: string | number;

  constructor(routes: Route[]) {
    this.app = express();
    this.port = process.env.PORT || 3000;

    this.initializeMiddlewares();
    this.initializeRoutes(routes);
    this.initialErrorHandling();
  }

  public listen() {
    this.app.listen(this.port, () => {
      console.log("start server on port ->", this.port);
    });
  }

  private initializeMiddlewares() {
    dotenv.config();

    this.app.use(express.json());
  }

  private initializeRoutes(routes: Route[]) {
    routes.forEach((route) => {
      this.app.use("/api", route.router);
    });
  }

  private initialErrorHandling() {
    this.app.use((error: HttpException, req: Request, res: Response, next: NextFunction) => {
      console.log("Error caught ->", error);

      const status = error.statusCode || 500;
      const message = error.message || "Something went wrong";

      return res.status(status).json({
        success: false,
        message,
        timestamp: new Date().toISOString(),
      });
    });
  }
}
