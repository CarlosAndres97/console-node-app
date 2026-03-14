import { yarg } from "./config/plugins/yargs.plugin";
import { ServerApp } from "./presentation/server-app";

(async()=>{
  await main()
  console.log('fin del programa')
})();

async function main() {

  const { 
    b: base,
    l: limit,
    s: showTable,
    n: fileName,
    d: fileDestination
  } = yarg;

  ServerApp.run({ 
    base,
    limit,
    showTable,
    fileName,
    fileDestination
  })
}