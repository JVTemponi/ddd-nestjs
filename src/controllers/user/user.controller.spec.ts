import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { AddUserUseCase } from '../../usecases/user/add-user/add-user.usecase';
import { LoadAllUsersUseCase } from '../../usecases/user/load-all-users/load-all-users.usecase';

describe('UserController', () => {
    let controller: UserController;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [UserController],
            providers: [
                {
                    provide: AddUserUseCase,
                    useValue: { create: jest.fn() }
                },
                {
                    provide: LoadAllUsersUseCase,
                    useValue: { execute: jest.fn() }
                }
            ],
        }).compile();

        controller = module.get<UserController>(UserController);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});