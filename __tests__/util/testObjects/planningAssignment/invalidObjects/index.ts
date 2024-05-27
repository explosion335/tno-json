import * as fs from "fs";
const readPath = "__tests__/util/testObjects/planningAssignment/invalidObjects/";

interface ObjectList {
  [key: string]: string[] // adjusting require this in order to some json data type
}

export default function declareEachJSON(): ObjectList {
  const fileNames = fs.readdirSync(readPath).filter(file => file.match(/\.json$/));
  const list: ObjectList = {};

  fileNames.forEach((fileName: string)=> {
    const typeName = fileName.match(/(^.*?)\.json/);
    if(typeName){
      list[typeName[1]] = JSON.parse(fs.readFileSync(readPath + fileName, 'utf8').toString());
    }
  })
  return list;
}