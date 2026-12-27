import {check} from "./mongo.mjs";
export async function domain(ctx){
  const {db,t,u,admin,where,write,op,rows,q}=ctx;
  if(t==="user_roles"){
    const id=admin&&typeof where.user_id==="string"?where.user_id:u.id;
    if(write){
      const value=Array.isArray(q.values)?q.values[0]:q.values;
      check(admin&&op==="upsert"&&typeof value?.user_id==="string"&&value.user_id!==u.id&&
        ["student","alumni","faculty","admin"].includes(value.role),403);
      await db.collection("profiles").updateOne({id:value.user_id},{$set:{role:value.role}});
      return [];
    }
    const p=await db.collection("profiles").findOne({id});
    return p?[{user_id:p.id,role:p.role}]:[];
  }
  if(t==="profiles"){
    if(write){
      check(op==="update"||(op==="delete"&&admin&&where.id!==u.id),403);
      if(!admin)check(where.id===u.id,403);
      if(op==="update")for(const k of ["email","verified","is_verified","is_admin","is_active"])delete rows[0][k];
    }
    if(!admin)ctx.enrich=async p=>{
      if(p.id!==u.id)for(const k of ["email","phone","phone_number","address","dob","date_of_birth"])delete p[k];
      return p;
    };
    return;
  }
  if(t==="notifications"){
    where.user_id=u.id;
    if(write){check(op==="update",403);rows[0]={is_read:true}}
    return;
  }
  const owner={jobs:"posted_by",events:"created_by",achievements:"user_id",user_connections:"requester_id"}[t];
  check(owner);
  if(write){
    check(admin||!["jobs","events"].includes(t)||["faculty","alumni"].includes(u.role),403);
    if(!admin&&op!=="insert")where[owner]=u.id;
    for(const row of rows){
      if(op==="insert")row[owner]=u.id;else delete row[owner];
      if(op==="insert"&&["jobs","events"].includes(t))row.is_active=true;
      if(row.application_url)check(/^https?:\/\//.test(row.application_url));
    }
  }
  if(!u)where.is_active=true;
  if(t==="user_connections")where.requester_id=u.id;
  ctx.enrich=async r=>{
    const p=await db.collection("profiles").findOne({id:r[owner]},{projection:{_id:0,id:1,first_name:1,last_name:1,avatar_url:1,role:1}});
    if(!u){const {title,description,company,company_name,location,event_date,application_deadline,application_url,id,job_type,salary_range,venue}=r;
      return {id,title,description,company,company_name,location,event_date,application_url,application_deadline,job_type,salary_range,venue,profiles:p}}
    return {...r,profiles:p};
  };
}
