// =====================================================================================
//  CD jacket poses (ids 200-217, group "jacket"): hands by the face, hair and chest, arm over the head, leaning in.
//  Same description as js/art/poses-x.js, so they work in every pose picker, with every outfit and every member.
// =====================================================================================
PSX_CAT.splice(1,0,['jacket','CD jacket','ปกซีดี']);
{const A=(id,en,th,o)=>{psAdd(id,'jacket',en,th,o);NPOSE[id]=()=>psPz(PSX[id])},two=(id,en,th,o)=>{A(id,en+' (left)',th+'ซ้าย',o);A(id+1,en+' (right)',th+'ขวา',psMir(o))},rel=[14,6],hip={e:[78,66],h:[62,78]};
 two(200,'Hand on the cheek, arm folded','แตะแก้มกอดแขน',{tilt:-5,L:{e:[30,65],f:[22,88]},gL:'cheek',R:{e:[69,68],h:[37,69]},top:'L',ex:14});
 two(202,'Both hands by the cheek','สองมือแนบแก้ม',{tilt:-9,L:{e:[25,61],f:[17,84]},gL:'cheek',R:{e:[58,67],f:[24,98]},gR:'cheek',top:'L',ex:13});
 A(204,'Hands crossed on the chest','ไขว้มือแตะอก',{L:{e:[31,65],h:[57,54]},gL:'flat',R:{e:[69,65],h:[43,54]},gR:'flat',ex:14});
 A(205,'Hands clasped under the chin','กุมมือใต้คาง',{tilt:4,L:{e:[32,65],f:[47,109]},R:{e:[68,65],f:[53,109]},gL:'none',gR:'clasp',ex:13});
 two(206,'Hand behind the head','มือแตะหลังหัว',{tilt:4,L:{e:[17,33],f:[22,46]},behind:'L',R:rel,gR:'relax',ex:14});
 two(208,'Arm over the head','ยกแขนพาดหัว',{tilt:7,rot:-3,L:{e:[19,21],f:[44,8]},gL:'flat',behind:'L',R:hip,ex:13});
 two(210,'Fist under the chin','กำมือใต้คาง',{tilt:3,R:{e:[66,69],f:[55,106]},gR:'fist',L:{e:[31,68],h:[62,72]},top:'R',ex:14});
 two(212,'Hand on the shoulder','มือแตะไหล่',{tilt:5,L:{e:[35,63],h:[60,51]},gL:'flat',R:rel,gR:'relax',ex:13});
 two(214,'Leaning in, hand on the chest','เอนตัวเข้ามา มือแตะอก',{rot:9,tilt:17,L:{e:[30,66],h:[50,56]},gL:'flat',R:[10,2],gR:'relax',ex:15});
 A(216,'Fists under the chin','กำสองมือใต้คาง',{tilt:-5,L:{e:[29,64],f:[36,106]},gL:'fist',R:{e:[71,64],f:[64,106]},gR:'fist',ex:17});
 A(217,'Hands on the headband','สองมือแตะที่คาดผม',{tilt:-4,L:{e:[19,45],f:[13,40]},gL:'cheek',R:{e:[81,45],f:[87,40]},gR:'cheek',ex:13})}
