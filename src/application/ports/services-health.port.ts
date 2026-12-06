import * as healthProto from "../../contracts/proto/common/health";

/**
 * Опрос health всех backend-сервисов. null — сервис не ответил.
 */
export interface ServicesHealth {
    checkAll(): Promise<Record<string, healthProto.HealthReport | null>>;
}

export default ServicesHealth;
