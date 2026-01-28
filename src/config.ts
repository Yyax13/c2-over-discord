import "dotenv/config"

type confType = {
  token:          string;
  implantToken:   string;
  opId:           string;
  implantId:      string;
  baseChan:       string;
  
};

const conf: confType = {
  token: process.env.TOKEN ?? "",
  implantToken: process.env.IMTOKEN ?? "",
  opId: process.env.OPID ?? "",
  implantId: process.env.IMID ?? "",
  baseChan: process.env.baseChan ?? ""
  
};



export default conf;