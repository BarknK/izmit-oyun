/* Chart.js ile etkileşimli grafikler. Ağ yoksa HTML içindeki SVG grafikleri gösterilir. */
(function(){
  'use strict';
  const labels = ["Ateş ve Su 1", "Ateş ve Su 2", "Ateş ve Su 3", "Ateş ve Su 4", "Ateş ve Su 5", "Ateş ve Su 6"];
  const levels = [32, 40, 36, 38, 62, 30], sales = [210, 180, 340, 160, 220, 140], weekly = [1800, 2700, 3200, 3800, 1000], dates = ["1–7 Kas", "8–14 Kas", "15–21 Kas", "22–28 Kas", "29–30 Kas"], colors = ["#21a66b", "#69b8d6", "#f1b45b", "#a99add", "#76ca9f", "#de879b"];
  const number = new Intl.NumberFormat('tr-TR');
  function draw(){
    if (!window.Chart) return;
    Chart.defaults.color = '#c8ded0'; Chart.defaults.font.family = 'Roboto, Arial, sans-serif';
    const axis = {grid:{color:'#365043'},ticks:{precision:0}};
    function plot(id, config){
      const canvas = document.getElementById(id); const fallback = canvas.parentElement.querySelector('.stats-fallback');
      canvas.hidden=false; fallback.hidden=true;
      try { new Chart(canvas, config); } catch(e) { canvas.hidden=true; fallback.hidden=false; }
    }
    const options={responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{display:false}}};
    plot('levelChart',{type:'bar',data:{labels,datasets:[{label:'Bölüm',data:levels,backgroundColor:'#21a66b',borderRadius:4}]},options:{...options,scales:{x:{grid:{display:false},ticks:{callback:function(value){return 'AS '+(value+1);}}},y:{...axis,beginAtZero:true}}}});
    plot('salesChart',{type:'pie',data:{labels,datasets:[{data:sales,backgroundColor:colors,borderColor:'#182b20',borderWidth:2}]},options:{...options,plugins:{legend:{display:true,position:'right',labels:{boxWidth:12,font:{size:11}}},tooltip:{callbacks:{label:c=>c.label+': '+number.format(c.raw)+' satış (%'+number.format(c.raw/1250*100)+')'}}}}});
    plot('revenueChart',{type:'line',data:{labels:dates,datasets:[{label:'Gelir',data:weekly,borderColor:'#62d69a',backgroundColor:'rgba(33,166,107,.15)',fill:true,tension:0,pointRadius:4}]},options:{...options,scales:{x:{grid:{display:false}},y:{...axis,beginAtZero:true,ticks:{callback:v=>number.format(v)+' TL'}}},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>number.format(c.raw)+' TL'}}}}});
  }
  if(window.Chart){draw();return;}
  const script=document.createElement('script'); script.src='https://cdn.jsdelivr.net/npm/chart.js@4.4.9/dist/chart.umd.min.js';script.async=true;script.onload=draw;document.head.appendChild(script);
})();
