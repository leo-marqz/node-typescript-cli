
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';


export const yarg = yargs( hideBin( process.argv ) )
                        .option('b', {
                            alias: 'base',
                            type: 'number',
                            demandOption: true,
                            describe: 'Multiplication Table Base',
                        })
                        .option('l', {
                            alias: 'limit',
                            type: 'number',
                            default: 10,
                            describe: 'Multiplication Table Limit',
                        })
                        .option('s', {
                            alias: 'show',
                            type: 'boolean',
                            default: false,
                            describe: 'Show Multiplication Table',
                        })
                        .option('n', {
                            alias: 'name',
                            type: 'string',
                            default: 'multiplication-table',
                            describe: 'File Name' 
                        })
                        .option('d', {
                            alias: 'destination',
                            type: 'string',
                            default: 'outputs',
                            describe: 'File Destination (directory or folder)'
                        })
                        .check((argv, options)=>{
                            if(argv.b < 1) throw new Error('Base must be greater than 0');
                            if(argv.l < 1) throw new Error('Limit must be greater than 0');
                            return true;
                        })
                        .parseSync();
