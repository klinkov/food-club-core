"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const config_1 = require("@nestjs/config");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    app.connectMicroservice({
        transport: microservices_1.Transport.REDIS,
        options: {
            url: configService.get('REDIS').url
        },
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true
    }));
    app.useGlobalInterceptors(new common_1.ClassSerializerInterceptor(app.get(core_1.Reflector)));
    await app.startAllMicroservicesAsync();
    await app.listen(process.env.PORT || 3031);
}
bootstrap();
//# sourceMappingURL=main.js.map