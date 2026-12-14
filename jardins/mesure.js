if(AUTO && QP.has('mesure')){
  const result=await window.__bench();
  window.studyFinished=true;
  const panel=document.createElement('section');
  panel.style.cssText='position:fixed;inset:10%;overflow:auto;background:#082523f5;color:#ffefcd;font:16px/1.6 system-ui;padding:4%;z-index:99999;white-space:pre-wrap;pointer-events:auto;user-select:text;cursor:auto';
  panel.textContent='Hapikara · '+document.title+' · '+LVN[LV]+'\n\n'+result+'\n\n';
  const link=document.createElement('a');link.textContent='Télécharger les mesures';link.style.color='#81efcc';link.href='data:text/plain;charset=utf-8,'+encodeURIComponent(panel.textContent);link.download='Hapikara-'+document.title+'-'+LVN[LV]+'.txt';panel.append(link);document.body.append(panel);
}
