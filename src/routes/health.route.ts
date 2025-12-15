import { Route } from "@/interfaces/route.interface";
import { HealthController } from "../controllers/health.controller";
import { Router } from "express";

export class HealthRouter implements Route {
  public path = "/health";
  public router = Router();
  public healthController = new HealthController();

  constructor() {
    this.setupRoutes();
  }

  protected setupRoutes(): void {
    this.router.get(this.path, this.healthController.getHealth);
  }
}
