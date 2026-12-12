import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service.js";

@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async check() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        service: 'fincore-backend',
        timestamp: new Date().toISOString(),
        dependencies: {
          database: 'connected',
        },
      };
    } catch {
      throw new ServiceUnavailableException({
        status: 'error',
        dependencies: {
          database: 'unavailable',
        },
      });
    }
  }
}