import { CreateTable } from "../domain/use-cases/create-table.usecase.ts";
import { SaveFile } from "../domain/use-cases/save-file.usecase.ts";

import color from 'picocolors';

export interface RunOptions {
    base: number; 
    limit: number;
    showTable: boolean;
    filename: string;
    fileDestination: string;
}

export class ServerApplication {
    static async run({ base, limit, showTable, filename, fileDestination }: RunOptions){
        console.log('Server running...');
        
        const table = new CreateTable().execute( { base, limit } ); 

        const wasCreated = new SaveFile().execute({
            fileContent: table,
            fileDestination: fileDestination,
            fileName: filename
        });

        if( showTable ){
            console.log(`\n${color.yellow(table)}`);
        }
    
    }
}