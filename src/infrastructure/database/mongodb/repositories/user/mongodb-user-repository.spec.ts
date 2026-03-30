import { Model } from 'mongoose';
import { MongodbUserRepository } from './mongodb-user-repository';
import { UserModel } from '../../models/user/user.model';
import { User, UserProps } from '../../../../../domain/user/user';

const userModelMock = {
    create: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    findOneAndUpdate: jest.fn(),
    deleteOne: jest.fn(),
} as unknown as Model<UserModel>;

describe('MongodbUserRepository Unit Test', () => {
    let mongodbUserRepository: MongodbUserRepository;
    let validUser: User

    beforeEach(() => {
        jest.clearAllMocks();
        mongodbUserRepository = new MongodbUserRepository(userModelMock);

        const userProps: UserProps = {
            name: 'any_name',
            surname: 'any_surname',
            email: 'any_email@mail.com',
            password: 'any_pass',
        };
        validUser = User.create(userProps);
    });

    it('should be defined', () => {
        expect(mongodbUserRepository).toBeDefined();
    });

    it('should call create to insert a new user', async () => {
        await mongodbUserRepository.create(validUser);

        expect(userModelMock.create).toHaveBeenCalledWith(validUser);
        expect(userModelMock.create).toHaveBeenCalledTimes(1);
    });

    it('should call find to get an array of users', async () => {
        await mongodbUserRepository.find();

        expect(userModelMock.find).toHaveBeenCalledWith({}, { __v: false });
        expect(userModelMock.find).toHaveBeenCalledTimes(1);
    });

    it('should call findOne to get a user by id', async () => {
        await mongodbUserRepository.findById(validUser.id);

        expect(userModelMock.findOne).toHaveBeenCalledWith({ _id: validUser.id });
        expect(userModelMock.findOne).toHaveBeenCalledTimes(1);
    });

    it('should call findOneAndUpdate to update a user by id', async () => {
        await mongodbUserRepository.update(validUser.id, validUser);

        expect(userModelMock.findOneAndUpdate).toHaveBeenCalledWith(
            { _id: validUser.id },
            { $set: validUser },
            { new: true }
        );
        expect(userModelMock.findOneAndUpdate).toHaveBeenCalledTimes(1);
    });

    it('should call deleteOne to remove a user by id', async () => {
        await mongodbUserRepository.remove(validUser.id);

        expect(userModelMock.deleteOne).toHaveBeenCalledWith({ _id: validUser.id });
        expect(userModelMock.deleteOne).toHaveBeenCalledTimes(1);
    });
});