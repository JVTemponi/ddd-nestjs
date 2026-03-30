import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: process.env.PATH ? '.env' : '.env.example',
        }),
        ThrottlerModule.forRootAsync({
            inject: [ConfigService],
            imports: [ConfigModule],
            useFactory: (config: ConfigService) => [
                {
                    ttl: config.get('THROTTLE_TTL') || 60000,
                    limit: config.get('THROTTLE_LIMIT') || 10,
                }
            ],
        }),
    ],
})
export class ConfigureModule { }
