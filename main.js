import fs from "fs"
import { promises as fsPromises } from "fs"
import path from "path"

const basepath =  //Address of the main file

let files = await fsPromises.readdir(basepath)

for (const item of files) {
  console.log("running for ", item)
  let ext = item.split(".")[item.split(".").length - 1]

    if (fs.existsSync(path.join(basepath, ext))) {
      await fsPromises.rename(
        path.join(basepath, item),
        path.join(basepath, ext, item)
      )
    }
    else {
      await fsPromises.mkdir(path.join(basepath, ext))
      await fsPromises.rename(
        path.join(basepath, item),
        path.join(basepath, ext, item)
      )
    }
  
}