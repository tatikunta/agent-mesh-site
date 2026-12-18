import{a as e,n as t,t as n}from"./jsx-runtime-B-hcVAMW.js";import{a as r,n as i,r as a}from"./ui-B0ExUj3R.js";import{n as o,t as s}from"./sdk-CeCDAOU9.js";var c=e(t(),1),l=n(),u=`import { Mesh } from '@finura/mesh'

const mesh = new Mesh({
  baseUrl: process.env.MESH_PUBLIC_URL,
  apiKey: process.env.MESH_API_KEY,
})

const created = await mesh.agents.create({
  name: 'Guidance Scout',
  goal: 'Produce a guidance-change brief with cited filings',
  instructions: 'Prefer 10-Q over the press release.',
})
await mesh.runs.create({ agentId: created.body.id, task: 'Summarize guidance' })
// @finura/mesh is in-repo / packable — not on the public npm registry.
`;function d(){let[e,t]=(0,c.useState)(`Guidance Scout`),[n,d]=(0,c.useState)(`Produce a guidance-change brief with cited filings`),f=(0,c.useMemo)(()=>s.define({name:e,goal:n,tools:[{name:`sec-edgar`,kind:`retrieval`,description:`SEC filings`}]}),[e,n]),p=o(f),m=s.validate(f);return(0,l.jsxs)(`div`,{children:[(0,l.jsx)(r,{title:`Agent SDK`,subtitle:`Agent.define() in this repo hydrates the Studio contract. Hosted HTTP is @finura/mesh (packages/mesh) with a hashed fnra_* key. Packable — not published to the public npm registry.`,actions:(0,l.jsx)(i,{variant:`secondary`,onClick:()=>void navigator.clipboard.writeText(u),children:`Copy snippet`})}),(0,l.jsxs)(`div`,{className:`grid grid-cols-1 xl:grid-cols-2 gap-4`,children:[(0,l.jsx)(a,{title:`Prompt / visual / SDK / API → AgentDefinition`,children:(0,l.jsx)(`pre`,{className:`text-[12px] leading-relaxed font-mono text-ink-200 bg-ink-950 border border-ink-800 rounded-[2px] p-4 overflow-x-auto`,children:u})}),(0,l.jsxs)(a,{title:`Live define()`,subtitle:m.ok?`Valid contract`:m.issues[0],children:[(0,l.jsx)(`input`,{className:`w-full mb-2 px-2.5 py-1.5 rounded-[2px] bg-ink-800 border border-ink-700 text-[13px]`,value:e,onChange:e=>t(e.target.value)}),(0,l.jsx)(`textarea`,{className:`w-full mb-2 px-2.5 py-1.5 rounded-[2px] bg-ink-800 border border-ink-700 text-[13px]`,rows:2,value:n,onChange:e=>d(e.target.value)}),(0,l.jsxs)(`p`,{className:`text-[12px] font-mono text-ink-400`,children:[`id `,f.id,` · origin `,f.origin,` · tools `,f.triad.executor.tools.length]})]}),(0,l.jsx)(a,{title:`Git-style pack`,subtitle:`agent.json is canonical; yaml is the working tree view`,className:`xl:col-span-2`,children:(0,l.jsx)(`pre`,{className:`text-[12px] font-mono text-ink-300 bg-ink-950 border border-ink-800 rounded-[2px] p-4 overflow-x-auto max-h-80`,children:Object.entries(p).filter(([e])=>e!==`agent.json`).map(([e,t])=>`--- ${e}\n${t}`).join(`

`)})})]})]})}export{d as default};