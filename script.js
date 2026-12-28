var views=["home","about","skills","works","achievements","education","contact"];
function show(){
  var h=(location.hash||"#home").slice(1);if(views.indexOf(h)<0)h="home";
  views.forEach(function(v){document.getElementById(v).classList.toggle("on",v===h)});
  document.querySelectorAll("nav a").forEach(function(a){a.classList.toggle("on",a.dataset.v===h)});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",show);show();
document.getElementById("send").onclick=function(){
  var n=document.getElementById("n").value.trim(),e=document.getElementById("e").value.trim(),
  s=document.getElementById("s").value.trim(),m=document.getElementById("m").value.trim(),note=document.getElementById("note");
  if(!n||!e||!m){note.textContent="Please fill in your name, email address, and message.";return}
  var body=m+"\n\nFrom: "+n+" ("+e+")";
  location.href="mailto:marielgonzales2006@gmail.com?subject="+encodeURIComponent(s||"Portfolio message")+"&body="+encodeURIComponent(body);
  note.textContent="Opening your email app to send the message.";
};