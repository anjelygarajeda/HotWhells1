/* Cambiar el texto automáticamente si hoy NO es 30/09 */
(function(){
  const title = document.getElementById('title');
  if(!title) return;
  const now = new Date();
  const d = String(now.getDate()).padStart(2,'0');
  const m = String(now.getMonth()+1).padStart(2,'0'); // 01..12
  if(!(d==='30' && m==='09')){
    const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    title.textContent = `Con cariño, ${now.getDate()} de ${meses[now.getMonth()]}`;
  }
})();
