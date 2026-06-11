import { Controller, Get } from "@nestjs/common";
import { PRODUCT_NAME } from "@pulseops/shared";

@Controller("health")
export class HealthController {
  @Get()
  getHealth() {
    return {
      ok: true,
      service: `${PRODUCT_NAME} API`,
      timestamp: new Date().toISOString()
    };
  }
}

