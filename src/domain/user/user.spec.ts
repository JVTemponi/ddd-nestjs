import { User, UserProps } from './user';

describe('User Unit Tests', () => {
    let validProps: UserProps;

    beforeEach(() => {
        validProps = {
            name: 'any_name',
            surname: 'any_surname',
            email: 'email_any@mail.com',
            password: 'password_any',
        };
    });

    it('should create a user and generate a valid id', () => {
        const user = User.create(validProps);

        expect(user.id).toBeDefined();
        expect(user.name).toBe(validProps.name);
        expect(user.surname).toBe(validProps.surname);
        expect(user.email).toBe(validProps.email);
        expect(user.password).toBe(validProps.password);
    });

    it('should update the name', () => {
        const user = User.create(validProps);
        user.updateName('any_name_any');
        expect(user.name).toBe('any_name_any');
    });

    it('should update the surname', () => {
        const user = User.create(validProps);
        user.updateSurname('any_is_surname');
        expect(user.surname).toBe('any_is_surname');
    });

    it('should update the email', () => {
        const user = User.create(validProps);
        user.updateEmail('any_email_updated@mail.com');
        expect(user.email).toBe('any_email_updated@mail.com');
    });

    it('should update the password', () => {
        const user = User.create(validProps);
        user.updatePassword('any_password_updated');
        expect(user.password).toBe('any_password_updated');
    });

    it('should return a JSON representation of the user', () => {
        const user = User.create(validProps);

        expect(user.toJSON()).toStrictEqual({
            id: user.id,
            name: 'any_name',
            surname: 'any_surname',
            email: 'email_any@mail.com',
            password: 'password_any',
        });
    });
});