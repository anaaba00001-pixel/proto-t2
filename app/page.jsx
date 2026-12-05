import Enhance from '../components/hero/Enhance';
import {hero} from '../components/hero/markup.mjs';
import {directory} from '../components/sections/directory.mjs';
import {guide} from '../components/sections/guide.mjs';
import trails from '../data/trails.json';
import boundary from '../data/saudi.json';
export default function Home(){
 return <><main className="relative flex grow flex-col"><div dangerouslySetInnerHTML={{__html:hero}}/><div dangerouslySetInnerHTML={{__html:directory(trails,boundary,'')}}/><div dangerouslySetInnerHTML={{__html:guide}}/></main><footer><b>دَرْب</b><a href="#top">العودة إلى البداية ↑</a></footer><Enhance/></>
}
