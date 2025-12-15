import { HttpException } from "@/exceptions/http-exception";
import { Request, Response } from "express";

export class HealthController {
  getHealth = (_req: Request, res: Response) => {
    res.json({
      success: true,
      message: "Server is healthy",
      data: { status: "healthy", uptime: process.uptime() },
      timestamp: new Date().toISOString(),
    });
  };
}
