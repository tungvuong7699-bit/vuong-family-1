import dynamic from 'next/dynamic'
const Tree = dynamic(()=>import('react-d3-tree').then(m=>m.Tree), { ssr:false })
export default function FamilyTree({data, onNodeClick}){
  return <div style={{width:'100%', height:'70vh'}}><Tree data={data} orientation="vertical" translate={{x:400,y:50}} /></div>
}
