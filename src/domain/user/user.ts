import { randomUUID } from 'crypto';

export type UserProps = {
    name: string;
    surname: string;
    email: string;
    password: string;
};

export class User {
    public readonly id: string;
    private props: UserProps;

    private constructor(props: UserProps, id?: string) {
        this.id = id || randomUUID();
        this.props = { ...props };
    }

    static create(props: UserProps, id?: string): User {
        return new User(props, id);
    }

    updateName(name: string): void {
        this.props.name = name;
    }

    updateSurname(surname: string): void {
        this.props.surname = surname;
    }

    updateEmail(email: string): void {
        this.props.email = email;
    }

    updatePassword(password: string): void {
        this.props.password = password;
    }

    // Apenas Getters para expor a leitura
    get name(): string {
        return this.props.name;
    }

    get surname(): string {
        return this.props.surname;
    }

    get email(): string {
        return this.props.email;
    }

    get password(): string {
        return this.props.password;
    }

    toJSON() {
        return {
            id: this.id,
            ...this.props,
        };
    }
}