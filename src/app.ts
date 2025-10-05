import { yarg } from "./config/plugins/args.plugin.ts";
import { ServerApplication } from "./presentation/server-app.ts";

(async ()=>{
    await main();
})();

async function main(){

    const { b: base, l: limit, s: showTable, n: filename, d: fileDestination } = yarg;

    await ServerApplication.run( { base, limit, showTable, filename, fileDestination } );
}