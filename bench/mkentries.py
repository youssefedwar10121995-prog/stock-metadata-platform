# Ten realistic model answers for Woman (439) to Woman (448), in that order.
import json
def ent(desc, vis, legit, junk):
    kw=[]; seen=set()
    for k in legit+vis+junk:
        if k not in seen: seen.add(k); kw.append(k)
    return {"description":desc,"keywords":kw,"visible":vis,"categories":["People","Beauty/Fashion"]}

E=[]
E.append(ent("Stock photo of close up portrait woman lips mouth teeth lipstick makeup fashion model",
 ["woman","lips","lipstick","long hair","wavy hair","brown hair","hair highlights","gold earring","silver satin top","sleeveless top","high neck","warm light","brown background","blurred background","head tilted back"],
 ["woman","close up portrait","portrait","lips","lipstick","lip makeup","makeup","cosmetics","lip care","long hair","wavy hair","brown hair","hair highlights","hairstyle","hair care","gold earring","earring","jewelry","statement earring","silver top","satin top","satin","shiny fabric","sleeveless top","high neck top","side view","head tilted back","chin","neck","warm light","soft light","studio light","brown background","beige background","blurred background","bokeh","shallow depth of field","studio shot","fashion","feminine","model","beauty portrait"],
 ["che","french lips","trend","nostrils","teeth","style","look","pretty","gorgeous","aesthetic"]))
E.append(ent("Close-up portrait of a woman with glossy nude lipstick and long wavy hair resting her hand on her chin against a dark brown background.",
 ["woman","lips","lipstick","nude lipstick","glossy lips","long hair","wavy hair","blonde highlights","hand","fingers","nude nails","white shirt","silk","gold earring","hoop earring","chin","warm light","dark brown background","blurred background"],
 ["woman","close up portrait","portrait","lips","lipstick","nude lipstick","glossy lips","lip makeup","makeup","cosmetics","lip care","long hair","wavy hair","brown hair","blonde highlights","hairstyle","hair care","hand","fingers","hand on chin","nude nails","manicure","white shirt","silk shirt","white blouse","gold earring","hoop earring","jewelry","chin","warm light","soft light","dark background","brown background","blurred background","bokeh","depth of field","studio shot","beauty portrait","fashion","feminine","model","beauty photography"],
 ["trend","style","look","pretty","gorgeous","aesthetic","che","french lips","teeth"]))
E.append(ent("Close-up portrait of a woman with mauve lipstick and long nude nails, one hand raised near her lips, wearing a black blazer against a light grey background.",
 ["woman","lips","lipstick","mauve lipstick","long nails","manicure","hand","fingers","silver ring","blush","nose","teeth","long hair","wavy hair","brown hair","crystal earring","black blazer","light grey background","soft light"],
 ["woman","close up portrait","portrait","lips","lipstick","mauve lipstick","pink lipstick","lip makeup","makeup","cosmetics","lip care","nails","long nails","manicure","nude nails","almond nails","nail care","hand","fingers","silver ring","ring","jewelry","blush","nose","teeth","long hair","wavy hair","brown hair","hairstyle","crystal earring","earring","black blazer","blazer","black jacket","soft light","studio light","light grey background","grey background","white background","studio shot","beauty portrait","fashion","model","beauty salon"],
 ["che","trend","french nails","style","look","pretty","gorgeous","aesthetic"]))
E.append(ent("Close-up portrait of a woman with mauve lipstick and a long crystal tassel earring, one hand at her lips, wearing a black blazer against a white background.",
 ["woman","lips","lipstick","mauve lipstick","long nails","manicure","hand","fingers","silver ring","crystal earring","tassel earring","rhinestone","long hair","wavy hair","brown hair","blonde highlights","blush","nose","teeth","black blazer","white background","soft light"],
 ["woman","close up portrait","portrait","lips","lipstick","mauve lipstick","glossy lips","lip makeup","makeup","cosmetics","lip care","nails","long nails","manicure","nail care","hand","fingers","silver ring","jewelry","crystal earring","tassel earring","statement earring","rhinestone","sparkle","long hair","wavy hair","brown hair","blonde highlights","hairstyle","blush","nose","teeth","black blazer","blazer","black jacket","soft light","studio light","white background","studio shot","beauty portrait","fashion","model","beauty salon"],
 ["trend","style","look","pretty","gorgeous","aesthetic","che","luxury"]))
E.append(ent("Full body shot of a woman wearing an olive green denim halter top and matching jeans, sitting on a black leather chair against a dark background.",
 ["woman","denim halter top","olive green denim","zipper","buckle collar","denim jeans","black leather chair","long nails","silver rings","silver hoop earrings","lips","dark background","studio light"],
 ["woman","denim","olive green denim","green denim","denim halter top","halter top","denim top","zipper","buckle","choker","denim jeans","wide leg jeans","green jeans","denim outfit","green outfit","black leather chair","leather chair","black leather","sitting","hand on hip","bare arms","long nails","nails","silver rings","rings","silver hoop earrings","hoop earrings","jewelry","glossy lips","nude lips","dark background","studio light","flash photography","low light","indoor","posing","fashion","model","street style","portrait","editorial","denim"],
 ["trend","style","look","pretty","gorgeous","aesthetic","che","french chic","vibe"]))
E.append(ent("Medium shot of a woman with her arms raised above her head, wearing an olive green denim corset top against a pink brick wall.",
 ["woman","arms raised","head tilted back","profile","olive green denim corset","long nails","silver rings","pink brick wall","flash light","hard shadow"],
 ["woman","arms raised","head tilted back","profile","olive green denim","green denim","denim corset","corset top","denim top","corset","long nails","nude nails","nails","silver rings","crystal rings","rings","jewelry","pink brick wall","brick wall","brick","brick texture","texture","hard shadow","shadow","flash photography","flash light","indoor","studio","posing","fashion","model","portrait","editorial","close up","denim","green"],
 ["trend","style","look","pretty","gorgeous","aesthetic","vibe","che"]))
E.append(ent("Extreme close-up of a woman's lips with pink lipstick, one finger with a white tip nail touching her lip.",
 ["woman","lips","lipstick","pink lipstick","glossy lips","teeth","nose","finger","french manicure","hand","chin","skin","makeup","lip texture","soft light","dark background"],
 ["woman","close up","close up portrait","lips","lipstick","pink lipstick","glossy lips","teeth","nose","finger","french manicure","white tip nails","nails","hand","chin","skin","makeup","cosmetics","lip care","lip detail","macro","detail shot","soft light","warm light","dark background","beauty","beauty photography","beauty salon","nail care","manicure","natural makeup","close up beauty","studio shot","portrait","model","texture","skin texture"],
 ["che","french lips","trend","style","look","pretty","gorgeous","sensual"]))
E.append(ent("Close-up portrait of a woman with mauve lipstick and a gold hoop earring, one finger resting on her lip against a dark background.",
 ["woman","lips","lipstick","mauve lipstick","glossy lips","teeth","nose","blush","gold hoop earring","finger","french manicure","hand","long wavy hair","skin","makeup","lip texture","soft light","dark background"],
 ["woman","close up portrait","lips","lipstick","mauve lipstick","glossy lips","teeth","nose","blush","gold hoop earring","hoop earring","earring","jewelry","finger","french manicure","white tip nails","hand","long hair","wavy hair","brown hair","hairstyle","soft light","warm light","dark background","makeup","cosmetics","lip care","beauty","beauty portrait","portrait","nail care","manicure","natural makeup","close up beauty","beauty photography","lip detail","studio shot","model"],
 ["che","trend","style","look","pretty","gorgeous","aesthetic"]))
E.append(ent("Close-up portrait of a woman with glossy pink lipstick and rosy blush, long brown hair framing her face against a dark background.",
 ["woman","lips","lipstick","pink lipstick","glossy lips","teeth","nose","blush","long brown hair","wavy hair","chin","skin","makeup","lip texture","warm light","soft light","dark background"],
 ["woman","close up portrait","lips","lipstick","pink lipstick","glossy lips","teeth","nose","blush","rosy cheeks","long hair","brown hair","wavy hair","chin","neck","skin","warm light","soft light","dark background","makeup","cosmetics","lip care","lip gloss","beauty","beauty portrait","portrait","close up beauty","beauty photography","natural makeup","lip detail","skin texture","studio shot","model","feminine"],
 ["che","french lips","trend","style","look","pretty","gorgeous","sensual","aesthetic"]))
E.append(ent("Close-up portrait of a woman with glossy mauve lipstick and rosy blush, long wavy brown hair around her face against a dark background.",
 ["woman","lips","lipstick","mauve lipstick","glossy lips","teeth","nose","blush","long wavy hair","brown hair","hair highlights","chin","skin","makeup","lip texture","warm light","soft light","dark background"],
 ["woman","close up portrait","lips","lipstick","mauve lipstick","glossy lips","teeth","nose","blush","long hair","wavy hair","brown hair","hair highlights","chin","neck","skin","warm light","soft light","dark background","makeup","cosmetics","lip care","lip gloss","beauty","beauty portrait","portrait","close up beauty","natural makeup","lip detail","skin texture","beauty photography","studio shot","model","feminine","soft focus"],
 ["che","trend","style","look","pretty","gorgeous","aesthetic"]))
COLOURS=set("olive green black white silver gold brown pink nude mauve blonde warm dark light red beige grey gray".split())
GARMENTS=set("top blazer shirt jeans corset halter denim jacket suit choker".split())
MATS=set("denim silk satin leather cotton".split())
def combos(vis):
    toks=[t for v in vis for t in v.split()]
    cols=[t for t in toks if t in COLOURS]
    garm=[t for t in toks if t in GARMENTS]
    mats=[t for t in toks if t in MATS]
    out=[]
    for c in cols:
        for g in garm: out.append(c+" "+g)
        for m in mats: out.append(c+" "+m)
    for m in mats:
        for g in garm: out.append(m+" "+g)
    for t in ("studio shot","fashion","fashion portrait","close up","close up portrait","portrait","soft light","studio light","macro","detail shot","beauty salon","nail care","hair care","lip care","cosmetics","jewelry"):
        out.append(t)
    return out
for e in E:
    seen=set(e["keywords"])
    for c in combos(e["visible"]):
        if c not in seen: seen.add(c); e["keywords"].append(c)
E[0]["keywords"]=["woman","close up","portrait","lips","mouth","teeth","lipstick","makeup","fashion","model","che","french lips","trend","nostrils"]+[k for k in E[0]["keywords"] if k not in ("woman","close up","portrait","lips","mouth","teeth","lipstick","makeup","fashion","model","che","french lips","trend","nostrils")]
json.dump(E,open('/tmp/meta10.json','w'))
print("entries",len(E),"kw",[len(e["keywords"]) for e in E],"vis",[len(e["visible"]) for e in E])
