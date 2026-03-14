import fs from 'fs'
import { yarg } from './config/plugins/yargs.plugin'

const { b:base, l:limit, s:showTable } = yarg;

(async()=>{
  await multiplicationTable(base)
})()

async function multiplicationTable(num:number){
  console.log('=================')
  console.log(`   Tabla del ${ num }    `)
  console.log('=================\n')

  let outputMessage = '';

  for (let i = 1; i <= limit; i++) {
      outputMessage += `${num} x ${i} = ${num * i}\n`
  }

  if(showTable){
    console.log(outputMessage)
  }

  const outputpath = `outputs`
  fs.mkdirSync(outputpath, {recursive:true})
  fs.writeFileSync(`${outputpath}/tabla-${num}.txt`, outputMessage )
}