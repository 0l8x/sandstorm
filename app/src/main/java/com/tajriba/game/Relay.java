package com.tajriba.game;
import org.java_websocket.*; import org.java_websocket.server.WebSocketServer; import org.java_websocket.handshake.ClientHandshake;
import org.json.*; import java.net.InetSocketAddress; import java.util.*;
public class Relay extends WebSocketServer {
 static class P{int id,op,av;String n;double hp=100,sh=0;boolean dead;WebSocket ws;Room r;}
 static class Room{LinkedHashMap<Integer,P> ps=new LinkedHashMap<>();String key,map="Dust Yard",tm="d";boolean br,live;int host;long t0=System.currentTimeMillis();}
 final Map<String,Room> rooms=new HashMap<>();int nid=1,brn=1;Room lobby;final Timer timer=new Timer();
 Relay(){super(new InetSocketAddress("0.0.0.0",15785));setReuseAddr(true);setTcpNoDelay(true);}
 static JSONObject o(Object... a){JSONObject j=new JSONObject();try{for(int i=0;i<a.length;i+=2)j.put((String)a[i],a[i+1]);}catch(JSONException e){}return j;}
 static void send(P p,JSONObject m){if(p!=null&&p.ws.isOpen())p.ws.send(m.toString());}
 static void bc(Room r,JSONObject m,P ex){for(P p:r.ps.values())if(p!=ex)send(p,m);}
 static JSONObject info(P p){return o("id",p.id,"n",p.n,"op",p.op,"av",p.av);}
 synchronized void start(Room r){if(r.live||r.ps.isEmpty())return;r.live=true;r.host=r.ps.keySet().iterator().next();if(lobby==r)lobby=null;JSONArray a=new JSONArray();for(P p:r.ps.values())a.put(info(p));bc(r,o("t","start","host",r.host,"seed",1+new Random().nextInt(2000000000),"ps",a),null);}
 void hurt(P v,double d,int k,String kn){double a=Math.min(v.sh,d*.75);v.sh-=a;v.hp-=d-a;if(v.hp<=0){v.hp=0;v.dead=true;bc(v.r,o("t","k","k",k,"v",v.id,"kn",kn,"vn",v.n),null);}send(v,o("t","hp","hp",v.hp,"sh",(int)v.sh));}
 public synchronized void onMessage(WebSocket ws,String raw){try{
  JSONObject m=new JSONObject(raw);String t=m.optString("t");P me=ws.getAttachment();
  if(me==null){if(!t.equals("join"))return;Room r;boolean br=m.optInt("br",m.optBoolean("br")?1:0)!=0;
   if(br){if(lobby==null){Room L=new Room();L.br=true;L.map="Battle Royale";L.key="BR"+brn++;rooms.put(L.key,L);lobby=L;timer.schedule(new TimerTask(){public void run(){start(L);}},20000);}r=lobby;}
   else{String key=m.optString("room","main");r=rooms.get(key);boolean cr=m.optBoolean("create")||m.optInt("create")!=0;
    if(cr&&r!=null){ws.send(o("t","err","e","الكود ده مستخدم").toString());return;}
    if(!cr&&r==null){ws.send(o("t","err","e","الغرفة مش موجودة").toString());return;}
    if(cr){r=new Room();r.key=key;r.map=m.optString("map","Dust Yard");r.tm=m.optString("tm","d");rooms.put(key,r);}
    if(r.ps.size()>=8){ws.send(o("t","err","e","الغرفة مليانة").toString());return;}}
   me=new P();me.id=nid++;me.n=m.optString("n",m.optString("name","Player"));me.op=m.optInt("op");me.av=m.optInt("av");me.ws=ws;me.r=r;ws.setAttachment(me);r.ps.put(me.id,me);
   if(br){send(me,o("t","init","id",me.id,"br",1,"n",r.ps.size(),"left",20));bc(r,o("t","lobby","n",r.ps.size(),"left",Math.max(0,20-(System.currentTimeMillis()-r.t0)/1000.0)),null);}
   else{JSONArray a=new JSONArray();for(P p:r.ps.values())if(p!=me)a.put(info(p));send(me,o("t","init","id",me.id,"map",r.map,"tm",r.tm,"ps",a));JSONObject j=info(me);j.put("t","j");bc(r,j,me);}
   return;}
  Room r=me.r;boolean isHost=r.host==me.id;double d=Math.min(m.optDouble("d",0),200);
  switch(t){
   case "s":case "em":m.put("id",me.id);bc(r,m,me);break;
   case "hit":{P v=r.ps.get(m.optInt("id"));if(v!=null&&!v.dead&&!me.dead)hurt(v,d,me.id,me.n);break;}
   case "bs":if(isHost)bc(r,m,me);break;
   case "bh":if(!isHost){m.put("f",me.id);m.put("fn",me.n);send(r.ps.get(r.host),m);}break;
   case "bk":if(isHost)send(r.ps.get(m.optInt("f")),m);break;
   case "ph":{P v=r.ps.get(m.optInt("id"));if(isHost&&v!=null&&!v.dead)hurt(v,Math.min(d,60),0,"Bot");break;}
   case "ping":m.put("t","pong");send(me,m);break;
   case "sh":me.sh=Math.max(0,Math.min(100,m.optDouble("v",0)));break;
   case "resp":me.hp=100;me.sh=0;me.dead=false;bc(r,o("t","r","id",me.id),me);break;}
 }catch(JSONException e){}}
 public synchronized void onClose(WebSocket ws,int c,String s,boolean b){P me=ws.getAttachment();if(me==null)return;Room r=me.r;r.ps.remove(me.id);bc(r,o("t","l","id",me.id),null);
  if(r.ps.isEmpty()){rooms.remove(r.key);if(lobby==r)lobby=null;}else if(r.live&&r.host==me.id){r.host=r.ps.keySet().iterator().next();bc(r,o("t","host","id",r.host),null);}}
 public void onOpen(WebSocket w,ClientHandshake h){} public void onError(WebSocket w,Exception e){} public void onStart(){}
}
