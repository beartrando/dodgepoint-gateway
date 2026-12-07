import GrpcServer from "@shared/grpc-server";

/** gRPC-сервер gateway: сервисы регистрируются в composition через register() */
export class GrpcService extends GrpcServer {
    constructor(port: number) {
        super({port});
    }
}

export default GrpcService;
