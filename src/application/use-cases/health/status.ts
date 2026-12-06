import AppInfo from "../../ports/app-info.port";
import {ServiceStatus} from "../../../contracts/proto/common/health";

const startedAt = Date.now();

export class StatusUseCase {
    constructor(
        private readonly appInfo: AppInfo,
    ) {
    }

    async execute(): Promise<ServiceStatus> {
        const uptimeMs = Date.now() - startedAt;

        return {
            name: this.appInfo.appName,
            version: this.appInfo.appVersion,
            env: this.appInfo.appEnv,
            uptime: {
                seconds: Math.floor(uptimeMs / 1000),
                nanos: (uptimeMs % 1000) * 1_000_000,
            },
            timestamp: new Date(),
        };

    }
}


export default StatusUseCase;
