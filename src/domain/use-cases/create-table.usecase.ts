
export interface CreateTableUseCase {
    execute: ( options: CreateTableOptions ) => string;
}

export interface CreateTableOptions {
    base: number;
    limit?: number;
}

export class CreateTable implements CreateTableUseCase {
    constructor(){ /** DI - Dependency Injection */}
    execute(options: CreateTableOptions): string {

        const { base, limit = 10 } = options;

        let outputMessage: string = '';

        for(let i = 1; i <= limit; i++){
            outputMessage += `${base} x ${i} = ${base * i}\n`;
        }

        return outputMessage;
    }

}



