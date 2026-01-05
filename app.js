const sb = supabase.createClient(
  "https://mefzopeenhfdqfatbjaq.supabase.co",
  "sb_publishable_LU94dUJoW2jwZJ9WIdfsMw_lEnMQobx"
);

let userId=null, balance=0, isVip=false;

async function login(){
  const {data,error} = await sb.auth.signInWithPassword({
    email: email.value,
    password: password.value
  });
  if(error){ alert("Помилка входу"); return; }
  loadUser(data.user);
}

async function loadUser(user){
  loginBox.classList.add("hidden");
  panel.classList.remove("hidden");

  const {data} = await sb.from("bank")
    .select("name,balance,is_vip_user")
    .eq("user_id",user.id).single();

  userId=user.id;
  balance=data.balance;
  isVip=data.is_vip_user;

  name.innerText=data.name;
  document.querySelectorAll("#balance").forEach(e=>e.innerText=balance);
  if(isVip) vip.innerText="⭐ VIP (-20%)";
}

async function logout(){
  await sb.auth.signOut();
  location.reload();
}

function topUp(){
  window.open("https://www.privat24.ua/send/ijak6","_blank");
}

async function buy(price){
  let final = isVip ? Math.round(price*0.8) : price;
  if(balance<final){alert("Недостатньо коштів");return;}
  if(!confirm(`Списати ${final}?`))return;
  balance-=final;
  await sb.from("bank").update({balance}).eq("user_id",userId);
  document.querySelectorAll("#balance").forEach(e=>e.innerText=balance);
}

async function buyKayf(){
  const n=Number(count.value);
  if(!n)return;
  let total=n*60;
  if(isVip) total=Math.round(total*0.8);
  if(balance<total){alert("Недостатньо коштів");return;}
  if(!confirm(`Купити ${n} місць за ${total}?`))return;
  balance-=total;
  await sb.from("bank").update({balance}).eq("user_id",userId);
  alert("Куплено");
  location.href="index.html";
}