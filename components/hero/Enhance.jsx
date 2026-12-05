'use client';
import {Component,useEffect,useState} from 'react';
import {createPortal} from 'react-dom';
import dynamic from 'next/dynamic';
import layers from '../../data/terrain.json';
import Script from 'next/script';
const Scene=dynamic(()=>import('./HeroScene'),{ssr:false});
class Boundary extends Component{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?null:this.props.children}
}
export default function Enhance(){
 const [mount,setMount]=useState(null);
 useEffect(()=>{
   const probe=document.createElement('canvas');
   const ctx=probe.getContext('webgl2');
   if(ctx){ctx.getExtension('WEBGL_lose_context')?.loseContext();setMount(document.querySelector('#mount'))}
 },[]);
 return <><Script src="/terrain.js" onReady={()=>window.startTerrain(layers)}/><Script src="/interface.js"/>{mount&&createPortal(<Boundary><div id="three"><Scene/></div></Boundary>,mount)}</>
}
