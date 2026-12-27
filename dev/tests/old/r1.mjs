const A=`EFCA.scene.getScenes(true).map(s=>s.scene.key).join()`;
export default async function(H){
  const go=(k,d={})=>H.ev(`EFCA.scene.getScenes(true)[0].scene.start('${k}',${JSON.stringify(d)});1`);
  await H.sleep(1500);
  for(let n=1;n<=2;n++){
    await go('Map',{stage:n-1}); await H.sleep(3000); await H.tap('Enter'); await H.sleep(1200); console.log('map visit',n,'Return ->',await H.ev(A));
    await go('GameOver',{from:'Stage',stage:0}); await H.sleep(1500); await H.tap('Enter'); await H.sleep(800); console.log('gameover visit',n,'Return ->',await H.ev(A));
    await go('Title'); await H.sleep(1200); await H.tap('Enter'); await H.sleep(700); await H.tap('Enter'); await H.sleep(1200); console.log('title visit',n,'Return x2 ->',await H.ev(A));
  }
}
