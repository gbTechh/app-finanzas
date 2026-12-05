import { Account } from "../entities";

export interface AccountInput {
  nombre: string;
  saldoInicial: number;
}

export interface IAccountRepository {
  create(input: AccountInput): Promise<Account>;
  update(id: string, input: Partial<AccountInput & { activo: boolean }>): Promise<Account>;
  findAll(incluirInactivas?: boolean): Promise<Account[]>;
  findById(id: string): Promise<Account | null>;
}
