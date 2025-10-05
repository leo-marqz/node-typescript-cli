
import fs from 'fs';

import color from 'picocolors';

export interface SaveFileUseCase {
    execute: ( options: Options ) => boolean;
}

export interface Options {
    fileContent  : string;
    fileDestination? : string;
    fileName?    : string;
}


export class SaveFile implements SaveFileUseCase {

    constructor(){ /** DI - Dependency Injection - StorageRepository */}

    execute(options: Options): boolean {
        try{
            const { fileContent, fileDestination = 'outputs', fileName = 'table' } = options;
    
            if( !fs.existsSync(fileDestination) ){
                fs.mkdirSync(fileDestination, { recursive: true });
                console.log(`${color.green('\n[INFO]')} Carpeta creada: ${color.yellow(fileDestination)}`);
            }
    
            fs.writeFileSync(`${fileDestination}/${fileName}.txt`, fileContent);

            console.log(`${color.green('\n[INFO]')} Archivo generado en la carpeta ${color.yellow(fileDestination)} con el nombre ${color.yellow(fileName + '.txt')}`);
    
            return true;

        }catch(error){
            console.error( color.red('[ERROR]'), error);
            return false;
        }
    }
}