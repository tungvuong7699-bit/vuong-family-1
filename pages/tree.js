import dynamic from 'next/dynamic'
import { useEffect, useMemo, useState } from 'react'
import data from '../public/seed.json'
const Tree = dynamic(()=>import('react-d3-tree').then(m=>m.Tree), { ssr:false })

function buildTree(persons, relationships){
  const byId = {}
  persons.forEach(p=> byId[p.id] = {...p, children: []})
  const childrenSet = new Set()
  relationships.forEach(r=>{
    const parent = byId[r.parent_id]
    const child = byId[r.child_id]
    if(parent && child){
      parent.children.push(child)
      childrenSet.add(child.id)
    }
  })
  const roots = Object.values(byId).filter(p=>!childrenSet.has(p.id))
  const toNode = p => ({
    name: p.display_name,
    attributes: { birth: p.birth_year },
    children: p.children.map(toNode)
  })
  return roots.map(toNode)
}

export default function TreePage(){
  const [treeData, setTreeData] = useState(null)
  useEffect(()=>{
    const persons = data.persons
    const rels = data.relationships
    const t = buildTree(persons, rels)
    setTreeData(t)
  },[])

  if(!treeData) return <div className="container"><div className="card">Đang tải...</div></div>
  return (
    <div className="container">
      <div className="card">
        <h1>Cây gia phả (demo)</h1>
        <div style={{width:'100%', height:'70vh'}}>
          <Tree data={treeData} orientation="vertical" translate={{ x: 400, y: 50 }} pathFunc="elbow" collapsible allowForeignObjects
            nodeSvgShape={{shape: 'none'}}
            nodeLabelComponent={{
              render: <NodeLabel />,
              foreignObjectWrapper: { x: -75, y: -20, width: 150, height: 60 }
            }}
          />
        </div>
        <p style={{marginTop:12}}><a href="/">Back</a></p>
      </div>
    </div>
  )
}

function NodeLabel({ nodeDatum, toggleNode }){
  return (
    <div style={{background:'white', padding:8, borderRadius:8, border:'1px solid #e5e7eb', cursor:'pointer'}} onClick={toggleNode}>
      <div style={{fontWeight:600}}>{nodeDatum.name}</div>
      {nodeDatum.attributes?.birth && <div style={{fontSize:12, color:'#6b7280'}}>sinh: {nodeDatum.attributes.birth}</div>}
    </div>
  )
}
