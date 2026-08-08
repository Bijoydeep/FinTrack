const STORAGE_KEY = "expenseflow_v1";

const DEFAULT_DATA = {
  transactions: [
    {id:"seed1", description:"Monthly salary", amount:45000, type:"income", category:"Salary", date:new Date().toISOString().slice(0,10), note:"Primary income"},
    {id:"seed2", description:"Groceries", amount:2850, type:"expense", category:"Food", date:new Date().toISOString().slice(0,10), note:"Weekly groceries"},
    {id:"seed3", description:"Internet bill", amount:999, type:"expense", category:"Bills", date:new Date().toISOString().slice(0,10), note:"Monthly plan"},
    {id:"seed4", description:"Freelance project", amount:7500, type:"income", category:"Freelance", date:new Date().toISOString().slice(0,10), note:"Project payment"}
  ],
  budgets: [
    {id:"b1", category:"Food", amount:8000},
    {id:"b2", category:"Transport", amount:4000},
    {id:"b3", category:"Entertainment", amount:3000}
  ],
  theme:"light"
};

const CATEGORIES = ["Food","Transport","Bills","Shopping","Entertainment","Health","Education","Rent","Travel","Salary","Freelance","Investment","Other"];

function loadData(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw){ saveData(DEFAULT_DATA); return structuredClone(DEFAULT_DATA); }
    const parsed = JSON.parse(raw);
    return {
      transactions:Array.isArray(parsed.transactions)?parsed.transactions:[],
      budgets:Array.isArray(parsed.budgets)?parsed.budgets:[],
      theme:parsed.theme==="dark"?"dark":"light"
    };
  }catch(e){ return structuredClone(DEFAULT_DATA); }
}
function saveData(data){ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function resetData(){ localStorage.removeItem(STORAGE_KEY); return loadData(); }
function makeId(){ return crypto.randomUUID ? crypto.randomUUID() : Date.now()+"-"+Math.random().toString(16).slice(2); }
