
if(!localStorage.getItem('saldo')) localStorage.setItem('saldo',500000);
if(!localStorage.getItem('movimientos')) localStorage.setItem('movimientos','[]');

function dinero(n){return '$'+Number(n).toLocaleString('es-CL');}
function saldo(){return Number(localStorage.getItem('saldo'));}

function actualizarSaldo(){
 let s=document.getElementById('saldo');
 if(s) s.innerText=dinero(saldo());
}

function login(){
 let c=document.getElementById('correo').value;
 let p=document.getElementById('password').value;
 if(c==''||p==''){
   document.getElementById('error').innerHTML='<div class="alert alert-danger">Complete todos los campos</div>';
   return;
 }
 location='menu.html';
}

function depositar(){
 let m=Number(document.getElementById('monto').value);
 if(m<=0)return;
 let nuevo=saldo()+m;
 localStorage.setItem('saldo',nuevo);

 let mov=JSON.parse(localStorage.getItem('movimientos'));
 mov.unshift({fecha:new Date().toLocaleString('es-CL'),detalle:'Depósito',monto:'+'+dinero(m)});
 localStorage.setItem('movimientos',JSON.stringify(mov));

 location='transactions.html';
}

function transferir(){
 let persona=document.getElementById('persona').value;
 let monto=Number(document.getElementById('monto').value);

 if(persona==''||monto<=0)return;

 if(monto>saldo()){
   document.getElementById('mensaje').innerHTML='<div class="alert alert-danger">Saldo insuficiente</div>';
   return;
 }

 localStorage.setItem('saldo',saldo()-monto);

 let mov=JSON.parse(localStorage.getItem('movimientos'));
 mov.unshift({fecha:new Date().toLocaleString('es-CL'),detalle:'Transferencia a '+persona,monto:'-'+dinero(monto)});
 localStorage.setItem('movimientos',JSON.stringify(mov));

 localStorage.setItem('ultimaTransferencia',JSON.stringify({persona,monto}));

 location='confirmacion.html';
}

function cargarConfirmacion(){
 let d=JSON.parse(localStorage.getItem('ultimaTransferencia'));
 if(!d) return;
 document.getElementById('destino').innerText=d.persona;
 document.getElementById('montoTransferido').innerText=dinero(d.monto);
 document.getElementById('saldoFinal').innerText=dinero(saldo());
}

function movimientos(){
 let tabla=document.getElementById('tabla');
 if(!tabla)return;
 let mov=JSON.parse(localStorage.getItem('movimientos'));
 tabla.innerHTML='';
 mov.forEach(x=>{
 tabla.innerHTML+=`<tr><td>${x.fecha}</td><td>${x.detalle}</td><td>${x.monto}</td></tr>`;
 });
}

window.onload=function(){
 actualizarSaldo();
 movimientos();
 cargarConfirmacion();
}
function eliminarHistorial() {

  localStorage.setItem("movimientos", "[]");

  alert("Historial eliminado correctamente.");

  location = "transactions.html";

}

function reiniciarBilletera() {

  localStorage.setItem("saldo", 500000);

  localStorage.setItem("movimientos", "[]");

  localStorage.removeItem("ultimaTransferencia");

  alert("La billetera fue reiniciada.");

  location = "menu.html";

}